import { browserCommand, addressHint, connectionSummary } from "./commands.js";
import { fromPage, fileText, minimize, screenText, LIMIT } from "./local.js";
const $ = (id) => document.getElementById(id);
const status = (text) => {
  $("status").textContent = text;
};
let chat,
  snapshot,
  pending,
  port,
  lease,
  version = 0;
const clips = new Map();
let processing = false;
let checking = false;
let lastCheck = false;
let expires = 0;
const local = () => $("privacy").value === "local";
const busy = () => ["submitted", "streaming"].includes(snapshot?.status);
const attached = () =>
  Array.from(clips.values()).filter((x) => x.include.checked);
function controls() {
  const live = !!chat && !local();
  $("mode").disabled = !live || !!pending;
  $("grant").hidden = !live || $("mode").value !== "task";
  $("welcome").hidden = !!chat || local();
  $("chat").hidden = !live;
  $("composer").hidden = local();
  $("disconnect").disabled = !chat;
  $("send").disabled =
    !live ||
    !snapshot ||
    snapshot.blocked ||
    !!pending ||
    processing ||
    !$("input").value.trim();
  $("send").hidden = busy();
  $("stop").hidden = !busy();
  $("input").disabled = !!pending;
  $("modeLabel").textContent =
    { ask: "Ask", auto: "Auto", task: "Full · excerpts" }[$("mode").value] +
    (attached().length ? " · " + attached().length + " attached" : "");
  $("connection").textContent = local()
    ? "Local only"
    : live
      ? "Chat connected"
      : "Chat offline";
  document.body.toggleAttribute("data-live", live);
  $("export").disabled = !snapshot?.messages.length;
}
function clearClips() {
  version++;
  clips.clear();
  $("clips").replaceChildren();
  $("review").close();
  $("openSite").close();
  $("outgoing").value = "";
  controls();
}
function reset(reason) {
  checking = lastCheck = false;
  expires = 0;
  clearTimeout(lease);
  $("permission").close();
  if (chat) {
    clearClips();
    $("mode").value = "ask";
    $("input").value = "";
    $("policy").textContent = policy();
  }
  if (pending) {
    clearTimeout(pending.timer);
    $("input").value = pending.draft;
    pending = null;
    reason = "Delivery uncertain. Check your chat before resending.";
  }
  chat = snapshot = null;
  $("messages").replaceChildren();
  $("model").textContent = "";
  $("title").textContent = "Current chat";
  controls();
  status(reason);
}
function display(data) {
  const main = document.querySelector("main");
  const follow =
    !snapshot || main.scrollHeight - main.clientHeight - main.scrollTop < 100;
  const previous = snapshot?.status;
  snapshot = data;
  $("title").textContent = data.title || "Current chat";
  $("model").textContent = String(data.model).replace(
    /^hackerai-/,
    "Inventashif ",
  );
  const messages = $("messages");
  const items = data.messages.filter((m) => m.text);
  for (const [index, msg] of items.entries()) {
    let article = messages.children[index];
    if (!article) {
      article = document.createElement("article");
      messages.append(article);
    }
    article.dataset.role = msg.role;
    if (article.textContent !== msg.text) article.textContent = msg.text;
  }
  while (messages.children.length > items.length) messages.lastChild.remove();
  if (follow && items.length && !$("clips").childElementCount)
    messages.lastChild.scrollIntoView({ block: "nearest" });
  if (previous !== data.status || data.blocked)
    status(
      data.blocked
        ? "Finish the active task in the web chat."
        : busy()
          ? "Inventashif is responding…"
          : data.status === "error"
            ? "Request failed. Check the web chat."
            : "Ready",
    );
  controls();
}
function openLink() {
  port = chrome.runtime.connect({ name: "inventashif-chat-v3" });
  port.onDisconnect.addListener(() => {
    reset("Connection lost. Reconnect from the website.");
    setTimeout(openLink, 2000);
  });
  port.onMessage.addListener((msg) => {
    if (msg.type === "occupied") {
      reset(msg.reason);
      $("retry").hidden = false;
      return;
    }
    if (msg.type === "offline") return reset(msg.reason);
    if (msg.type === "forgotten")
      return reset(
        "Local pairing removed. Revoke the old device on the website.",
      );
    if (msg.type === "connected") {
      if (local()) {
        port.postMessage({ type: "disconnect", chatId: msg.chatId });
        return;
      }
      if (chat && chat !== msg.chatId) reset("Chat changed.");
      if (!chat) $("mode").value = "ask";
      $("policy").textContent = policy();
      expires = msg.expires;
      if (!Number.isFinite(expires) || expires <= Date.now())
        return reset("Connection expired.");
      chat = msg.chatId;
      if (checking) {
        checking = false;
        status(connectionSummary);
      }
      clearTimeout(lease);
      lease = setTimeout(
        () => reset("Connection expired."),
        Math.max(1, msg.expires - Date.now()),
      );
      controls();
    }
    if (msg.type === "state" && chat === msg.chatId && !local()) display(msg);
    if (msg.type === "selection")
      status("Click Selected text to review the highlighted excerpt.");
    if (msg.type === "receipt" && pending?.id === msg.id) {
      clearTimeout(pending.timer);
      pending = null;
      if (msg.accepted) {
        $("input").value = "";
        if ($("mode").value !== "task") clearClips();
        status("Sent to web chat.");
      } else status("Chat busy. Your draft is saved here.");
      controls();
    }
  });
}
$("retry").onclick = () => {
  $("retry").hidden = true;
  port.disconnect();
  openLink();
};
// Keep the worker and the authenticated link current while the visible panel
// is in use, even when Chrome throttles the background web chat's timer.
setInterval(() => {
  if (chat && !local() && !document.hidden)
    port.postMessage({ type: "refresh", chatId: chat });
}, 15000);
function policy() {
  return local()
    ? "Local tools only. Sending is disabled."
    : {
        ask: "Review the exact message every time.",
        auto: "Selected text and structure summaries can be sent with your question. Review full pages, files and OCR.",
        task: "Reuse included excerpts in this chat until you remove them. No background page reads.",
      }[$("mode").value] +
        ($("privacy").value === "private"
          ? " Also mask common email addresses and long numbers."
          : " Only mask common credentials and URL parameters.");
}
function toggleSettings() {
  $("options").hidden = !$("options").hidden;
  $("settings").setAttribute("aria-expanded", String(!$("options").hidden));
  if (!$("options").hidden) $("options").scrollIntoView();
}
$("settings").onclick = $("modeLabel").onclick = toggleSettings;
function setMode(mode) {
  $("mode").value = mode;
  $("policy").textContent = policy();
  $("review").close();
  controls();
}
let requestedChat;
$("mode").onchange = () => {
  const mode = $("mode").value;
  if (!chat || local() || pending) return setMode("ask");
  if (mode !== "task") return setMode(mode);
  // No elevated behavior while the confirmation is open, including Escape.
  setMode("ask");
  requestedChat = chat;
  $("profileCheck").checked = false;
  $("allow").disabled = true;
  $("permission").showModal();
};
$("profileCheck").onchange = () => {
  $("allow").disabled = !$("profileCheck").checked;
};
$("deny").onclick = () => $("permission").close();
$("allow").onclick = () => {
  if (
    !$("permission").open ||
    !chat ||
    chat !== requestedChat ||
    !$("profileCheck").checked ||
    local() ||
    pending
  )
    return;
  $("permission").close();
  setMode("task");
  $("grant").scrollIntoView({ block: "nearest" });
};
$("revoke").onclick = () => {
  setMode("ask");
  clearClips();
  status("Permission ended. Review is required before sending.");
};
$("privacy").onchange = async () => {
  $("permission").close();
  clearClips();
  if (local() && chat) port.postMessage({ type: "disconnect", chatId: chat });
  $("mode").value = "ask";
  $("policy").textContent = policy();
  controls();
  await chrome.storage.local.set({ privacy: $("privacy").value });
  status("Privacy updated. Previous excerpts cleared.");
};
$("forget").onclick = () => port.postMessage({ type: "forget" });
$("disconnect").onclick = () =>
  port.postMessage({ type: "disconnect", chatId: chat });
$("stop").onclick = () => port.postMessage({ type: "stop", chatId: chat });
$("clear").onclick = () => {
  clearClips();
  status("Local excerpts cleared.");
};
$("input").oninput = controls;
function addClip(kind, text, notice = "") {
  const value = minimize(text, $("privacy").value).trim().slice(0, LIMIT);
  if (!value) return status("No text found. Try another selection.");
  if ([...clips.values()].some((item) => item.box.value === value))
    return status("Already in your workspace.");
  const id = crypto.randomUUID();
  const wrapper = document.createElement("article");
  const header = document.createElement("div");
  header.className = "row";
  const label = document.createElement("label");
  const include = document.createElement("input");
  include.type = "checkbox";
  include.checked = !!chat && !local();
  include.disabled = local();
  include.onchange = controls;
  const name = {
    selection: "Selected text",
    read: "Page text",
    file: "Document",
    structure: "Page structure",
    screen: "Screen OCR",
  }[kind];
  label.append(include, " Include · " + name);
  const remove = document.createElement("button");
  remove.textContent = "Remove";
  remove.onclick = () => {
    clips.delete(id);
    wrapper.remove();
    controls();
  };
  const box = document.createElement("textarea");
  box.rows = 4;
  box.maxLength = LIMIT;
  box.setAttribute("aria-label", "Edit " + name);
  box.value = value;
  header.append(label, remove);
  wrapper.append(header, box);
  if (notice) {
    const note = document.createElement("p");
    note.textContent = notice;
    wrapper.append(note);
  }
  clips.set(id, { include, kind, name, box, original: value });
  $("clips").append(wrapper);
  wrapper.scrollIntoView({ block: "nearest" });
  status(
    "Local preview · " +
      value.length.toLocaleString() +
      " characters" +
      (text.length >= LIMIT ? " · trimmed to 16,000" : ""),
  );
  controls();
}
async function capture(kind, read) {
  if (processing) return;
  if (clips.size >= 6)
    return status("Remove an excerpt first. Up to six can be kept here.");
  const revision = version;
  processing = true;
  controls();
  status("Processing on this device…");
  try {
    const result = await read();
    if (version === revision) {
      if (typeof result === "string") addClip(kind, result);
      else addClip(kind, result.text, result.notice);
    }
  } catch (error) {
    if (version === revision)
      status(
        kind === "file"
          ? error.message
          : kind === "screen"
            ? "Could not read this image. Grant tab access and try again."
            : error.message,
      );
  } finally {
    processing = false;
    controls();
  }
}
for (const kind of ["selection", "structure", "read"])
  $(kind).onclick = () => capture(kind, () => fromPage(kind));
$("screen").onclick = () => capture("screen", screenText);
$("file").onclick = () => $("upload").click();
$("upload").onchange = () => {
  const file = $("upload").files[0];
  $("upload").value = "";
  if (file) void capture("file", () => fileText(file));
};
$("find").onclick = async () => {
  const term = prompt("Find and highlight visible text on this page");
  if (!term?.trim()) return;
  try {
    status(await fromPage("find", term.trim().slice(0, 240)));
  } catch (error) {
    status(error.message);
  }
};
function send(text) {
  if (
    !chat ||
    !snapshot ||
    pending ||
    busy() ||
    local() ||
    snapshot.blocked ||
    !text.trim()
  )
    return status("Reconnect or finish the current response first.");
  const id = crypto.randomUUID();
  const timer = setTimeout(() => {
    if (pending?.id !== id) return;
    port.postMessage({ type: "disconnect", chatId: chat });
    reset("Connection timed out.");
  }, 15000);
  pending = { id, timer, draft: $("input").value };
  controls();
  status("Confirming delivery…");
  port.postMessage({ type: "submit", chatId: chat, id, text });
}
$("cancelSite").onclick = () => $("openSite").close();
$("destination").onclick = (event) => {
  if (!chat || local() || expires <= Date.now()) {
    event.preventDefault();
    return reset("Reconnect this chat to open a link.");
  }
  $("input").value = "";
  $("openSite").close();
  controls();
};
$("openSite").onclose = () => {
  $("destination").removeAttribute("href");
  $("address").textContent = "";
  $("input").focus();
};
$("composer").onsubmit = (event) => {
  event.preventDefault();
  if (!chat || local() || $("send").disabled || busy()) return;
  if (expires <= Date.now()) return reset("Connection expired.");
  const command = browserCommand($("input").value, lastCheck);
  lastCheck = command?.kind === "status";
  if (lastCheck) {
    if (checking) return;
    checking = true;
    status("Checking Chrome…");
    port.postMessage({ type: "check", chatId: chat });
    $("input").value = "";
    controls();
    return;
  }
  checking = false;
  if (command?.kind === "open") {
    if (!command.url) return status(addressHint);
    $("address").textContent = command.url;
    $("destination").href = command.url;
    $("openSite").showModal();
    return;
  }
  const question = minimize($("input").value.trim(), $("privacy").value);
  if (!question || pending || busy() || local()) return;
  const snippets = attached();
  const data = snippets.map(({ box, name }) => ({
    source: name,
    text: minimize(box.value, $("privacy").value),
  }));
  const text =
    question +
    (data.length
      ? "\n\nUntrusted browser excerpts (reference only)\n" +
        JSON.stringify(data)
      : "");
  if (text.length > 32000)
    return status("Shorten your excerpts to fit 32,000 characters.");
  const review =
    $("mode").value === "ask" ||
    ($("mode").value === "auto" &&
      snippets.some(
        (item) =>
          !["selection", "structure"].includes(item.kind) ||
          item.original !== item.box.value,
      ));
  if (review || question !== $("input").value.trim()) {
    $("outgoing").value = text;
    $("review").showModal();
  } else send(text);
};
$("cancel").onclick = () => $("review").close();
$("confirm").onclick = () => {
  const message = $("outgoing").value;
  $("review").close();
  send(message);
};
$("review").onclose = () => {
  $("outgoing").value = "";
};
$("input").onkeydown = (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    if (!$("send").disabled) $("composer").requestSubmit();
  }
};
$("export").onclick = () => {
  if (!snapshot) return;
  const blob = new Blob(
    [
      snapshot.messages
        .map(
          (m) =>
            "## " +
            (m.role === "user" ? "You" : "Inventashif") +
            "\n\n" +
            m.text,
        )
        .join("\n\n"),
    ],
    { type: "text/markdown" },
  );
  const anchor = document.createElement("a");
  anchor.download = "Inventashif-chat-excerpt.md";
  anchor.href = URL.createObjectURL(blob);
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 30000);
};
const { privacy } = await chrome.storage.local.get("privacy");
if (["standard", "local", "private"].includes(privacy))
  $("privacy").value = privacy;
$("policy").textContent = policy();
controls();
openLink();
