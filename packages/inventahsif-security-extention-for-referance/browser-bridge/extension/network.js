import { validScope, matches, httpsUrl, summarize } from "./network-scope.mjs";

const $ = (id) => document.getElementById(id);
const prefix = "inspectTarget:";
const enabledKey = "inspectApprovedTargets";
let host = "";
let scopes = [];
let enabled = false;
let visible = true;
let listening = true;
let revision = 0;
let started = Infinity;
let recipient;

function discard() {
  recipient = undefined;
  $("evidence").value = "";
  $("handoff").hidden = true;
}

function record(entry) {
  if (!(Date.parse(entry.startedDateTime) >= started)) return;
  const text = summarize(entry, host, scopes);
  if (!text) return;
  const item = document.createElement("li");
  const lines = text.split("\n");
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = lines.shift();
  const description = document.createElement("pre");
  description.textContent = lines.join("\n");
  details.append(summary, description);
  const source = httpsUrl(entry.request.url);
  const mime = entry.response.content?.mimeType?.split(";")[0].trim();
  if (
    entry.request.method === "GET" &&
    !source.search &&
    !source.hash &&
    ["application/javascript", "text/javascript"].includes(mime)
  ) {
    const button = document.createElement("button");
    button.textContent = "Open script in Sources";
    const sourceUrl = source.href;
    button.onclick = () => {
      if (item.isConnected && started !== Infinity)
        chrome.devtools.panels.openResource(sourceUrl, 0);
    };
    details.append(button);
  }
  const select = document.createElement("input");
  select.type = "checkbox";
  select.setAttribute("aria-label", `Include ${summary.textContent}`);
  select.value = text;
  item.append(select, details);
  $("traffic").prepend(item);
  if ($("traffic").children.length > 100) $("traffic").lastChild.remove();
}

function reset() {
  ++revision;
  discard();
  $("delivery").textContent = "";
  chrome.devtools.network.onRequestFinished.removeListener(record);
  $("traffic").replaceChildren();
  started = Infinity;
}

function refresh() {
  reset();
  const active =
    visible &&
    listening &&
    enabled &&
    scopes.some((scope) => matches(scope, host));
  $("enabled").checked = enabled;
  $("state").textContent = active
    ? `Inspecting ${host}`
    : !listening
      ? "Capture paused by the extension."
      : `Idle · ${host || "no HTTPS page"}`;
  if (active) {
    started = Date.now();
    chrome.devtools.network.onRequestFinished.addListener(record);
  }
  $("targets").replaceChildren();
  for (const scope of scopes) {
    const li = document.createElement("li");
    const revoke = document.createElement("button");
    revoke.textContent = `Revoke ${scope}`;
    revoke.onclick = () => chrome.storage.local.remove(prefix + scope);
    li.append(revoke);
    $("targets").append(li);
  }
}

async function load() {
  reset();
  const version = revision;
  const keys =
    (await chrome.storage.local.getKeys?.()) ??
    Object.keys(await chrome.storage.local.get(null));
  const targetKeys = keys.filter((key) => key.startsWith(prefix));
  const state = await chrome.storage.local.get([
    ...targetKeys,
    enabledKey,
    "listening",
  ]);
  if (version !== revision) return;
  enabled = state[enabledKey] === true;
  listening = state.listening !== false;
  scopes = targetKeys
    .filter((key) => state[key] === true)
    .map((key) => key.slice(prefix.length))
    .filter(validScope);
  refresh();
}

function navigate(url) {
  host = httpsUrl(url)?.hostname || "";
  $("scope").value = host;
  void load();
}
let navigated = false;
chrome.devtools.network.onNavigated.addListener((url) => {
  navigated = true;
  navigate(url);
});
chrome.devtools.inspectedWindow.eval("location.origin", (origin, error) => {
  if (!navigated) navigate(error ? "" : origin);
});
chrome.storage.onChanged.addListener((changes, area) => {
  if (
    area === "local" &&
    Object.keys(changes).some(
      (key) =>
        key === enabledKey || key === "listening" || key.startsWith(prefix),
    )
  )
    void load();
});
window.addEventListener("inspector-hidden", () => {
  visible = false;
  reset();
});
window.addEventListener("inspector-shown", () => {
  visible = true;
  void load();
});
$("approve").onclick = async () => {
  const scope = $("scope").value.trim().toLowerCase();
  if (!validScope(scope) || !matches(scope, host)) {
    $("state").textContent =
      "Enter the inspected host or a matching wildcard below a public suffix.";
    return;
  }
  await chrome.storage.local.set({ [prefix + scope]: true });
};
$("enabled").onchange = () => {
  reset();
  return chrome.storage.local.set({ [enabledKey]: $("enabled").checked });
};
$("pause").onclick = () => {
  reset();
  $("enabled").checked = false;
  return chrome.storage.local.set({ [enabledKey]: false });
};

$("discard").onclick = discard;
$("prepare").onclick = async () => {
  const version = revision;
  discard();
  const rows = Array.from(
    $("traffic").querySelectorAll("input:checked"),
    (input) => input.value,
  );
  const text = rows.join("\n\n");
  if (!text || text.length > 16000) {
    $("delivery").textContent =
      "Select requests totalling 1–16,000 characters.";
    return;
  }
  $("prepare").disabled = true;
  try {
    const reply = await chrome.runtime.sendMessage({
      type: "evidence_request",
    });
    if (version !== revision) return;
    if (
      !reply?.command ||
      reply.command.kind ||
      reply.command.expiresAt <= Date.now()
    )
      throw new Error(
        reply?.error ||
          "Ask HackerAI to request shared page text from this browser, then preview again.",
      );
    recipient = reply.command;
    $("evidence").value = text;
    $("handoff").hidden = false;
    $("delivery").textContent = "Preview ready. Nothing has been sent.";
  } catch (error) {
    if (version === revision) $("delivery").textContent = error.message;
  } finally {
    $("prepare").disabled = false;
  }
};
$("submit").onclick = async () => {
  const result = $("evidence").value;
  const command = recipient;
  if (!command || !result.trim()) return;
  if (command.expiresAt <= Date.now()) {
    discard();
    $("delivery").textContent = "Request expired. Prepare a new preview.";
    return;
  }
  $("submit").disabled = true;
  try {
    const reply = await chrome.runtime.sendMessage({
      type: "evidence_share",
      commandId: command.id,
      result,
    });
    if (recipient !== command) return;
    discard();
    $("delivery").textContent = reply?.allowed
      ? "Reviewed batch shared."
      : "Sharing was not confirmed. Check the chat before retrying.";
  } catch {
    if (recipient === command) {
      discard();
      $("delivery").textContent =
        "Sharing was not confirmed. Check the chat before retrying.";
    }
  } finally {
    $("submit").disabled = false;
  }
};
