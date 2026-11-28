const $ = (id) => document.getElementById(id);
let request;
let waiting = false;
let timer;
let generation = 0;
let tabId;

async function send(message) {
  const response = await chrome.runtime.sendMessage(message);
  if (!response || response.error)
    throw new Error(response?.error || "Extension unavailable.");
  return response;
}

function clearRequest() {
  request = undefined;
  $("request").hidden = true;
  $("share").disabled = true;
  $("text").value = "";
}

async function stop() {
  generation++;
  waiting = false;
  clearTimeout(timer);
  clearRequest();
  $("wait").disabled = false;
  $("pair").disabled = false;
  $("stop").disabled = true;
  await send({ type: "stop" });
}

async function poll(run) {
  if (run !== generation) return;
  try {
    if (request?.expiresAt <= Date.now()) {
      clearRequest();
      $("status").textContent = "Page request expired.";
    }
    const { command } = await send({ type: "poll" });
    if (run !== generation) return;
    if (!command || (request && request.id !== command.id)) clearRequest();
    if (command && !request) {
      request = command;
      $("request").hidden = false;
      $("preview").disabled = false;
      $("deny").disabled = false;
      $("status").textContent = "Review and share the page, or decline.";
    }
    if (!command)
      $("status").textContent = "Connected. No page request pending.";
    timer = setTimeout(() => poll(run), 4000);
  } catch (error) {
    if (run !== generation) return;
    clearRequest();
    timer = setTimeout(() => poll(run), 10000);
    $("status").textContent = error.message;
  }
}

// Runs in the isolated scripting world on the user-selected top-level tab.
function capture() {
  if (!["http:", "https:"].includes(location.protocol)) return "";
  const url = new URL(location.href);
  const exclude =
    "input,textarea,select,script,style,noscript,[hidden],[aria-hidden=true],[contenteditable]";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let text = `${document.title.slice(0, 300)}\n${url.origin}\n\n`;
  while (text.length < 16000 && walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent || parent.closest(exclude)) continue;
    if (
      !parent.checkVisibility({ checkVisibilityCSS: true, checkOpacity: true })
    )
      continue;
    if (node.textContent.trim())
      text += `${node.textContent.trim().slice(0, 16000 - text.length)}\n`;
  }
  return text.slice(0, 16000);
}

function action(id, handler) {
  $(id).onclick = async () => {
    $(id).disabled = true;
    try {
      await handler();
    } catch (error) {
      $("status").textContent = error.message;
    } finally {
      $("pair").disabled = false;
      $("wait").disabled = waiting;
      $("stop").disabled = !waiting;
      $("check").disabled = !waiting;
      $("preview").disabled = !request;
      $("share").disabled = !request || !$("text").value.trim();
      $("deny").disabled = !request;
    }
  };
}

async function showDevice() {
  const {
    deviceName,
    webToken,
    listening = true,
    youtube = false,
  } = await chrome.storage.local.get([
    "deviceName",
    "webToken",
    "listening",
    "youtube",
  ]);
  const { connectedAt, connectionError } = await chrome.storage.session.get([
    "connectedAt",
    "connectionError",
  ]);
  $("device").textContent = !webToken
    ? "Not paired"
    : `${deviceName || "Chrome"} · Pairing saved · ${!listening ? "Paused" : connectionError ? connectionError : connectedAt && Date.now() - connectedAt < 150000 ? "Connected" : "Checking connection…"}`;
  $("youtube").disabled = !webToken;
  $("youtube").checked = youtube;
  return Boolean(webToken && listening);
}

action("pair", async () => {
  const code = $("code").value.trim();
  if (!/^\d{6}$/.test(code))
    throw new Error("Paste a fresh pairing code from the website.");
  await send({ type: "pair", code });
  $("code").value = "";
  $("setup").open = false;
  await initialize();
  $("status").textContent = "Browser paired.";
});
async function initialize() {
  const listen = await showDevice();
  const paired = !!(await chrome.storage.local.get("deviceName")).deviceName;
  $("setup").open = !paired;
  $("check").disabled = !listen;
  $("wait").disabled = !paired || listen;
  $("stop").disabled = !listen;
  if (!listen) return;
  clearTimeout(timer);
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  tabId = tab?.id;
  waiting = true;
  $("status").textContent =
    "Waiting. Ask your Agent to review the page via your paired browser.";
  $("wait").disabled = true;
  $("stop").disabled = false;
  void poll(++generation);
}
action("check", async () => {
  clearTimeout(timer);
  $("status").textContent = "Checking inventashif.tech…";
  await poll(++generation);
});
action("wait", async () => {
  await send({ type: "start" });
  await initialize();
});
action("stop", async () => {
  await stop();
  $("status").textContent = "Stopped waiting.";
});
action("preview", async () => {
  if (typeof tabId !== "number")
    throw new Error("Open this popup on the page you want to share.");
  const selected = request;
  $("text").value = "";
  $("share").disabled = true;
  const [preview] = await chrome.scripting.executeScript({
    target: { tabId },
    func: capture,
  });
  if (request !== selected) return;
  if (!preview?.result) throw new Error("This tab cannot be captured.");
  $("text").value = preview.result;
});

for (const id of ["share", "deny"])
  action(id, async () => {
    if (!request || request.expiresAt <= Date.now())
      throw new Error("Page request expired.");
    $("share").disabled = true;
    $("deny").disabled = true;
    const { allowed } = await send({
      type: "reply",
      commandId: request.id,
      denied: id === "deny",
      result: $("text").value,
    });
    clearRequest();
    $("status").textContent = allowed
      ? id === "deny"
        ? "Declined."
        : "Reviewed text shared."
      : "Request already closed or cancelled.";
  });
$("youtube").onchange = async () => {
  try {
    await send({ type: "youtube", enabled: $("youtube").checked });
  } catch (error) {
    $("status").textContent = error.message;
  }
  await showDevice();
};
chrome.storage.onChanged.addListener(() => {
  void showDevice();
});
initialize().catch((error) => {
  $("status").textContent = error.message;
});
