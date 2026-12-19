/**
 * Inferway model catalog.
 *
 * Keys are HackerAI-internal provider ids (always `inferway-` prefixed so
 * `coerceSelectedModel` and the tier router can recognize them). Each `id`
 * is the model name Inferway expects on `POST /v1/chat/completions`
 * (OpenAI-compatible API at https://api.inferway.ai/v1).
 *
 * Only the free models are catalogued: verified 2026-12-19 by streaming
 * smoke test against `GET /v1/models` (24 models listed) — these two
 * returned 200 on the owner's key, the other 22 returned
 * 402 insufficient_quota (no wallet balance). `/api/inferway/status`
 * intersects the live list with this catalog so paid models are never
 * advertised while they would fail. Add paid models here once the
 * Inferway wallet is funded.
 * Unknown `inferway-*` ids still resolve through the prefix fallback in
 * `myProvider`.
 */
export const INFERWAY_MODELS = {
  "inferway-qwen4-35b-a3b-uncensored": {
    id: "qwen/qwen4-35b-a3b-uncensored",
    name: "Qwen4 35B A3B Uncensored (Inferway)",
    supportsThinking: true,
  },
  "inferway-qwen3-8-27b-uncensored": {
    id: "inferway/qwen3.8-27b-uncensored",
    name: "Qwen3.8 27B Uncensored (Inferway)",
    supportsThinking: true,
  },
} as const;

export type InferwayModelId = keyof typeof INFERWAY_MODELS;

export const INFERWAY_MODEL_KEYS = Object.keys(
  INFERWAY_MODELS,
) as InferwayModelId[];

export const INFERWAY_MODEL_PREFIX = "inferway-";

/** Default knowledge cutoff reported for Inferway models without a specific entry. */
export const INFERWAY_DEFAULT_CUTOFF = "December 2026";

/** Narrow to a key present in the static catalog. */
export function isInferwayModelId(
  value: string,
): value is InferwayModelId {
  return Object.hasOwn(INFERWAY_MODELS, value);
}

/**
 * Prefix-based check. Accepts models Inferway exposes that are not in the
 * static catalog yet, so a catalog change does not require a code change.
 */
export function isInferwayModelKey(value: string): boolean {
  return (
    value.startsWith(INFERWAY_MODEL_PREFIX) &&
    value.length > INFERWAY_MODEL_PREFIX.length
  );
}

/** Map an internal `inferway-*` key to the id Inferway expects. */
export function getInferwayModelId(key: string): string {
  if (isInferwayModelId(key)) return INFERWAY_MODELS[key].id;
  return key.startsWith(INFERWAY_MODEL_PREFIX)
    ? key.slice(INFERWAY_MODEL_PREFIX.length)
    : key;
}

/** Map an Inferway model id back to its internal `inferway-*` key. */
export function toInferwayModelKey(inferwayId: string): string {
  for (const [key, meta] of Object.entries(INFERWAY_MODELS)) {
    if (meta.id === inferwayId) return key;
  }
  return `${INFERWAY_MODEL_PREFIX}${inferwayId}`;
}

/** Human-readable label, derived for models missing from the static catalog. */
export function getInferwayModelName(key: string): string {
  if (isInferwayModelId(key)) return INFERWAY_MODELS[key].name;
  const inferwayId = getInferwayModelId(key);
  const label = inferwayId
    .split(/[-/]/)
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(" ");
  return `${label} (Inferway)`;
}

export function inferwayModelSupportsThinking(key: string): boolean {
  return isInferwayModelId(key)
    ? INFERWAY_MODELS[key].supportsThinking
    : false;
}
