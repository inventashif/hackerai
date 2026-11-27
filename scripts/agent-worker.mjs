// HackerAI VM agent worker: keeps Agent runs going after the browser closes.
//
// The browser normally continues an Agent run every ~4 minutes. When it is
// closed, the server records the owed continuation in Convex; this worker
// polls for continuations nobody claimed and sends them to /api/chat itself.
// Convex's atomic claim guarantees a run is never continued twice.
//
// Needs only AGENT_WORKER_SECRET (same value as Vercel) and the app origin:
// no Convex key, model keys, or user content live on the VM. Logs carry chat
// ids and status codes only, never prompts or output.

const AGENT_WORKER_HEADER = "x-hackerai-agent-worker";

const log = (event, fields = {}) =>
  console.log(
    JSON.stringify({ time: new Date().toISOString(), event, ...fields }),
  );

export function createWorker({
  origin,
  secret,
  fetchImpl = fetch,
  maxConcurrency = 3,
  segmentTimeoutMs = 7 * 60_000,
  logger = log,
}) {
  const inFlight = new Map(); // chatId -> promise

  const post = (path, body, signal) =>
    fetchImpl(new URL(path, origin), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [AGENT_WORKER_HEADER]: secret,
      },
      body: JSON.stringify(body),
      signal,
    });

  async function runSegment({ chatId, body }) {
    const started = Date.now();
    const signal = AbortSignal.timeout(segmentTimeoutMs);
    try {
      const response = await post("/api/chat", body, signal);
      // Drain the stream: the segment ends when the response does. The server
      // keeps running and saving even if we stop reading, but draining tells us
      // when it finished and keeps the per-chat lock accurate.
      if (response.body) for await (const _ of response.body);
      logger(
        response.status === 409
          ? "segment_already_claimed"
          : response.ok
            ? "segment_finished"
            : "segment_failed",
        { chatId, status: response.status, ms: Date.now() - started },
      );
    } catch (error) {
      // Server-side stale recovery will re-pend this run (capped retries).
      logger("segment_error", {
        chatId,
        error: error?.name === "TimeoutError" ? "timeout" : "network",
        ms: Date.now() - started,
      });
    }
  }

  /** One poll. Returns how many segments were started. */
  async function tick() {
    const response = await post(
      "/api/agent-worker/due",
      {},
      AbortSignal.timeout(20_000),
    );
    if (!response.ok) throw new Error(`due poll failed (${response.status})`);
    const { continuations = [] } = await response.json();
    let started = 0;
    for (const item of continuations) {
      if (inFlight.size >= maxConcurrency) break;
      if (!item?.chatId || inFlight.has(item.chatId)) continue;
      const run = runSegment(item).finally(() => inFlight.delete(item.chatId));
      inFlight.set(item.chatId, run);
      started += 1;
      logger("segment_started", { chatId: item.chatId });
    }
    return started;
  }

  const drain = () => Promise.allSettled([...inFlight.values()]);
  return { tick, drain, inFlight };
}

async function main() {
  const secret = process.env.AGENT_WORKER_SECRET?.trim();
  if (!secret || secret.length < 32)
    throw new Error("AGENT_WORKER_SECRET (32+ characters) is required");
  const origin = process.env.AGENT_APP_ORIGIN || "https://inventashif.tech";
  const pollMs = Math.max(
    Number(process.env.AGENT_WORKER_POLL_MS) || 10_000,
    2_000,
  );
  const worker = createWorker({
    origin,
    secret,
    maxConcurrency: Math.max(
      Number(process.env.AGENT_WORKER_MAX_CONCURRENCY) || 3,
      1,
    ),
  });

  let stopping = false;
  let wake;
  const sleep = (ms) =>
    new Promise((resolve) => {
      const timer = setTimeout(resolve, ms);
      wake = () => {
        clearTimeout(timer);
        resolve();
      };
    });
  for (const signal of ["SIGTERM", "SIGINT"])
    process.on(signal, () => {
      stopping = true;
      wake?.();
    });

  log("worker_started", { origin, pollMs });
  let failures = 0;
  while (!stopping) {
    try {
      await worker.tick();
      if (failures) log("poll_recovered", { after: failures });
      failures = 0;
    } catch (error) {
      failures += 1;
      log("poll_failed", { failures, error: String(error?.message || error) });
    }
    // Exponential backoff on failures, capped at 5 minutes.
    await sleep(
      failures ? Math.min(pollMs * 2 ** failures, 5 * 60_000) : pollMs,
    );
  }
  log("worker_stopping", { inFlight: worker.inFlight.size });
  await worker.drain();
  log("worker_stopped");
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  main().catch((error) => {
    log("worker_crashed", { error: String(error?.message || error) });
    process.exit(1);
  });
}
