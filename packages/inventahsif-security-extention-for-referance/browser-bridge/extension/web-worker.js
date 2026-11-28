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
function serialize(fn) {
  const job = tail.then(fn);
  tail = job.catch(() => {});
  return job;
}
async function sync() {
  await storageReady;
  const {
    webToken,
    listening = true,
    youtube = false,
  } = await chrome.storage.local.get(["webToken", "listening", "youtube"]);
  if (!webToken || !listening) return { command: null };
  try {
    if (!(await chrome.alarms.get(alarm)))
      await chrome.alarms.create(alarm, { periodInMinutes: 1 });
    const { command } = await api("/api/browser/device", webToken, {
      action: "poll",
      enabled: true,
      background: true,
      youtube,
    });
    let pending = command;
    if (command?.kind === "open_youtube") {
      pending = null;
      if (youtube && command.expiresAt > Date.now()) {
        const { allowed } = await api("/api/browser/device", webToken, {
          action: "dispatch",
          commandId: command.id,
        });
        if (allowed) {
          let reply;
          try {
            const tab = await chrome.tabs.create({
              url: "https://www.youtube.com/",
              active: true,
            });
            if (typeof tab.id !== "number") throw new Error();
            reply = { result: "opened" };
          } catch {
            reply = { error: "Chrome did not confirm opening a tab." };
          }
          await api("/api/browser/device", webToken, {
            action: "result",
            commandId: command.id,
            ...reply,
          });
        }
      }
    }
    await chrome.storage.session.set({
      connectedAt: Date.now(),
      connectionError: "",
    });
    await chrome.action.setBadgeText({ text: pending ? "READ" : "ON" });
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
      await sync().catch(() => {});
      return {};
    }
    const { webToken } = await chrome.storage.local.get("webToken");
    if (!webToken) throw new Error("Pair your browser first.");
    if (message.type === "start" || message.type === "youtube") {
      await chrome.storage.local.set(
        message.type === "start"
          ? { listening: true }
          : { youtube: message.enabled === true },
      );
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
      const { commandId, result, denied } = message;
      return api("/api/browser/device", webToken, {
        action: "result",
        commandId,
        ...(denied ? { error: "Page share declined." } : { result }),
      });
    }
    throw new Error("Unknown request.");
  }).then(respond, (error) => respond({ error: error.message }));
  return true;
});
