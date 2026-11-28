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
  $("approve-link").disabled = true;
  $("destination").textContent = "";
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
      $("status").textContent = "Browser request expired.";
    }
    const { command } = await send({ type: "poll" });
    if (run !== generation) return;
    if (!command || (request && request.id !== command.id)) clearRequest();
    if (command && !request) {
      request = command;
      const link = command.kind === "open_link";
      $("request").hidden = false;
      $("page-request").hidden = link;
      $("link-request").hidden = !link;
      $("destination").textContent = link ? command.destination : "";
      $("preview").disabled = link;
      $("approve-link").disabled = !link;
      $("deny").disabled = false;
      $("status").textContent = link
        ? "Review the destination before opening the link."
        : "Review and share the page, or decline.";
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
      const pageRequest = request && !request.kind;
      $("preview").disabled = !pageRequest;
      $("share").disabled = !pageRequest || !$("text").value.trim();
      $("approve-link").disabled = request?.kind !== "open_link";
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
  if (!request || request.kind) return;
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

for (const id of ["share", "deny", "approve-link"])
  action(id, async () => {
    if (!request || request.expiresAt <= Date.now())
      throw new Error("Browser request expired.");
    const { id: commandId, kind, destination } = request;
    const link = kind === "open_link";
    if (id !== "deny" && link !== (id === "approve-link")) return;
    $("share").disabled = true;
    $("deny").disabled = true;
    $("approve-link").disabled = true;
    const { allowed } = await send(
      id === "approve-link"
        ? { type: "approve_link", commandId, destination }
        : {
            type: "reply",
            commandId,
            denied: id === "deny",
            link,
            result: $("text").value,
          },
    );
    clearRequest();
    $("status").textContent = allowed
      ? id === "deny"
        ? "Declined."
        : link
          ? "Chrome opened a new tab."
          : "Reviewed text shared."
      : "No confirmation. Check Chrome before retrying.";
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
