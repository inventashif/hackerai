/**
 * Inferway availability + live model catalog.
 *
 * Backed by Inferway's OpenAI-compatible `GET /v1/models`, called
 * directly in code (no separate proxy process). Unlike the other
 * gateways, the live list is intersected with the static catalog:
 * Inferway lists paid models that return 402 insufficient_quota while
 * the wallet is unfunded, and advertising them would offer picker
 * entries that always fail. `INFERWAY_MODELS` therefore decides what
 * is offered; the live call only confirms the key works and the
 * catalogued models still exist upstream.
 *
 * Auth-gated because Inferway traffic consumes the owner's API key.
 */
import { NextRequest, NextResponse } from "next/server";
import { getUserID } from "@/lib/auth/get-user-id";
import {
  getInferwayApiKey,
  getInferwayBaseURL,
  inferwayFetch,
  isInferwayEnabled,
} from "@/lib/ai/providers/inferway";
import {
  INFERWAY_MODEL_KEYS,
  getInferwayModelId,
  getInferwayModelName,
  inferwayModelSupportsThinking,
} from "@/lib/ai/providers/inferway-models";

export const dynamic = "force-dynamic";

const CACHE_TTL_MS = 5 * 60 * 1000;
const UPSTREAM_TIMEOUT_MS = 5_000;

type InferwayModelEntry = {
  /** Internal `inferway-*` id used as the `SelectedModel` value. */
  id: string;
  /** Model id Inferway expects. */
  modelId: string;
  name: string;
  supportsThinking: boolean;
};

let cached: { data: InferwayModelEntry[]; expiresAt: number } | null = null;

const staticCatalog = (): InferwayModelEntry[] =>
  INFERWAY_MODEL_KEYS.map((key) => ({
    id: key,
    modelId: getInferwayModelId(key),
    name: getInferwayModelName(key),
    supportsThinking: inferwayModelSupportsThinking(key),
  }));

export async function GET(req: NextRequest) {
  try {
    await getUserID(req);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isInferwayEnabled()) {
    return NextResponse.json({
      available: false,
      models: [],
      hint: "Set INFERWAY_API_KEY to use Inferway models.",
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
    const res = await inferwayFetch(`${getInferwayBaseURL()}/models`, {
      headers: { Authorization: `Bearer ${getInferwayApiKey()}` },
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
            ? "Inferway rejected the API key. Check INFERWAY_API_KEY."
            : `Inferway returned ${res.status}.`,
      });
    }

    const json = (await res.json()) as { data?: Array<{ id?: string }> };
    const liveIds = new Set(
      (Array.isArray(json.data) ? json.data : [])
        .map((m) => m.id)
        .filter((id): id is string => typeof id === "string" && id.length > 0),
    );

    // Intersect with the static catalog (see header): paid Inferway
    // models are listed upstream but 402 while the wallet is unfunded.
    const models = staticCatalog().filter((entry) =>
      liveIds.has(entry.modelId),
    );

    // An empty list means none of the catalogued models exist upstream
    // anymore. Don't advertise Inferway in that case.
    if (models.length === 0) {
      return NextResponse.json({
        available: false,
        models: [],
        hint: "Inferway reported none of the catalogued models.",
      });
    }

    cached = { data: models, expiresAt: Date.now() + CACHE_TTL_MS };

    return NextResponse.json({
      available: true,
      models,
      source: "inferway",
    });
  } catch (error) {
    // Inferway unreachable. Serve stale cache, then the static catalog, so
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
      hint: `Inferway unreachable at ${getInferwayBaseURL()}: ${
        error instanceof Error ? error.message : "unknown error"
      }`,
    });
  }
}
