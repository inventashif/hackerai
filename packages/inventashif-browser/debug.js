// Chrome DevTools Protocol engine for the paired chat.
//
// Runs in the extension service worker, which owns every chrome.debugger
// session. The side panel sends requests through the worker port; the worker
// checks permissions.js before calling in here. Attaching requires the
// optional "debugger" permission and host access, granted once from the panel.
//
// Captured events are kept in bounded in-memory buffers. Nothing is uploaded:
// the panel displays them locally and the user decides what to send to chat.
import { LIMIT } from "./local.js";

const CAPS = { console: 1000, errors: 300, network: 500, scripts: 2000 };
const MAX_FIELD = 2000;

const sessions = new Map();

function text(value, max = MAX_FIELD) {
  const string = typeof value === "string" ? value : JSON.stringify(value);
  return (string ?? "").slice(0, max);
}

function describe(remote) {
  if (!remote) return "";
  if (remote.unserializableValue) return remote.unserializableValue;
  if (remote.value !== undefined)
    return typeof remote.value === "string" ? remote.value : text(remote.value);
  return remote.description || remote.type || "";
}

function level(type) {
  if (type === "warning") return "warning";
  if (type === "error" || type === "assert") return "error";
  if (type === "debug") return "debug";
  return "info";
}

function push(list, item, cap) {
  list.push(item);
  if (list.length > cap) list.splice(0, list.length - cap);
}

function session(tabId) {
  return sessions.get(tabId);
}

function required(tabId) {
  const s = session(tabId);
  if (!s?.attached)
    throw Error("Debugging is not attached. Select Enable debugging first.");
  return s;
}

async function send(tabId, method, params = {}) {
  return chrome.debugger.sendCommand({ tabId }, method, params);
}

async function evaluate(tabId, expression) {
  const result = await send(tabId, "Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails)
    throw Error(
      text(
        result.exceptionDetails.exception?.description ||
          result.exceptionDetails.text,
      ),
    );
  return result.result?.value;
}

export async function attach(tabId) {
  if (sessions.has(tabId) && session(tabId).attached) return status(tabId);
  for (const id of [...sessions.keys()]) await detach(id).catch(() => {});
  try {
    await chrome.debugger.attach({ tabId }, "1.3");
  } catch (error) {
    const message = String(error?.message || error);
    if (/another debugger/i.test(message))
      throw Error(
        "DevTools or another debugger is attached to this tab. Close it and retry.",
      );
    throw Error("Could not attach debugging: " + message);
  }
  const s = {
    tabId,
    attached: true,
    at: Date.now(),
    console: [],
    errors: [],
    network: [],
    requests: new Map(),
    scripts: [],
    scriptIds: new Map(),
    frames: new Map(),
    mainFrame: null,
    navigations: 0,
  };
  sessions.set(tabId, s);
  for (const domain of ["Runtime", "Log", "Page", "Network", "Debugger"])
    await send(tabId, domain + ".enable").catch(() => {});
  return status(tabId);
}

export async function detach(tabId) {
  const s = session(tabId);
  if (s) {
    await chrome.debugger.detach({ tabId }).catch(() => {});
    sessions.delete(tabId);
  }
  return status(tabId);
}

export function detachAll() {
  for (const id of [...sessions.keys()]) void detach(id);
}

export function status(tabId) {
  const s = tabId ? session(tabId) : null;
  return {
    attached: !!s?.attached,
    tabId: s?.tabId ?? null,
    since: s?.at ?? null,
    counts: s
      ? {
          console: s.console.length,
          errors: s.errors.length,
          network: s.network.length,
          scripts: s.scriptIds.size,
        }
      : { console: 0, errors: 0, network: 0, scripts: 0 },
  };
}

// --- event capture -------------------------------------------------------

export function handleEvent(source, method, params) {
  const s = session(source.tabId);
  if (!s) return;
  const at = Date.now();
  if (method === "Runtime.consoleAPICalled") {
    push(
      s.console,
      {
        at,
        level: level(params.type),
        text: text(params.args.map(describe).join(" "), 4000),
        url: params.stackTrace?.callFrames?.[0]?.url,
        line: params.stackTrace?.callFrames?.[0]?.lineNumber,
      },
      CAPS.console,
    );
  } else if (method === "Runtime.exceptionThrown") {
    const details = params.exceptionDetails || {};
    push(
      s.errors,
      {
        at,
        text: text(
          details.exception?.description || details.text || "Exception",
          4000,
        ),
        url: details.url,
        line: details.lineNumber,
      },
      CAPS.errors,
    );
  } else if (method === "Log.entryAdded") {
    const entry = params.entry || {};
    push(
      entry.level === "error" ? s.errors : s.console,
      {
        at,
        level: entry.level === "error" ? "error" : level(entry.level),
        text: text(entry.text, 4000),
        url: entry.url,
        line: entry.lineNumber,
      },
      entry.level === "error" ? CAPS.errors : CAPS.console,
    );
  } else if (method === "Network.requestWillBeSent") {
    const request = {
      id: params.requestId,
      at,
      url: text(params.request?.url),
      method: params.request?.method,
      type: params.type,
      headers: params.request?.headers,
      post: params.request?.postData
        ? text(params.request.postData, 4000)
        : undefined,
      status: 0,
      mime: "",
      ms: 0,
      error: "",
    };
    s.requests.set(params.requestId, request);
    push(s.network, request, CAPS.network);
    if (s.requests.size > CAPS.network * 2) {
      const oldest = s.requests.keys().next().value;
      s.requests.delete(oldest);
    }
    if (params.type === "Document") {
      s.navigations++;
    }
  } else if (method === "Network.responseReceived") {
    const request = s.requests.get(params.requestId);
    if (request) {
      request.status = params.response?.status ?? 0;
      request.mime = params.response?.mimeType ?? "";
      request.ms = Math.max(0, at - request.at);
      request.remote = params.response?.remoteIPAddress;
    }
  } else if (method === "Network.loadingFailed") {
    const request = s.requests.get(params.requestId);
    if (request) request.error = text(params.errorText, 500);
  } else if (method === "Debugger.scriptParsed") {
    if (!params.url) return;
    s.scriptIds.set(params.scriptId, params.url);
    if (s.scriptIds.size > CAPS.scripts)
      s.scriptIds.delete(s.scriptIds.keys().next().value);
    if (!s.scripts.includes(params.url))
      push(s.scripts, params.url, CAPS.scripts);
  } else if (method === "Page.frameNavigated") {
    const frame = params.frame;
    if (frame?.parentId) return;
    s.mainFrame = frame?.id ?? s.mainFrame;
    push(
      s.network,
      {
        at,
        url: text(frame?.url),
        type: "Navigation",
        method: "NAV",
        status: 0,
      },
      CAPS.network,
    );
  }
}

export function handleDetach(source, reason) {
  const s = session(source.tabId);
  if (!s) return;
  sessions.delete(source.tabId);
  return {
    tabId: source.tabId,
    reason:
      reason === "canceled_by_user"
        ? "Debugging was stopped from Chrome's infobar."
        : "Debugging detached: " + reason,
  };
}

// --- read operations -----------------------------------------------------

export function consoleMessages(tabId, { level: minimum = "info" } = {}) {
  const s = required(tabId);
  const order = ["debug", "info", "warning", "error"];
  const floor = order.indexOf(minimum);
  const keep = (e) => order.indexOf(e.level) >= Math.max(0, floor);
  return {
    console: s.console.filter(keep).slice(-50),
    errors: s.errors.slice(-20),
    counts: { console: s.console.length, errors: s.errors.length },
  };
}

export function networkActivity(tabId, { filter = "", limit = 50 } = {}) {
  const s = required(tabId);
  const needle = filter.toLowerCase();
  return {
    entries: s.network
      .filter((e) => !needle || (e.url || "").toLowerCase().includes(needle))
      .slice(-Math.min(200, Math.max(1, limit)))
      .map(({ headers, post, ...entry }) => entry),
    total: s.network.length,
  };
}

export async function networkDetail(tabId, { requestId }) {
  const s = required(tabId);
  const entry = s.requests.get(String(requestId));
  if (!entry) throw Error("That request is no longer buffered.");
  let body = null;
  try {
    const result = await send(tabId, "Network.getResponseBody", {
      requestId: entry.id,
    });
    body = {
      text: text(result.body, LIMIT),
      base64: !!result.base64Encoded,
    };
  } catch {
    body = { note: "No response body is available for this request." };
  }
  return {
    ...entry,
    requestHeaders: entry.headers,
    requestBody: entry.post,
    responseBody: body,
  };
}

export async function domHtml(tabId) {
  required(tabId);
  const html = await evaluate(tabId, "document.documentElement.outerHTML");
  const value = String(html ?? "");
  return {
    html: value.slice(0, LIMIT),
    length: value.length,
    truncated: value.length > LIMIT,
  };
}

export async function pageSource(tabId) {
  const s = required(tabId);
  if (!s.mainFrame) {
    const tree = await send(tabId, "Page.getFrameTree");
    s.mainFrame = tree.frameTree?.frame?.id;
  }
  const url = await evaluate(tabId, "location.href");
  const resource = await send(tabId, "Page.getResourceContent", {
    frameId: s.mainFrame,
    url,
  });
  const value = String(resource?.content ?? "");
  return {
    source: value.slice(0, LIMIT),
    length: value.length,
    truncated: value.length > LIMIT,
  };
}

export function scriptList(tabId, { filter = "" } = {}) {
  const s = required(tabId);
  const needle = filter.toLowerCase();
  return {
    scripts: s.scripts
      .filter((url) => !needle || url.toLowerCase().includes(needle))
      .slice(0, 200),
    total: s.scripts.length,
  };
}

export async function scriptSource(tabId, { scriptId }) {
  const s = required(tabId);
  if (!s.scriptIds.has(String(scriptId)))
    throw Error("Unknown script. Refresh the script list.");
  const result = await send(tabId, "Debugger.getScriptSource", {
    scriptId: String(scriptId),
  });
  const value = String(result.scriptSource ?? "");
  return {
    source: value.slice(0, LIMIT),
    length: value.length,
    truncated: value.length > LIMIT,
  };
}

export function findScript(tabId, { url }) {
  const s = required(tabId);
  for (const [id, value] of s.scriptIds) if (value === url) return id;
  return null;
}

export async function storageDump(tabId) {
  required(tabId);
  const value = await evaluate(
    tabId,
    `(() => { const dump = (s) => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, String(v)]));
      return { local: dump(localStorage), session: dump(sessionStorage), url: location.href }; })()`,
  );
  const serialized = JSON.stringify(value, null, 2);
  return {
    storage: serialized.slice(0, LIMIT),
    length: serialized.length,
    truncated: serialized.length > LIMIT,
  };
}

function decodeJwt(value) {
  const match = /^([\w-]+)\.([\w-]+)\.([\w-]*)$/.exec(String(value || ""));
  if (!match) return null;
  try {
    const base64 = match[2].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    // atob works in extension service workers; Buffer is Node-only.
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

export async function cookieDump(tabId) {
  required(tabId);
  const url = await evaluate(tabId, "location.href");
  const { cookies } = await send(tabId, "Network.getCookies", { urls: [url] });
  return {
    url,
    cookies: (cookies || []).map((cookie) => ({
      name: cookie.name,
      domain: cookie.domain,
      path: cookie.path,
      secure: cookie.secure,
      httpOnly: cookie.httpOnly,
      sameSite: cookie.sameSite,
      expires: cookie.expires,
      value: text(cookie.value, 4000),
      jwt: decodeJwt(cookie.value),
    })),
  };
}

export async function screenshot(tabId, { fullPage = false } = {}) {
  required(tabId);
  const params = { format: "png" };
  if (fullPage) {
    const metrics = await send(tabId, "Page.getLayoutMetrics");
    const size = metrics.cssContentSize || metrics.contentSize;
    if (size?.width && size?.height)
      params.clip = {
        x: 0,
        y: 0,
        width: Math.min(size.width, 4000),
        height: Math.min(size.height, 8000),
        scale: 1,
      };
    params.captureBeyondViewport = true;
  }
  const { data } = await send(tabId, "Page.captureScreenshot", params);
  if (!data) throw Error("Chrome returned no image.");
  if (data.length > 8 * 1024 * 1024)
    throw Error("Screenshot too large. Try the visible area only.");
  return {
    dataUrl: "data:image/png;base64," + data,
    bytes: Math.round((data.length * 3) / 4),
    fullPage: !!fullPage,
  };
}

// --- page actions --------------------------------------------------------

const LOCATE = `(target) => {
  let el = null;
  try { el = document.querySelector(target); } catch {}
  if (!el) {
    const wanted = String(target).trim().toLowerCase();
    const nodes = document.querySelectorAll("a,button,input,textarea,select,label,summary,[role=button],[role=link],[contenteditable=true]");
    el = [...nodes].find((node) => ((node.innerText || node.value || node.getAttribute("aria-label") || node.name || "") + "").trim().toLowerCase().includes(wanted)) || null;
  }
  if (!el) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    let node;
    while ((node = walker.nextNode()) && !el) {
      if (node.children.length) continue;
      if ((node.textContent || "").trim().toLowerCase().includes(String(target).trim().toLowerCase())) el = node;
    }
  }
  if (!el) return { error: "No matching element on this page." };
  el.scrollIntoView({ block: "center", inline: "center" });
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return { error: "The element is not visible." };
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, tag: el.tagName, label: (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 80) };
}`;

async function locate(tabId, target) {
  const result = await evaluate(
    tabId,
    `(${LOCATE})(${JSON.stringify(target)})`,
  );
  if (!result || result.error) throw Error(result?.error || "Not found.");
  return result;
}

export async function click(tabId, { target }) {
  required(tabId);
  const hit = await locate(tabId, String(target));
  const base = { x: hit.x, y: hit.y, button: "left", clickCount: 1 };
  await send(tabId, "Input.dispatchMouseEvent", {
    type: "mousePressed",
    buttons: 1,
    ...base,
  });
  await send(tabId, "Input.dispatchMouseEvent", {
    type: "mouseReleased",
    buttons: 0,
    ...base,
  });
  return {
    clicked: hit.label || hit.tag,
    x: Math.round(hit.x),
    y: Math.round(hit.y),
  };
}

export async function typeText(tabId, { text: value, target }) {
  required(tabId);
  if (target) await click(tabId, { target });
  await send(tabId, "Input.insertText", { text: String(value) });
  return { typed: String(value).length, target: target || "focused element" };
}

export async function scroll(tabId, { direction = "down" }) {
  required(tabId);
  const view = await evaluate(
    tabId,
    "({ x: innerWidth / 2, y: innerHeight / 2 })",
  );
  const delta =
    direction === "top"
      ? -1e6
      : direction === "bottom"
        ? 1e6
        : direction === "up"
          ? -600
          : 600;
  await send(tabId, "Input.dispatchMouseEvent", {
    type: "mouseWheel",
    x: view.x,
    y: view.y,
    deltaX: 0,
    deltaY: delta,
  });
  return { scrolled: direction };
}

export async function navigate(tabId, { url }) {
  required(tabId);
  const target = new URL(String(url));
  if (target.protocol !== "https:") throw Error("Only HTTPS addresses.");
  await send(tabId, "Page.navigate", { url: target.href });
  return { navigating: target.href };
}
