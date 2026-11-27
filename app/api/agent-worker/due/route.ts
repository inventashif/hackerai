import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { isAgentWorkerRequest } from "@/lib/auth/agent-worker";
import { takeDueAgentContinuations } from "@/lib/api/agent-continuation";
import { AUTO_CONTINUE_PROMPT } from "@/lib/chat/auto-continue";

export const maxDuration = 30;

// The browser claims a continuation within about a second of a segment ending.
// Only continuations nobody claimed for this long are sent by the VM worker.
const DEFAULT_GRACE_MS = 30_000;

/**
 * VM agent worker poll: returns ready-to-POST /api/chat bodies for runs whose
 * continuation is owed and unclaimed. Worker-secret auth only; never a cookie.
 */
export async function POST(req: NextRequest) {
  const headers = { "Cache-Control": "no-store" };
  if (!isAgentWorkerRequest(req))
    return NextResponse.json({ error: "Not found" }, { status: 404, headers });
  const graceMs = Math.min(
    Math.max(
      Number(process.env.AGENT_WORKER_GRACE_MS) || DEFAULT_GRACE_MS,
      5_000,
    ),
    10 * 60_000,
  );
  try {
    const due = await takeDueAgentContinuations(graceMs);
    return NextResponse.json(
      {
        continuations: due.map(({ chatId, body }) => ({
          chatId,
          body: {
            ...body,
            chatId,
            mode: "agent",
            isAutoContinue: true,
            messages: [
              {
                id: randomUUID(),
                role: "user",
                parts: [{ type: "text", text: AUTO_CONTINUE_PROMPT }],
                metadata: { isAutoContinue: true },
              },
            ],
          },
        })),
      },
      { headers },
    );
  } catch (error) {
    console.error("[agent-worker] takeDue failed", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { error: "Continuation store unavailable" },
      { status: 503, headers },
    );
  }
}
