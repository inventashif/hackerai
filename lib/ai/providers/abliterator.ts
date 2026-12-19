/**
 * Abliterator provider, calling https://abliterator.ai/v1 directly in code.
 *
 * Abliterator serves abliterated (refusal-removed) models over an
 * OpenAI-compatible Chat Completions API, so the AI SDK owns streaming,
 * tool-call assembly, and usage accounting against the upstream.
 *
 * The key comes from `ABLITERATOR_API_KEY` (the env name the Abliterator
 * docs use). Never log the key value. Note Abliterator reserves credit for
 * the prompt plus `max_tokens` of output before a request runs, so callers
 * must always send a bounded `max_tokens` (the app's MAX_OUTPUT_TOKENS).
 *
 * Server-only: never import from client components.
 */
import { createOpenAI } from "@ai-sdk/openai";
import { getAbliteratorModelId } from "./abliterator-models";

export const DEFAULT_ABLITERATOR_BASE_URL = "https://abliterator.ai/v1";

/** Base URL of Abliterator's OpenAI-compatible API, without a trailing slash. */
export function getAbliteratorBaseURL(): string {
  const configured = process.env.ABLITERATOR_BASE_URL?.trim();
  return (configured || DEFAULT_ABLITERATOR_BASE_URL).replace(/\/+$/, "");
}

/**
 * API key from the environment. Parsed per call so a late-arriving env
 * still works. The value is a secret: never log, serialize, or expose it.
 */
export function getAbliteratorApiKey(): string {
  return process.env.ABLITERATOR_API_KEY?.trim() ?? "";
}

/** Synchronous config check. Only tells us a key is present, not that Abliterator is reachable. */
export function isAbliteratorEnabled(): boolean {
  return getAbliteratorApiKey().length > 0;
}

/**
 * Fetch wrapper that fails fast with a clear error when no key is
 * configured, instead of sending a placeholder credential upstream.
 */
export const abliteratorFetch: typeof fetch = async (url, init) => {
  if (!isAbliteratorEnabled()) {
    throw new Error(
      "No Abliterator API key configured. Set ABLITERATOR_API_KEY to use Abliterator models.",
    );
  }
  return globalThis.fetch(url, init);
};

let cachedClient: ReturnType<typeof createOpenAI> | null = null;
let cachedBaseURL: string | null = null;
let cachedApiKey: string | null = null;

function getClient(): ReturnType<typeof createOpenAI> {
  const baseURL = getAbliteratorBaseURL();
  const apiKey = getAbliteratorApiKey();
  if (
    !cachedClient ||
    cachedBaseURL !== baseURL ||
    cachedApiKey !== apiKey
  ) {
    cachedClient = createOpenAI({
      name: "abliterator",
      // Placeholder only when unconfigured: `abliteratorFetch` throws
      // before any request is sent, so this value never reaches upstream.
      // A placeholder keeps model construction lazy-safe when no key is
      // configured; requests then fail at call time with a clear error.
      apiKey: apiKey || "abliterator-not-configured",
      baseURL,
      fetch: abliteratorFetch,
    });
    cachedBaseURL = baseURL;
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

/** Probe Abliterator. Used by `/api/abliterator/status` to decide visibility. */
export async function isAbliteratorAvailable(
  signal?: AbortSignal,
): Promise<boolean> {
  if (!isAbliteratorEnabled()) return false;
  try {
    const res = await abliteratorFetch(`${getAbliteratorBaseURL()}/models`, {
      headers: { Authorization: `Bearer ${getAbliteratorApiKey()}` },
      cache: "no-store",
      signal,
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function createAbliteratorProvider() {
  return (modelKey: string) => {
    const client = getClient();
    return client.chat(
      getAbliteratorModelId(modelKey) as Parameters<typeof client.chat>[0],
    );
  };
}
