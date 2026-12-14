import type { StopCondition } from "ai";
import {
  detectDoomLoop,
  type MinimalStep,
} from "@/lib/chat/doom-loop-detection";
export { AGENT_RUN_SPEND_CAP_FINISH_REASON } from "@/lib/chat/agent-run-spend-cap";

export const TOKEN_EXHAUSTION_FINISH_REASON = "context-limit";

export const OUTPUT_LIMIT_FINISH_REASON = "length";

export const BUDGET_EXHAUSTION_FINISH_REASON = "budget-exhausted";

export function stepLimitReached(state: {
  maxSteps: number;
  onFired: () => void;
}): StopCondition<any> {
  return ({ steps }) => {
    const shouldStop = steps.length >= state.maxSteps;
    if (shouldStop) state.onFired();
    return shouldStop;
  };
}

export type AgentAutoContinueStopSource =
  | "post_summarization_token_exhaustion"
  | "elapsed_timeout"
  | "post_summarization_incomplete"
  | "context_limit_finish_reason"
  | "output_limit_finish_reason"
  | "tool_calls_finish_reason"
  | "unparsed_tool_call";

/**
 * Returns why a completed Agent turn should signal the connected client to
 * start a fresh continuation run. Callers opt into elapsed-time continuation
 * by passing the corresponding stop flag.
 */
export function getAgentAutoContinueStopSource(state: {
  finishReason: string | undefined;
  stoppedDueToTokenExhaustion: boolean;
  stoppedDueToElapsedTimeout?: boolean;
  stoppedDueToPostSummarizationIncomplete: boolean;
  /** User cancellation or a safety/budget stop takes precedence over a time slice. */
  blocked?: boolean;
}): AgentAutoContinueStopSource | null {
  if (
    state.blocked ||
    state.finishReason === BUDGET_EXHAUSTION_FINISH_REASON ||
    state.finishReason === "agent-run-spend-cap" ||
    state.finishReason === "doom-loop" ||
    state.finishReason === "error" ||
    state.finishReason === "content-filter"
  )
    return null;
  if (state.stoppedDueToTokenExhaustion) {
    return "post_summarization_token_exhaustion";
  }
  if (state.stoppedDueToElapsedTimeout) return "elapsed_timeout";
  if (
    state.finishReason === "timeout" ||
    state.finishReason === "preemptive-timeout"
  ) {
    return "elapsed_timeout";
  }
  if (state.stoppedDueToPostSummarizationIncomplete) {
    return "post_summarization_incomplete";
  }
  if (state.finishReason === TOKEN_EXHAUSTION_FINISH_REASON) {
    return "context_limit_finish_reason";
  }
  if (state.finishReason === OUTPUT_LIMIT_FINISH_REASON) {
    return "output_limit_finish_reason";
  }
  if (state.finishReason === "unparsed-tool-call") return "unparsed_tool_call";
  if (state.finishReason === "tool-calls") return "tool_calls_finish_reason";
  return null;
}

export function tokenExhaustedAfterSummarization(state: {
  threshold: number;
  getLastStepInputTokens: () => number;
  getHasSummarized: () => boolean;
  /**
   * Whether prepareStep can compact the rolling context again before the next
   * provider request. Omitted for backward compatibility with callers that
   * still support only one compaction per stream.
   */
  getCanSummarizeAgain?: () => boolean;
  onFired: () => void;
}): StopCondition<any> {
  return () => {
    const lastStepInput = state.getLastStepInputTokens();
    const hasSummarized = state.getHasSummarized();
    const canSummarizeAgain = state.getCanSummarizeAgain?.() ?? false;
    const shouldStop =
      hasSummarized && !canSummarizeAgain && lastStepInput > state.threshold;
    if (shouldStop) {
      state.onFired();
    }
    return shouldStop;
  };
}

export const PREEMPTIVE_TIMEOUT_FINISH_REASON = "preemptive-timeout";
// Must stay below the Vercel Hobby 300s function cap (with the same 60s
// safety buffer the pre-emptive timeout uses) so agent runs stop cleanly
// between steps instead of being killed mid-stream.
export const AGENT_MAX_STREAM_DURATION_MS = 4 * 60 * 1000; // 4 minutes

export function elapsedTimeExceeds(state: {
  maxDurationMs: number;
  getElapsedTimeMs: () => number;
  onFired: () => void;
}): StopCondition<any> {
  return () => {
    const elapsed = state.getElapsedTimeMs();
    const shouldStop = elapsed >= state.maxDurationMs;
    if (shouldStop) state.onFired();
    return shouldStop;
  };
}

export const DOOM_LOOP_FINISH_REASON = "doom-loop";

export const POST_SUMMARIZATION_INCOMPLETE_FINISH_REASON =
  "compaction-incomplete";

export function doomLoopDetected(state: {
  onFired: () => void;
}): StopCondition<any> {
  return ({ steps }) => {
    const result = detectDoomLoop(steps as unknown as MinimalStep[]);
    if (result.severity === "halt") {
      state.onFired();
      return true;
    }
    return false;
  };
}
