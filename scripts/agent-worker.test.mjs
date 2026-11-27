import { test } from "node:test";
import assert from "node:assert/strict";
import { createWorker } from "./agent-worker.mjs";

const SECRET = "s".repeat(40);

function fakeFetch(continuations, chatStatus = 200) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ path: new URL(url).pathname, init });
    if (new URL(url).pathname === "/api/agent-worker/due")
      return new Response(JSON.stringify({ continuations }), { status: 200 });
    return new Response("data: done\n\n", { status: chatStatus });
  };
  return { calls, fetchImpl };
}

test("sends each due continuation once, authenticated, and drains it", async () => {
  const body = { chatId: "a", mode: "agent", isAutoContinue: true };
  const { calls, fetchImpl } = fakeFetch([
    { chatId: "a", body },
    { chatId: "a", body },
  ]);
  const events = [];
  const worker = createWorker({
    origin: "https://app.example",
    secret: SECRET,
    fetchImpl,
    logger: (event, fields) => events.push({ event, ...fields }),
  });
  assert.equal(await worker.tick(), 1);
  await worker.drain();
  const chatCalls = calls.filter((c) => c.path === "/api/chat");
  assert.equal(chatCalls.length, 1);
  assert.deepEqual(JSON.parse(chatCalls[0].init.body), body);
  for (const call of calls)
    assert.equal(call.init.headers["x-hackerai-agent-worker"], SECRET);
  assert.ok(events.some((e) => e.event === "segment_finished"));
  assert.equal(worker.inFlight.size, 0);
});

test("respects the concurrency cap", async () => {
  const { fetchImpl } = fakeFetch(
    ["a", "b", "c", "d"].map((chatId) => ({ chatId, body: { chatId } })),
  );
  const worker = createWorker({
    origin: "https://app.example",
    secret: SECRET,
    fetchImpl,
    maxConcurrency: 2,
    logger: () => {},
  });
  assert.equal(await worker.tick(), 2);
  await worker.drain();
});

test("a 409 means another driver already continued the run", async () => {
  const { fetchImpl } = fakeFetch([{ chatId: "a", body: {} }], 409);
  const events = [];
  const worker = createWorker({
    origin: "https://app.example",
    secret: SECRET,
    fetchImpl,
    logger: (event) => events.push(event),
  });
  await worker.tick();
  await worker.drain();
  assert.ok(events.includes("segment_already_claimed"));
});

test("a failed poll throws so the loop can back off", async () => {
  const worker = createWorker({
    origin: "https://app.example",
    secret: SECRET,
    fetchImpl: async () => new Response("", { status: 503 }),
    logger: () => {},
  });
  await assert.rejects(worker.tick(), /503/);
});
