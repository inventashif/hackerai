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
    throw new Error(body.error || `Website returned HTTP ${response.status}.`);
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

async function sync() {
  await storageReady;
  const {
    webToken,
    listening = true,
    youtube = false,
  } = await chrome.storage.local.get(["webToken", "listening", "youtube"]);
  if (!webToken || !listening || pauseRequested) return { command: null };
  try {
    if (!(await chrome.alarms.get(alarm)))
      await chrome.alarms.create(alarm, { periodInMinutes: 1 });
    const { command } = await api("/api/browser/device", webToken, {
      action: "poll",
      enabled: true,
      background: true,
      youtube,
      reviewedNavigation: true,
    });
    let pending = command;
    if (command?.kind === "open_youtube") {
      pending = null;
      if (youtube && command.expiresAt > Date.now()) {
        await openTab(webToken, command.id, "https://www.youtube.com/");
      }
    }
    await chrome.storage.session.set({
      connectedAt: Date.now(),
      connectionError: "",
    });
    await chrome.action.setBadgeText({
      text: pending?.kind === "open_link" ? "LINK" : pending ? "READ" : "ON",
    });
    return { command: pending };
  } catch (error) {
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
}
const wake = () => serialize(sync).catch(() => {});
chrome.runtime.onStartup.addListener(wake);
chrome.runtime.onInstalled.addListener(wake);
chrome.alarms.onAlarm.addListener((event) => {
  if (event.name === alarm) wake();
});
chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.url !== chrome.runtime.getURL("web-popup.html")) return;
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
      });
      if (generation === stopGeneration) pauseRequested = false;
      await sync().catch(() => {});
      return {};
    }
    const { webToken, listening = true } = await chrome.storage.local.get([
      "webToken",
      "listening",
    ]);
    if (!webToken) throw new Error("Pair your browser first.");
    if (message.type === "start" || message.type === "youtube") {
      await chrome.storage.local.set(
        message.type === "start"
          ? { listening: true }
          : { youtube: message.enabled === true },
      );
      if (message.type === "start" && generation === stopGeneration)
        pauseRequested = false;
      return sync();
    }
    if (message.type === "poll") return sync();
    if (message.type === "stop") {
      await chrome.storage.local.set({ listening: false });
      await chrome.alarms.clear(alarm);
      await chrome.action.setBadgeText({ text: "OFF" });
      return api("/api/browser/device", webToken, {
        action: "poll",
        enabled: false,
      });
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
