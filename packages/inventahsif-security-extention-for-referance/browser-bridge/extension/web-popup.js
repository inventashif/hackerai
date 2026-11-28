const $ = (id) => document.getElementById(id);
let request;
let waiting = false;
let timer;
let generation = 0;
let tabId;
let paired = false;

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
  $("wait").disabled = !paired;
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
      $("status").textContent = "Connected. No browser request pending.";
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
      $("wait").disabled = !paired || waiting;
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

// Injected only by the user's Inspect button into the top-level document.
function inspectControls() {
  if (!["http:", "https:"].includes(location.protocol)) return [];
  const controls = [];
  for (const element of document.querySelectorAll(
    'a[href],button,[role="button"],[role="link"]',
  )) {
    if (
      element.closest(
        '[aria-hidden="true"],[hidden],[inert],[contenteditable]',
      ) ||
      !element.checkVisibility({ checkVisibilityCSS: true, checkOpacity: true })
    )
      continue;
    const rect = element.getBoundingClientRect();
    const left = Math.max(0, rect.left);
    const right = Math.min(document.documentElement.clientWidth, rect.right);
    const top = Math.max(0, rect.top);
    const bottom = Math.min(document.documentElement.clientHeight, rect.bottom);
    if (left >= right || top >= bottom) continue;
    const x = Math.floor((left + right) / 2);
    const y = Math.floor((top + bottom) / 2);
    if (!element.contains(document.elementFromPoint(x, y))) continue;
    const label =
      element.getAttribute("aria-label") ||
      element.innerText ||
      element.title ||
      "";
    controls.push(
      `${element.getAttribute("role") || element.localName} (${x}, ${y}): ${label.trim().replace(/\s+/g, " ").slice(0, 100) || "(unlabelled)"}`,
    );
    if (controls.length === 100) break;
  }
  return controls;
}

function inspectStructure() {
  if (!["http:", "https:"].includes(location.protocol)) return [];
  const rows = [];
  // Keep traversal proportional to the preview limit even on very wide trees.
  const stack = [{ next: document.documentElement, depth: 0 }];
  while (stack.length && rows.length < 500) {
    const cursor = stack.at(-1);
    const node = cursor.next;
    if (!node) {
      stack.pop();
      continue;
    }
    cursor.next = node.nextElementSibling;
    const indent = "  ".repeat(Math.min(24, cursor.depth));
    rows.push(`${indent}<${node.localName}>`);
    if (node.firstElementChild)
      stack.push({ next: node.firstElementChild, depth: cursor.depth + 1 });
    if (node.shadowRoot) {
      rows[rows.length - 1] += " [open shadow root]";
      stack.push({
        next: node.shadowRoot.firstElementChild,
        depth: cursor.depth + 1,
      });
    }
  }
  if (stack.some((cursor) => cursor.next)) rows.push("… preview limit reached");
  return rows;
}

async function inspectTab(func) {
  const output = $("inspection");
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    const [frame] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func,
    });
    output.textContent =
      frame.result.join("\n") || "No matching elements found.";
  } catch {
    output.textContent =
      "Open the extension on a regular web page to inspect it.";
  }
}
$("inspect").onclick = () => inspectTab(inspectControls);
$("inspect-dom").onclick = () => inspectTab(inspectStructure);

const ocrImage = $("ocr-image");
async function readImage(getImage) {
  ocrImage.disabled = true;
  $("ocr-tab").disabled = true;
  let worker;
  try {
    $("inspection").textContent = "Reading image…";
    const image = await getImage();
    const base = chrome.runtime.getURL("ocr/");
    worker = await globalThis.Tesseract.createWorker("eng", 1, {
      workerPath: base + "worker.min.js",
      corePath: base + "tesseract-core-lstm.wasm.js",
      langPath: base,
      workerBlobURL: false,
      cacheMethod: "none",
    });
    const { data } = await worker.recognize(image);
    $("inspection").textContent = data.text.trim() || "No text detected.";
  } catch {
    $("inspection").textContent =
      "Could not read this image. Try a smaller PNG, JPEG or WebP.";
  } finally {
    if (worker) await worker.terminate();
    ocrImage.value = "";
    ocrImage.disabled = false;
    $("ocr-tab").disabled = false;
  }
}
ocrImage.onchange = () => {
  const file = ocrImage.files[0];
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) {
    $("inspection").textContent = "Choose an image of 8 MB or less.";
    ocrImage.value = "";
    return;
  }
  void readImage(() => file);
};
$("ocr-tab").onclick = () =>
  readImage(async () => {
    const active = async () =>
      (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
    const tab = await active();
    if (!/^https?:\/\//.test(tab?.url)) throw new Error();
    const image = await chrome.tabs.captureVisibleTab(tab.windowId, {
      format: "png",
    });
    const current = await active();
    if (current?.id !== tab.id || current.url !== tab.url) throw new Error();
    return image;
  });

async function showDevice() {
  const {
    deviceName,
    webToken,
    listening = true,
    youtube = false,
    pausePending = false,
  } = await chrome.storage.local.get([
    "deviceName",
    "webToken",
    "listening",
    "youtube",
    "pausePending",
  ]);
  const { connectedAt, connectionError } = await chrome.storage.session.get([
    "connectedAt",
    "connectionError",
  ]);
  paired = Boolean(webToken);
  const connection = !listening
    ? pausePending
      ? "Paused locally · Website confirmation pending"
      : "Paused"
    : connectionError ||
      (connectedAt && Date.now() - connectedAt < 150000
        ? "Connected"
        : "Checking connection…");
  $("device").textContent = !paired
    ? "Not paired"
    : `${deviceName || "Chrome"} · Pairing saved · ${connection}`;
  $("youtube").disabled = !paired;
  $("youtube").checked = youtube;
  return paired && listening;
}

action("pair", async () => {
  const code = $("code").value.trim();
  if (!/^\d{6}$/.test(code))
    throw new Error("Paste a fresh pairing code from the website.");
  await send({ type: "pair", code });
  $("code").value = "";
  $("setup").open = false;
  await initialize();
});
async function initialize() {
  const listen = await showDevice();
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
