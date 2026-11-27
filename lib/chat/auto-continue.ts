/**
 * Auto-continue constants shared by the browser hook, the chat handler, Convex,
 * and the VM agent worker. Plain constants only: safe to import anywhere.
 */

/**
 * Auto-continue chain cap. Personal single-user deployment: the agent must
 * keep chaining turns until the work is done, never stop at an arbitrary
 * count and wait for a manual Continue press. 10000 chained turns is
 * effectively unlimited (each turn runs up to ~4 min under the platform
 * cap). The real safety backstops stay server-side: doom-loop detection,
 * the per-run spend cap, and token/context exhaustion.
 */
export const MAX_AUTO_CONTINUES = 10000;

export const AUTO_CONTINUE_PROMPT =
  "Continue the remaining plan toward the user's original goal from the latest saved progress. Do not restart the task or repeat completed work. A turn time/context limit is not task completion. Keep executing until the goal is completed and verified, or a real blocker requires user input, approval, or a safety/usage stop.";

/**
 * Consecutive chains fired after a stream error WITHOUT the server's
 * auto-continue signal. Capped low: a persistent server failure must surface
 * instead of looping. Reset by any clean turn end or signal-based chain.
 */
export const MAX_SIGNALLESS_ERROR_CONTINUES = 3;

/** Code the chat API returns (HTTP 409) when another driver already continued the run. */
export const AGENT_CONTINUATION_TAKEN_CODE = "agent_continuation_taken";

export function isAgentContinuationTakenError(error: unknown): boolean {
  return (
    error instanceof Error &&
    error.message.includes(AGENT_CONTINUATION_TAKEN_CODE)
  );
}
