const BASE = "https://inventashif.tech";
const storageReady = chrome.storage.local.setAccessLevel({
  accessLevel: "TRUSTED_CONTEXTS",
});

async function api(path, token, body) {
  const response = await fetch(BASE + path, {
    method: "POST",
    credentials: "omit",
    redirect: "error",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(
      body.error || `Website returned HTTP ${response.status}.`,
    );
    error.status = response.status;
    throw error;
  }
  return response.json();
}

const alarm = "paired-browser-listener";
let tail = Promise.resolve();
let pauseRequested = false;
let stopGeneration = 0;
function serialize(fn) {
  const job = tail.then(fn);
  tail = job.catch(() => {});
  return job;
}
async function openTab(webToken, commandId, url, destination) {
  if (pauseRequested) return { allowed: false };
  const { allowed } = await api("/api/browser/device", webToken, {
    action: "dispatch",
    commandId,
    destination,
  });
  if (!allowed || pauseRequested) return { allowed: false };
  let reply;
  try {
    const tab = await chrome.tabs.create({ url, active: true });
    if (typeof tab.id !== "number") throw new Error();
    reply = { result: "opened" };
  } catch {
    reply = { error: "Chrome did not confirm opening a tab." };
  }
  const result = await api("/api/browser/device", webToken, {
    action: "result",
    commandId,
    ...reply,
  });
  if (reply.error) throw new Error(reply.error);
  return result;
}

async function ensureAlarm() {
  if (!(await chrome.alarms.get(alarm)))
    await chrome.alarms.create(alarm, { periodInMinutes: 1 });
}

async function syncPause(webToken) {
  await ensureAlarm();
  try {
    await api("/api/browser/device", webToken, {
      action: "poll",
      enabled: false,
    });
  } catch (error) {
    // An invalid device credential cannot be used to dispatch a command.
    if (error.status !== 401) return { command: null, pausePending: true };
  }
  await chrome.storage.local.remove("pausePending");
  await chrome.alarms.clear(alarm);
  return { command: null };
}

async function sync() {
  await storageReady;
  const {
    webToken,
    listening = true,
    youtube = false,
    pausePending = false,
  } = await chrome.storage.local.get([
    "webToken",
    "listening",
    "youtube",
    "pausePending",
  ]);
  if (!webToken) return { command: null };
  if (!listening) {
    await chrome.action.setBadgeText({ text: "OFF" });
    return pausePending ? syncPause(webToken) : { command: null };
  }
  if (pauseRequested) return { command: null };
  await ensureAlarm();
  let command;
  try {
    ({ command } = await api("/api/browser/device", webToken, {
      action: "poll",
      enabled: true,
      background: true,
      youtube,
      reviewedNavigation: true,
    }));
  } catch (error) {
    if (pauseRequested) return { command: null };
    await chrome.storage.session.set({
      connectedAt: 0,
      connectionError:
        error.name === "TimeoutError" || error instanceof TypeError
          ? "Cannot reach inventashif.tech. Check the website, then retry."
          : error.message,
    });
    await chrome.action.setBadgeText({ text: "!" });
    throw error;
  }
  if (pauseRequested) return { command: null };
  await chrome.storage.session.set({
    connectedAt: Date.now(),
    connectionError: "",
  });
  const pending = command?.kind === "open_youtube" ? null : command;
  await chrome.action.setBadgeText({
    text: pending?.kind === "open_link" ? "LINK" : pending ? "READ" : "ON",
  });
  if (
    command?.kind === "open_youtube" &&
    youtube &&
    command.expiresAt > Date.now()
  ) {
    await openTab(webToken, command.id, "https://www.youtube.com/");
  }
  return { command: pending };
}
const wake = () => serialize(sync).catch(() => {});
chrome.runtime.onStartup.addListener(wake);
chrome.runtime.onInstalled.addListener(wake);
chrome.alarms.onAlarm.addListener((event) => {
  if (event.name === alarm) wake();
});
chrome.runtime.onMessage.addListener((message, sender, respond) => {
  const evidence = sender.url === chrome.runtime.getURL("network.html");
  if (evidence) {
    if (!["evidence_request", "evidence_share"].includes(message.type)) return;
  } else if (sender.url !== chrome.runtime.getURL("web-popup.html")) return;
  if (message.type === "stop") {
    pauseRequested = true;
    stopGeneration++;
  }
  const generation = stopGeneration;
  serialize(async () => {
    await storageReady;
    if (message.type === "pair" && /^\d{6}$/.test(message.code)) {
      const { token, device } = await api(
        "/api/browser/pair",
        message.code,
        {},
      );
      await chrome.storage.local.set({
        webToken: token,
        deviceName: device.name,
        listening: true,
        youtube: false,
        pausePending: false,
      });
      if (generation === stopGeneration) pauseRequested = false;
      await sync().catch(() => {});
      return {};
    }
    const {
      webToken,
      listening = true,
      pausePending,
    } = await chrome.storage.local.get([
      "webToken",
      "listening",
      "pausePending",
    ]);
    if (!webToken) throw new Error("Pair your browser first.");
    if (evidence) {
      const { inspectApprovedTargets } = await chrome.storage.local.get(
        "inspectApprovedTargets",
      );
      if (!listening || pauseRequested || !inspectApprovedTargets)
        throw new Error("Capture or listening is paused.");
      if (message.type === "evidence_request") return sync();
      if (
        typeof message.result !== "string" ||
        !message.result.trim() ||
        message.result.length > 16000
      )
        throw new Error("Invalid preview.");
      return api("/api/browser/device", webToken, {
        action: "result",
        commandId: message.commandId,
        result: message.result,
      });
    }
    if (message.type === "start" || message.type === "youtube") {
      if (message.type === "start" && pausePending) {
        const result = await syncPause(webToken);
        if (result.pausePending)
          throw new Error(
            "Still paused. Reconnect to inventashif.tech before resuming.",
          );
      }
      await chrome.storage.local.set(
        message.type === "start"
          ? { listening: true }
          : { youtube: message.enabled === true },
      );
      if (message.type === "start" && generation === stopGeneration)
        pauseRequested = false;
      if (message.type === "start") return sync().catch(() => ({}));
      return sync();
    }
    if (message.type === "poll") return sync();
    if (message.type === "stop") {
      await chrome.storage.local.set({ listening: false, pausePending: true });
      await chrome.storage.session.remove(["connectedAt", "connectionError"]);
      return sync();
    }
    if (message.type === "reply") {
      if (!listening || pauseRequested) return { allowed: false };
      const { commandId, result, denied, link } = message;
      return api("/api/browser/device", webToken, {
        action: "result",
        commandId,
        ...(denied
          ? { error: link ? "Link request declined." : "Page share declined." }
          : { result }),
      });
    }
    if (message.type === "approve_link") {
      if (!listening || pauseRequested) return { allowed: false };
      const { commandId, destination } = message;
      const url = new URL(destination);
      if (
        url.protocol !== "https:" ||
        url.username ||
        url.password ||
        url.href !== destination ||
        destination.length > 2000
      )
        throw new Error("Invalid HTTPS link.");
      return openTab(webToken, commandId, url.href, destination);
    }
    throw new Error("Unknown request.");
  }).then(respond, (error) => respond({ error: error.message }));
  return true;
});
