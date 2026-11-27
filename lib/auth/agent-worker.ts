import { createHash, timingSafeEqual } from "node:crypto";
import { isPersonalMode } from "./personal-mode";

/** Header the VM agent worker uses to authenticate (value: AGENT_WORKER_SECRET). */
export const AGENT_WORKER_HEADER = "x-hackerai-agent-worker";
export const AGENT_WORKER_DUE_PATH = "/api/agent-worker/due";

// The worker may only start chat turns and fetch due continuations.
const WORKER_ROUTES = new Set(["/api/chat", AGENT_WORKER_DUE_PATH]);
const MIN_SECRET_LENGTH = 32;

/** Server-driven continuation is on when personal mode has a worker secret. */
export function isAgentWorkerEnabled(): boolean {
  return (
    isPersonalMode() &&
    (process.env.AGENT_WORKER_SECRET?.trim().length ?? 0) >= MIN_SECRET_LENGTH
  );
}

const digest = (value: string) => createHash("sha256").update(value).digest();

/** True only for a POST to a worker route carrying the correct secret. */
export function isAgentWorkerRequest(request: {
  method: string;
  headers: Headers;
  nextUrl?: { pathname: string };
  url: string;
}): boolean {
  if (!isAgentWorkerEnabled() || request.method !== "POST") return false;
  const supplied = request.headers.get(AGENT_WORKER_HEADER);
  if (!supplied) return false;
  const pathname = request.nextUrl?.pathname ?? new URL(request.url).pathname;
  if (!WORKER_ROUTES.has(pathname)) return false;
  return timingSafeEqual(
    digest(supplied),
    digest(process.env.AGENT_WORKER_SECRET!.trim()),
  );
}
