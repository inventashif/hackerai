// Permission model for browser actions.
//
// Modes (stored under "mode" in chrome.storage.local):
//   ask   - every action is confirmed.
//   auto  - low-risk reads run directly; everything else is confirmed unless
//           the user has remembered "Always allow" for this chat + operation.
//   task  - Full access: the user confirms once for this chat (with the
//           separate-profile acknowledgement) and is not asked again while
//           the grant lasts. Revoke or a chat change ends it.
//   local - no chat actions at all.
//
// "Always allow" choices are kept per chat and operation under
// "alwaysAllow", so approving once means never being asked again for that
// operation in that chat, in every mode except ask. Ask mode deliberately
// never remembers a choice.
import { ALWAYS_ALLOW_LIMIT, GRANT_DAYS } from "./commands.js";

const KEY = "permissions";
const saved = { mode: "ask", alwaysAllow: {}, grant: null };
let ready = false;
const waiting = [];
const listeners = new Set();

function clean(alwaysAllow = {}) {
  const entries = Object.entries(alwaysAllow)
    .filter(([, value]) => typeof value?.at === "number")
    .sort((a, b) => b[1].at - a[1].at)
    .slice(0, ALWAYS_ALLOW_LIMIT);
  return Object.fromEntries(entries);
}

function state() {
  // Full access ends by expiry, never by a silent chat switch.
  if (saved.grant && saved.grant.until <= Date.now()) saved.grant = null;
  return {
    mode: saved.mode,
    grant: saved.grant && { ...saved.grant },
    alwaysAllow: { ...saved.alwaysAllow },
    alwaysAllowCount: Object.keys(saved.alwaysAllow).length,
  };
}

async function persist() {
  saved.alwaysAllow = clean(saved.alwaysAllow);
  await chrome.storage.local.set({
    [KEY]: {
      mode: saved.mode,
      alwaysAllow: saved.alwaysAllow,
      grant: saved.grant,
    },
  });
}

function emit() {
  const current = state();
  for (const listener of listeners) {
    try {
      listener(current);
    } catch {
      /* A broken listener must not break the permission change. */
    }
  }
}

export function onPermissionChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function loadPermissions() {
  if (ready) return state();
  await new Promise((resolve) => {
    waiting.push(resolve);
    if (waiting.length === 1)
      chrome.storage.local
        .get(KEY)
        .then(({ [KEY]: value }) => {
          if (value && typeof value === "object") {
            if (["ask", "auto", "task", "local"].includes(value.mode))
              saved.mode = value.mode;
            saved.alwaysAllow = clean(value.alwaysAllow);
            if (
              value.grant &&
              typeof value.grant.chatId === "string" &&
              typeof value.grant.until === "number" &&
              value.grant.until > Date.now()
            )
              saved.grant = value.grant;
          }
          ready = true;
          for (const done of waiting.splice(0)) done();
        })
        .catch(() => {
          ready = true;
          for (const done of waiting.splice(0)) done();
        });
  });
  return state();
}

// A chat change ends Full access. Always-allow entries stay keyed by chat,
// so they never apply to a different chat.
export function setChat(chatId) {
  if (saved.grant && saved.grant.chatId !== chatId) {
    saved.grant = null;
    if (saved.mode === "task") saved.mode = "ask";
    emit();
    void persist();
  }
}

export function canGrant(profileAcknowledged) {
  return profileAcknowledged === true;
}

export function grantFullAccess(chatId, profileAcknowledged) {
  if (!chatId || !canGrant(profileAcknowledged))
    throw Error("Confirm the separate test profile first.");
  saved.grant = {
    chatId,
    until: Date.now() + GRANT_DAYS * 86400_000,
    at: Date.now(),
  };
  saved.mode = "task";
  void persist();
  emit();
  return state();
}

export function revokeFullAccess() {
  saved.grant = null;
  if (saved.mode === "task") saved.mode = "ask";
  void persist();
  emit();
  return state();
}

export function setMode(mode) {
  if (!["ask", "auto", "local"].includes(mode))
    throw Error("Use grantFullAccess for Full access.");
  saved.mode = mode;
  void persist();
  emit();
  return state();
}

export function isFullAccess(chatId) {
  return (
    !!saved.grant &&
    saved.grant.chatId === chatId &&
    saved.grant.until > Date.now()
  );
}

// Current values for display. loadPermissions must have resolved once.
export function snapshot() {
  return state();
}

/**
 * Decide whether an action may run without asking.
 * @param {{chatId?: string, operation: string, risk?: "read"|"act"|"sensitive"}} request
 * @returns {"allow"|"ask"|"deny"}
 */
export function decide({ chatId, operation, risk = "act" }) {
  if (saved.mode === "local") return "deny";
  if (chatId && isFullAccess(chatId)) return "allow";
  if (!chatId) return risk === "read" ? "allow" : "ask";
  if (saved.alwaysAllow[chatId + ":" + operation]) return "allow";
  if (saved.mode === "auto" && risk === "read") return "allow";
  return "ask";
}

export function allowAlways(chatId, operation) {
  if (!chatId || !operation) throw Error("Missing chat or operation.");
  saved.alwaysAllow[chatId + ":" + operation] = { at: Date.now() };
  void persist();
  emit();
  return state();
}

export function clearAlwaysAllow() {
  saved.alwaysAllow = {};
  void persist();
  emit();
  return state();
}

// Called when the chat link closes.
export function clearChatPermissions() {
  saved.grant = null;
  if (saved.mode === "task") saved.mode = "ask";
  void persist();
  emit();
}
