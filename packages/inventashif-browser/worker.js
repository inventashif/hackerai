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
