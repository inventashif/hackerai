/**
 * Abliterator model catalog.
 *
 * Keys are HackerAI-internal provider ids (always `abliterator-` prefixed so
 * `coerceSelectedModel` and the tier router can recognize them). Each `id`
 * is the model name Abliterator expects on `POST /v1/chat/completions`
 * (OpenAI-compatible API at https://abliterator.ai/v1).
 *
 * Abliterator is the source of truth: `/api/abliterator/status` fetches the
 * live list and this catalog is the offline fallback plus the place display
 * metadata lives. Keep `id` values matching `GET /v1/models` on Abliterator.
 * Synced 2026-12-19 against https://abliterator.ai/docs/quickstart (two
 * models, both text+image, 1,048,576-token context, reasoning by default).
 * Unknown `abliterator-*` ids still resolve through the prefix fallback in
 * `myProvider`.
 */
export const ABLITERATOR_MODELS = {
  "abliterator-deepseek-v4-1-flash-abliterated": {
    id: "deepseek-v4.1-flash-abliterated",
    name: "DeepSeek V4.1 Flash Abliterated (Abliterator)",
    supportsThinking: true,
  },
  "abliterator-kimi-k3-1-pro-abliterated": {
    id: "kimi-k3.1-pro-abliterated",
    name: "Kimi K3.1 Pro Abliterated (Abliterator)",
    supportsThinking: true,
  },
} as const;

export type AbliteratorModelId = keyof typeof ABLITERATOR_MODELS;

export const ABLITERATOR_MODEL_KEYS = Object.keys(
  ABLITERATOR_MODELS,
) as AbliteratorModelId[];

export const ABLITERATOR_MODEL_PREFIX = "abliterator-";

/** Default knowledge cutoff reported for Abliterator models without a specific entry. */
export const ABLITERATOR_DEFAULT_CUTOFF = "December 2026";

/** Narrow to a key present in the static catalog. */
export function isAbliteratorModelId(
  value: string,
): value is AbliteratorModelId {
  return Object.hasOwn(ABLITERATOR_MODELS, value);
}

/**
 * Prefix-based check. Accepts models Abliterator exposes that are not in the
 * static catalog yet, so a catalog change does not require a code change.
 */
export function isAbliteratorModelKey(value: string): boolean {
  return (
    value.startsWith(ABLITERATOR_MODEL_PREFIX) &&
    value.length > ABLITERATOR_MODEL_PREFIX.length
  );
}

/** Map an internal `abliterator-*` key to the id Abliterator expects. */
export function getAbliteratorModelId(key: string): string {
  if (isAbliteratorModelId(key)) return ABLITERATOR_MODELS[key].id;
  return key.startsWith(ABLITERATOR_MODEL_PREFIX)
    ? key.slice(ABLITERATOR_MODEL_PREFIX.length)
    : key;
}

/** Map an Abliterator model id back to its internal `abliterator-*` key. */
export function toAbliteratorModelKey(abliteratorId: string): string {
  for (const [key, meta] of Object.entries(ABLITERATOR_MODELS)) {
    if (meta.id === abliteratorId) return key;
  }
  return `${ABLITERATOR_MODEL_PREFIX}${abliteratorId}`;
}

/** Human-readable label, derived for models missing from the static catalog. */
export function getAbliteratorModelName(key: string): string {
  if (isAbliteratorModelId(key)) return ABLITERATOR_MODELS[key].name;
  const abliteratorId = getAbliteratorModelId(key);
  const label = abliteratorId
    .split("-")
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(" ");
  return `${label} (Abliterator)`;
}

export function abliteratorModelSupportsThinking(key: string): boolean {
  return isAbliteratorModelId(key)
    ? ABLITERATOR_MODELS[key].supportsThinking
    : false;
}
