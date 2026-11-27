import { makeFunctionReference } from "convex/server";
import { getConvexClient } from "@/lib/db/convex-client";
import { isAgentWorkerEnabled } from "@/lib/auth/agent-worker";

/** Request fields the worker replays when it continues a run. */
export type AgentContinuationBody = {
  sandboxPreference?: unknown;
  agentPermissionMode?: unknown;
  selectedModel?: unknown;
  reasoningTier?: unknown;
  projectId?: unknown;
};

export class AgentContinuationTakenError extends Error {
  constructor(readonly reason: string) {
    super(`Agent continuation not available: ${reason}`);
    this.name = "AgentContinuationTakenError";
  }
}

const serviceKey = () => {
  const key = process.env.CONVEX_SERVICE_ROLE_KEY;
  if (!key) throw new Error("CONVEX_SERVICE_ROLE_KEY is required");
  return key;
};

const pick = (raw: unknown): AgentContinuationBody => {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  const body: Record<string, unknown> = {};
  for (const key of [
    "sandboxPreference",
    "agentPermissionMode",
    "selectedModel",
    "reasoningTier",
    "projectId",
  ])
    if (source[key] !== undefined && source[key] !== null)
      body[key] = source[key];
  return body;
};

/**
 * Records a turn start. For an auto-continue turn this atomically claims the
 * owed continuation; throws AgentContinuationTakenError if another driver
 * (browser or VM worker) already took it. No-op when the worker is disabled.
 */
export async function beginAgentTurn(args: {
  chatId: string;
  userId: string;
  isAgent: boolean;
  isAutoContinue: boolean;
  claimedBy: "browser" | "worker";
  rawBody: unknown;
}): Promise<void> {
  if (!isAgentWorkerEnabled()) return;
  let result: { ok: boolean; reason?: string };
  try {
    result = (await getConvexClient().mutation(
      makeFunctionReference<"mutation">("agentContinuations:beginTurn"),
      {
        serviceKey: serviceKey(),
        chatId: args.chatId,
        userId: args.userId,
        isAgent: args.isAgent,
        isAutoContinue: args.isAutoContinue,
        claimedBy: args.claimedBy,
        body: pick(args.rawBody),
      },
    )) as { ok: boolean; reason?: string };
  } catch (error) {
    // A user turn must never be blocked by worker bookkeeping. A claim must
    // fail closed: without it two drivers could continue the same run.
    if (args.isAutoContinue) throw error;
    console.error("[agent-continuation] beginTurn failed", {
      chatId: args.chatId,
      error: error instanceof Error ? error.message : String(error),
    });
    return;
  }
  if (!result.ok)
    throw new AgentContinuationTakenError(result.reason ?? "unavailable");
}

/** Records a segment end: resumable => a continuation is owed. Never throws. */
export async function finishAgentTurn(
  chatId: string,
  resumable: boolean,
): Promise<void> {
  if (!isAgentWorkerEnabled()) return;
  try {
    await getConvexClient().mutation(
      makeFunctionReference<"mutation">("agentContinuations:finishTurn"),
      { serviceKey: serviceKey(), chatId, resumable },
    );
  } catch (error) {
    // Losing this write only delays recovery: takeDue re-pends stale rows.
    console.error("[agent-continuation] finishTurn failed", {
      chatId,
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

/** Continuations the VM worker should send now. */
export async function takeDueAgentContinuations(graceMs: number) {
  return (await getConvexClient().mutation(
    makeFunctionReference<"mutation">("agentContinuations:takeDue"),
    { serviceKey: serviceKey(), graceMs, limit: 10 },
  )) as Array<{ chatId: string; body: AgentContinuationBody }>;
}
