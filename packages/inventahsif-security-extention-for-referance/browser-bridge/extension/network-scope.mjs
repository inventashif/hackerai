import psl from "./vendor/psl.mjs";

export function validScope(scope) {
  const host = scope.replace(/^\*\./, "");
  if (!/^[a-z0-9.-]+$/.test(host) || host.endsWith(".")) return false;
  const parsed = psl.parse(host);
  return Boolean(parsed.listed && parsed.domain && !parsed.error);
}

export function matches(scope, host) {
  if (!scope.startsWith("*.")) return scope === host;
  return host === scope.slice(2) || host.endsWith(scope.slice(1));
}

export function httpsUrl(raw) {
  try {
    const url = new URL(raw);
    if (url.protocol === "https:" && !url.username && !url.password) return url;
  } catch {}
  return null;
}

// Only retain explicitly selected HAR fields. Never retain the HAR entry.
function headerSummary(headers = []) {
  const summary = [];
  for (const { name, value } of headers) {
    const key = name.toLowerCase();
    if (key === "content-type") {
      const mime = value.split(";")[0].trim();
      if (/^[\w.+-]+\/[\w.+-]+$/.test(mime))
        summary.push(`type=${mime.slice(0, 80)}`);
    } else if (key === "content-length" && /^\d{1,16}$/.test(value)) {
      summary.push(`bytes=${value}`);
    }
  }
  return summary.join(", ") || "—";
}

export function summarize(entry, host, scopes) {
  const url = httpsUrl(entry.request.url);
  if (
    !url ||
    !scopes.some(
      (scope) => matches(scope, host) && matches(scope, url.hostname),
    )
  )
    return null;
  const { request, response } = entry;
  const flags = (response.cookies || []).slice(0, 20).map((cookie) => {
    const site = String(cookie.sameSite || "").toLowerCase();
    return (
      [
        cookie.secure && "Secure",
        cookie.httpOnly && "HttpOnly",
        ["lax", "strict", "none"].includes(site) && `SameSite=${site}`,
      ]
        .filter(Boolean)
        .join(", ") || "No flags reported"
    );
  });
  const timing = [];
  for (const phase of [
    "blocked",
    "dns",
    "connect",
    "ssl",
    "send",
    "wait",
    "receive",
  ]) {
    const ms = entry.timings?.[phase];
    if (Number.isFinite(ms) && ms >= 0)
      timing.push(`${phase}: ${Math.round(ms)} ms`);
  }
  const size = (bytes) =>
    Number.isSafeInteger(bytes) && bytes >= 0 ? ` · body: ${bytes} bytes` : "";
  return [
    `${request.method} ${url.origin}${url.pathname.slice(0, 512)} · ${response.status} · ${Number.isFinite(entry.time) && entry.time >= 0 ? `${Math.round(entry.time)} ms` : "duration unavailable"}`,
    `Request: ${headerSummary(request.headers)}${size(request.bodySize)}`,
    `Response: ${headerSummary(response.headers)}${size(response.bodySize)}`,
    flags.length && `Cookie flags: ${flags.join("; ")}`,
    timing.length && `Timing: ${timing.join(", ")}`,
  ]
    .filter(Boolean)
    .join("\n");
}
