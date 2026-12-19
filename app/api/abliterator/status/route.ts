/**
 * Abliterator availability + live model catalog.
 *
 * Backed by Abliterator's OpenAI-compatible `GET /v1/models`, called
 * directly in code (no separate proxy process). Abliterator is the source
 * of truth; `ABLITERATOR_MODELS` supplies display metadata and acts as an
 * offline fallback.
 *
 * Auth-gated because Abliterator traffic consumes the owner's API key.
 */
import { NextRequest, NextResponse } from "next/server";
import { getUserID } from "@/lib/auth/get-user-id";
import {
  abliteratorFetch,
  getAbliteratorApiKey,
  getAbliteratorBaseURL,
  isAbliteratorEnabled,
} from "@/lib/ai/providers/abliterator";
import {
  ABLITERATOR_MODEL_KEYS,
  abliteratorModelSupportsThinking,
  getAbliteratorModelId,
  getAbliteratorModelName,
  toAbliteratorModelKey,
} from "@/lib/ai/providers/abliterator-models";

export const dynamic = "force-dynamic";

const CACHE_TTL_MS = 5 * 60 * 1000;
const UPSTREAM_TIMEOUT_MS = 5_000;

type AbliteratorModelEntry = {
  /** Internal `abliterator-*` id used as the `SelectedModel` value. */
  id: string;
  /** Model id Abliterator expects. */
  modelId: string;
  name: string;
  supportsThinking: boolean;
};

let cached: { data: AbliteratorModelEntry[]; expiresAt: number } | null = null;

const staticCatalog = (): AbliteratorModelEntry[] =>
  ABLITERATOR_MODEL_KEYS.map((key) => ({
    id: key,
    modelId: getAbliteratorModelId(key),
    name: getAbliteratorModelName(key),
    supportsThinking: abliteratorModelSupportsThinking(key),
  }));

export async function GET(req: NextRequest) {
  try {
    await getUserID(req);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isAbliteratorEnabled()) {
    return NextResponse.json({
      available: false,
      models: [],
      hint: "Set ABLITERATOR_API_KEY to use Abliterator models.",
    });
  }

  if (cached && Date.now() < cached.expiresAt) {
    return NextResponse.json({
      available: true,
      models: cached.data,
      source: "cache",
    });
  }

  try {
    const res = await abliteratorFetch(`${getAbliteratorBaseURL()}/models`, {
      headers: { Authorization: `Bearer ${getAbliteratorApiKey()}` },
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!res.ok) {
      // Surface auth problems distinctly: a dead key is the most likely
      // misconfiguration and is otherwise silent in the picker.
      return NextResponse.json({
        available: false,
        models: [],
        hint:
          res.status === 401 || res.status === 403
            ? "Abliterator rejected the API key. Check ABLITERATOR_API_KEY."
            : `Abliterator returned ${res.status}.`,
      });
    }

    const json = (await res.json()) as { data?: Array<{ id?: string }> };
    const abliteratorIds = (Array.isArray(json.data) ? json.data : [])
      .map((m) => m.id)
      .filter((id): id is string => typeof id === "string" && id.length > 0);

    const models: AbliteratorModelEntry[] = abliteratorIds.map(
      (abliteratorId) => {
        const key = toAbliteratorModelKey(abliteratorId);
        return {
          id: key,
          modelId: abliteratorId,
          name: getAbliteratorModelName(key),
          supportsThinking: abliteratorModelSupportsThinking(key),
        };
      },
    );

    // An empty list means Abliterator has no usable models. Don't advertise
    // Abliterator in that case; the picker would offer models that always fail.
    if (models.length === 0) {
      return NextResponse.json({
        available: false,
        models: [],
        hint: "Abliterator reported no available models.",
      });
    }

    cached = { data: models, expiresAt: Date.now() + CACHE_TTL_MS };

    return NextResponse.json({
      available: true,
      models,
      source: "abliterator",
    });
  } catch (error) {
    // Abliterator unreachable. Serve stale cache, then the static catalog, so
    // a transient blip doesn't empty the UI.
    if (cached) {
      return NextResponse.json({
        available: true,
        models: cached.data,
        source: "stale",
      });
    }

    return NextResponse.json({
      available: false,
      models: staticCatalog(),
      hint: `Abliterator unreachable at ${getAbliteratorBaseURL()}: ${
        error instanceof Error ? error.message : "unknown error"
      }`,
    });
  }
}
