import * as debug from "./debug.js";
import * as permissions from "./permissions.js";
import { OPERATIONS } from "./commands.js";

const APP = "https://app.inventashif.tech";
const protocol = "inventashif-chat-v3";
const panelURL = chrome.runtime.getURL("panel.html");
const trusted = chrome.storage.local.setAccessLevel({
  accessLevel: "TRUSTED_CONTEXTS",
});
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
chrome.runtime.onInstalled.addListener(async () => {
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: "attach",
    title: "Review selection in Inventashif",
    contexts: ["selection"],
    documentUrlPatterns: ["https://*/*"],
  });
});
let current, panel;
// Pending approvals: one per command id. Resolved by the panel's answer.
const approvals = new Map();

function permissionsState() {
  return permissions.snapshot();
}

function permissionsCommand(msg) {
  try {
    if (msg.action === "mode") permissions.setMode(msg.mode);
    if (msg.action === "grant")
      permissions.grantFullAccess(current?.chatId, msg.profileAcknowledged);
    if (msg.action === "revoke") permissions.revokeFullAccess();
    if (msg.action === "always")
      permissions.allowAlways(current?.chatId, msg.operation);
    if (msg.action === "clearAlways") permissions.clearAlwaysAllow();
    post(panel, { type: "permissions", ...permissionsState() });
  } catch (error) {
    post(panel, {
      type: "permissions",
      ...permissionsState(),
      error: String(error?.message || error),
    });
  }
}

// Wait for the panel to approve an operation. Ask mode asks every time;
// Full access and remembered approvals never reach this function.
function approve(id, operation) {
  const { label } = OPERATIONS[operation] || { label: operation };
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      approvals.delete(id);
      resolve({ approved: false, reason: "Approval timed out." });
    }, 120000);
    approvals.set(id, (answer) => {
      clearTimeout(timer);
      approvals.delete(id);
      resolve(answer);
    });
    post(panel, {
      type: "approval",
      id,
      operation,
      label,
      chatId: current?.chatId,
      fullAccessAvailable: !permissions.isFullAccess(current?.chatId),
    });
  });
}

function tabIdFor(msg) {
  if (typeof msg.tabId === "number") return msg.tabId;
  // Fall back to the tab the user last activated or clicked the icon on.
  if (typeof panelTab === "number") return panelTab;
  throw Error("Choose a page first: click the extension icon on the tab.");
}

async function runCommand(msg) {
  const id = String(msg.id || "");
  if (!id || !msg.command) throw Error("Invalid command.");
  const operation = msg.command.operation;
  const chatId = current?.chatId;
  const risk = OPERATIONS[operation]?.risk || "act";
  const decision = permissions.decide({ chatId, operation, risk });
  if (decision === "deny")
    return post(panel, {
      type: "command",
      id,
      ok: false,
      error: "Local only is on. Change Privacy to use browser actions.",
    });
  if (decision === "ask") {
    const answer = await approve(id, operation);
    if (!answer.approved)
      return post(panel, {
        type: "command",
        id,
        ok: false,
        error: answer.reason || "Declined.",
      });
    if (answer.always && chatId) permissions.allowAlways(chatId, operation);
  }
  try {
    const result = await execute(operation, msg.command, msg.tabId, msg);
    post(panel, { type: "command", id, ok: true, result });
  } catch (error) {
    post(panel, {
      type: "command",
      id,
      ok: false,
      error: String(error?.message || error),
    });
  }
}

async function execute(operation, command, tabId, msg) {
  const tab = () => tabIdFor({ tabId });
  switch (operation) {
    case "attach":
      return debug.attach(tab());
    case "detach":
      return debug.detach(tab());
    case "status":
      return debug.status(tabId ?? undefined);
    case "read_console":
      return debug.consoleMessages(tab(), command);
    case "read_network":
      return command.requestId
        ? debug.networkDetail(tab(), command)
        : debug.networkActivity(tab(), command);
    case "read_dom":
      return command.which === "source"
        ? debug.pageSource(tab())
        : debug.domHtml(tab());
    case "read_scripts":
      return command.scriptUrl
        ? debug.scriptSource(tab(), {
            scriptId: debug.findScript(tab(), { url: command.scriptUrl }),
          })
        : debug.scriptList(tab(), command);
    case "read_storage":
      return debug.storageDump(tab());
    case "read_cookies":
      return debug.cookieDump(tab());
    case "screenshot":
      return debug.screenshot(tab(), command);
    case "click":
      return debug.click(tab(), command);
    case "type":
      return debug.typeText(tab(), command);
    case "scroll":
      return debug.scroll(tab(), command);
    case "navigate":
      return debug.navigate(tab(), command);
    case "open_link": {
      const url = new URL(String(command.url));
      if (url.protocol !== "https:") throw Error("Only HTTPS addresses.");
      await chrome.tabs.create({ url: url.href });
      return { opened: url.href };
    }
    default:
      throw Error("Unsupported browser operation: " + operation);
  }
}

// --- agent relay ---------------------------------------------------------
//
// While a chat is connected, the worker polls for browser operations the AI
// requested in the web chat. Under Full access they run immediately; in other
// modes the user approves the exact action in the panel first. This needs the
// device credential that the panel pairing stored locally.

let agentTimer;
let agentBusy = false;
function stopAgentPolling() {
  clearInterval(agentTimer);
  agentTimer = undefined;
}
function startAgentPolling(link) {
  stopAgentPolling();
  agentTimer = setInterval(() => {
    if (current !== link || agentBusy) return;
    agentBusy = true;
    pollAgent(link)
      .catch(() => {})
      .finally(() => {
        agentBusy = false;
      });
  }, 3000);
}

async function deviceApi(body) {
  const { installation } = await chrome.storage.local.get("installation");
  if (!installation?.credential) return null;
  const response = await fetch(APP + "/api/browser/device", {
    method: "POST",
    credentials: "omit",
    redirect: "error",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + installation.credential,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return null;
  return response.json();
}

async function pollAgent(link) {
  if (!connected(link)) return;
  const answer = await deviceApi({
    action: "poll",
    enabled: true,
    background: true,
    youtube: false,
    reviewedNavigation: true,
    mode:
      permissions.snapshot().mode === "task"
        ? "task"
        : permissions.snapshot().mode,
  });
  const command = answer?.command;
  if (!command || command.kind !== "agent" || !connected(link)) return;
  const operation = String(command.operation || "");
  const payload = JSON.parse(command.payload || "{}");
  const chatId = link.chatId;
  const tabId = tabIdFor({});
  const risk = OPERATIONS[operation]?.risk || "act";
  const decision = permissions.decide({ chatId, operation, risk });
  let approved = decision === "allow";
  if (decision === "ask") {
    const answer = await approve(command.id, operation);
    approved = answer.approved === true;
    if (approved && answer.always) permissions.allowAlways(chatId, operation);
  }
  if (!approved) {
    await deviceApi({
      action: "result",
      commandId: command.id,
      error: "Declined in the browser panel.",
    });
    return;
  }
  const dispatched = await deviceApi({
    action: "dispatch",
    commandId: command.id,
    destination: decision === "allow" ? undefined : "approved",
  });
  if (!dispatched?.allowed) {
    await deviceApi({
      action: "result",
      commandId: command.id,
      error:
        "Full access is required for that action, or it was already handled.",
    });
    return;
  }
  try {
    const result = await execute(operation, payload, tabId, {});
    await deviceApi({
      action: "result",
      commandId: command.id,
      result: typeof result === "string" ? result : JSON.stringify(result),
    });
  } catch (error) {
    await deviceApi({
      action: "result",
      commandId: command.id,
      error: String(error?.message || error),
    });
  }
}

const hex = (bytes) =>
  Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
function post(port, message) {
  try {
    port?.postMessage(message);
  } catch {
    /* The disconnect handler owns cleanup. */
  }
}
function close(link, reason) {
  if (current !== link) return;
  current = undefined;
  clearTimeout(link.expiry);
  stopAgentPolling();
  permissions.clearChatPermissions();
  post(panel, { type: "offline", reason });
  post(link.port, { type: "offline", reason });
  link.port.disconnect();
  chrome.action.setBadgeText({ text: "" });
}
function connected(link) {
  return current === link && link?.until > Date.now();
}
const localOnlyMessage =
  "Local only is on. Change Privacy in the Chrome panel before connecting.";
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.privacy?.newValue === "local" && current)
    close(current, localOnlyMessage);
});
async function requestTicket(link) {
  if (current !== link || link.verifier) return;
  const verifier = hex(crypto.getRandomValues(new Uint8Array(32)));
  link.verifier = verifier;
  const challenge = hex(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)),
  );
  await trusted;
  const { installation, privacy } = await chrome.storage.local.get([
    "installation",
    "privacy",
  ]);
  if (current !== link) return;
  if (privacy === "local") return close(link, localOnlyMessage);
  link.installation = installation;
  post(link.port, {
    type: "challenge",
    challenge,
    deviceId: installation?.deviceId,
  });
}
async function acceptTicket(link, ticket) {
  if (
    !link.verifier ||
    link.exchanging ||
    typeof ticket !== "string" ||
    ticket.length > 2048
  )
    return;
  link.exchanging = true;
  const response = await fetch(APP + "/api/browser/pair", {
    method: "POST",
    credentials: "omit",
    redirect: "error",
    cache: "no-store",
    headers: { "Content-Type": "application/json", "X-Inventashif-Panel": "3" },
    body: JSON.stringify({
      ticket,
      verifier: link.verifier,
      credential: link.installation?.credential,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw Error("Authorization failed");
  const { deviceId, credential, grant, expires, chatId } =
    await response.json();
  if (current !== link) return;
  if (
    !deviceId ||
    !credential ||
    !grant ||
    !chatId ||
    (link.chatId && link.chatId !== chatId)
  )
    throw Error();
  if (!link.installation)
    await chrome.storage.local.set({ installation: { deviceId, credential } });
  if (current !== link) return;
  link.chatId = chatId;
  link.exchanging = false;
  link.verifier = null;
  link.until = Math.min(expires, Date.now() + 60000);
  permissions.setChat(chatId);
  clearTimeout(link.expiry);
  link.expiry = setTimeout(
    () => close(link, "Session expired. Reconnect in chat."),
    link.until - Date.now(),
  );
  post(link.port, {
    type: "authorized",
    grant,
    chatId,
    deviceId,
    expires: link.until,
  });
  chrome.action.setBadgeText({ text: "ON" });
  if (panel) post(panel, { type: "connected", chatId, expires: link.until });
  startAgentPolling(link);
  if (link.waiting) {
    const msg = link.waiting;
    link.waiting = null;
    if (panel && connected(link)) post(link.port, msg);
  }
}

chrome.runtime.onConnectExternal.addListener((port) => {
  const sender = port.sender;
  const url = sender?.url && new URL(sender.url);
  if (
    port.name !== protocol ||
    !url ||
    sender.frameId !== 0 ||
    !sender.tab ||
    url.origin !== APP ||
    !/^\/(c\/[\w-]+)?$/.test(url.pathname)
  )
    return port.disconnect();
  if (current) {
    post(port, {
      type: "offline",
      reason: "Disconnect the other chat before switching.",
    });
    return port.disconnect();
  }
  const link = { port, until: 0 };
  current = link;
  link.expiry = setTimeout(() => close(link, "Connection timed out."), 30000);
  const fail = () =>
    close(
      link,
      "Connection failed. Sign in again or forget this browser to pair a new account.",
    );
  port.onDisconnect.addListener(() => close(link, "Chat disconnected."));
  port.onMessage.addListener((msg) => {
    if (current !== link || !msg) return;
    if (msg.type === "ticket")
      return void acceptTicket(link, msg.ticket).catch(fail);
    if (!connected(link)) return;
    if (msg.type === "refresh") return void requestTicket(link).catch(fail);
    if (msg.type === "state" && msg.chatId === link.chatId) {
      link.state = msg;
      post(panel, msg);
    }
    if (msg.type === "receipt") post(panel, msg);
  });
  requestTicket(link).catch(fail);
});

chrome.runtime.onConnect.addListener((port) => {
  if (port.sender?.url !== panelURL || port.name !== protocol)
    return port.disconnect();
  if (panel && panel !== port) {
    post(port, {
      type: "occupied",
      reason: "Close the panel in the other Chrome window first.",
    });
    return;
  }
  panel = port;
  port.onDisconnect.addListener(() => {
    if (panel === port) {
      panel = undefined;
      if (current) current.waiting = null;
    }
  });
  if (connected(current)) {
    post(port, {
      type: "connected",
      chatId: current.chatId,
      expires: current.until,
    });
    if (current.state) post(port, current.state);
  } else
    post(port, {
      type: "offline",
      reason: "Connect from the browser button in your web chat.",
    });
  port.onMessage.addListener((msg) => {
    if (panel !== port || !msg) return;
    const link = current;
    if (msg.type === "forget") {
      if (link) close(link, "Device forgotten.");
      chrome.storage.local
        .remove("installation")
        .then(() => post(port, { type: "forgotten" }));
      return;
    }
    if (msg.type === "permissions") {
      post(port, { type: "permissions", id: msg.id, ...permissionsState() });
      return;
    }
    if (msg.type === "permission") {
      permissionsCommand(msg);
      return;
    }
    if (msg.type === "command") {
      void runCommand(msg).catch((error) =>
        post(port, {
          type: "command",
          id: msg.id,
          ok: false,
          error: String(error?.message || error),
        }),
      );
      return;
    }
    if (msg.type === "approval") {
      const answer = approvals.get(String(msg.id));
      if (answer)
        answer({
          approved: msg.approved === true,
          always: msg.always === true,
        });
      return;
    }
    if (msg.type === "tab") {
      panelTab = typeof msg.tabId === "number" ? msg.tabId : undefined;
      return;
    }
    if (!connected(link) || msg.chatId !== link.chatId) return;
    if (msg.type === "disconnect") return close(link, "Disconnected.");
    if (
      msg.type === "check" ||
      (msg.type === "refresh" && link.until - Date.now() < 30000)
    )
      return void requestTicket(link).catch(() =>
        close(link, "Reconnect in chat."),
      );
    if (msg.type === "stop") {
      link.waiting = null;
      post(link.port, { type: "stop" });
    }
    if (
      msg.type === "submit" &&
      !link.waiting &&
      typeof msg.text === "string" &&
      msg.text.trim() &&
      msg.text.length <= 32000 &&
      typeof msg.id === "string"
    ) {
      // Obtain a fresh first-party proof before forwarding each user gesture.
      link.waiting = {
        type: "submit",
        id: msg.id,
        text: msg.text,
        chatId: link.chatId,
      };
      requestTicket(link).catch(() => close(link, "Reconnect in chat."));
    }
  });
});
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "attach" || !tab?.id) return;
  // Only pass a tab reference. The panel reads it after a user gesture.
  chrome.sidePanel
    .open({ tabId: tab.id })
    .then(() => post(panel, { type: "selection", tabId: tab.id }))
    .catch(() => {});
});

// --- debugging session events -------------------------------------------
// The debugger API exists only after the optional permission is granted,
// so these listeners are registered when it becomes available.
function listenForDebugEvents() {
  if (!chrome.debugger?.onEvent) return;
  chrome.debugger.onEvent.addListener((source, method, params) => {
    debug.handleEvent(source, method, params);
  });
  chrome.debugger.onDetach.addListener((source, reason) => {
    const result = debug.handleDetach(source, reason);
    if (result) post(panel, { type: "debug", ...result });
  });
}
listenForDebugEvents();
chrome.permissions?.onAdded.addListener(({ permissions }) => {
  if (permissions?.includes("debugger")) listenForDebugEvents();
});
// Track the tab the user last interacted with so actions without an explicit
// tab id still target the right page.
let panelTab;
chrome.tabs.onActivated.addListener(({ tabId }) => {
  panelTab = tabId;
  chrome.storage.local.set({ panelTab: tabId });
});
chrome.action.onClicked.addListener((tab) => {
  if (tab?.id) panelTab = tab.id;
});

void permissions.loadPermissions();
chrome.storage.local.get("panelTab").then(({ panelTab: savedTab }) => {
  if (typeof savedTab === "number") panelTab = savedTab;
});
