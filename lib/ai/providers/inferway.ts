/**
 * Inferway provider, calling https://api.inferway.ai/v1 directly in code.
 *
 * Inferway serves models over an OpenAI-compatible Chat Completions API,
 * so the AI SDK owns streaming, tool-call assembly, and usage accounting
 * against the upstream.
 *
 * The key comes from `INFERWAY_API_KEY` (the env name Inferway's docs
 * use). Never log the key value. Only the free catalog models are wired
 * up (see `inferway-models.ts`); paid models return
 * 402 insufficient_quota until the Inferway wallet is funded.
 *
 * Server-only: never import from client components.
 */
import { createOpenAI } from "@ai-sdk/openai";
import { getInferwayModelId } from "./inferway-models";

export const DEFAULT_INFERWAY_BASE_URL = "https://api.inferway.ai/v1";

/** Base URL of Inferway's OpenAI-compatible API, without a trailing slash. */
export function getInferwayBaseURL(): string {
  const configured = process.env.INFERWAY_BASE_URL?.trim();
  return (configured || DEFAULT_INFERWAY_BASE_URL).replace(/\/+$/, "");
}

/**
 * API key from the environment. Parsed per call so a late-arriving env
 * still works. The value is a secret: never log, serialize, or expose it.
 */
export function getInferwayApiKey(): string {
  return process.env.INFERWAY_API_KEY?.trim() ?? "";
}

/** Synchronous config check. Only tells us a key is present, not that Inferway is reachable. */
export function isInferwayEnabled(): boolean {
  return getInferwayApiKey().length > 0;
}

/**
 * Fetch wrapper that fails fast with a clear error when no key is
 * configured, instead of sending a placeholder credential upstream.
 */
export const inferwayFetch: typeof fetch = async (url, init) => {
  if (!isInferwayEnabled()) {
    throw new Error(
      "No Inferway API key configured. Set INFERWAY_API_KEY to use Inferway models.",
    );
  }
  return globalThis.fetch(url, init);
};

let cachedClient: ReturnType<typeof createOpenAI> | null = null;
let cachedBaseURL: string | null = null;
let cachedApiKey: string | null = null;

function getClient(): ReturnType<typeof createOpenAI> {
  const baseURL = getInferwayBaseURL();
  const apiKey = getInferwayApiKey();
  if (
    !cachedClient ||
    cachedBaseURL !== baseURL ||
    cachedApiKey !== apiKey
  ) {
    cachedClient = createOpenAI({
      name: "inferway",
      // Placeholder only when unconfigured: `inferwayFetch` throws
      // before any request is sent, so this value never reaches upstream.
      // A placeholder keeps model construction lazy-safe when no key is
      // configured; requests then fail at call time with a clear error.
      apiKey: apiKey || "inferway-not-configured",
      baseURL,
      fetch: inferwayFetch,
    });
    cachedBaseURL = baseURL;
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

/** Probe Inferway. Used by `/api/inferway/status` to decide visibility. */
export async function isInferwayAvailable(
  signal?: AbortSignal,
): Promise<boolean> {
  if (!isInferwayEnabled()) return false;
  try {
    const res = await inferwayFetch(`${getInferwayBaseURL()}/models`, {
      headers: { Authorization: `Bearer ${getInferwayApiKey()}` },
      cache: "no-store",
      signal,
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function createInferwayProvider() {
  return (modelKey: string) => {
    const client = getClient();
    return client.chat(
      getInferwayModelId(modelKey) as Parameters<typeof client.chat>[0],
    );
  };
}
