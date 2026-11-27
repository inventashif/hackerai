/** @jest-environment node */
jest.mock("../_generated/server", () => ({
  mutation: (config: unknown) => config,
  query: (config: unknown) => config,
}));
jest.mock("../lib/utils", () => ({ validateServiceKey: jest.fn() }));
import { beginTurn, finishTurn, takeDue } from "../agentContinuations";

type Row = Record<string, any> & { _id: string };

// Minimal in-memory Convex db supporting eq/lt/lte index ranges.
function createDb() {
  const tables: Record<string, Row[]> = {
    agent_continuations: [],
    chats: [],
  };
  let nextId = 0;
  const query = (table: string) => ({
    withIndex: (_name: string, build: (q: any) => any) => {
      const filters: Array<(row: Row) => boolean> = [];
      const q = {
        eq: (field: string, value: unknown) => {
          filters.push((row) => row[field] === value);
          return q;
        },
        lt: (field: string, value: number) => {
          filters.push((row) => row[field] < value);
          return q;
        },
        lte: (field: string, value: number) => {
          filters.push((row) => row[field] <= value);
          return q;
        },
      };
      build(q);
      const rows = () =>
        tables[table].filter((row) => filters.every((f) => f(row)));
      return {
        unique: async () => rows()[0] ?? null,
        first: async () => rows()[0] ?? null,
        take: async (n: number) => rows().slice(0, n),
      };
    },
  });
  const find = (id: string) =>
    Object.values(tables)
      .flat()
      .find((row) => row._id === id)!;
  return {
    tables,
    db: {
      query,
      insert: async (table: string, value: any) => {
        const row = { _id: `id${nextId++}`, ...value };
        tables[table].push(row);
        return row._id;
      },
      patch: async (id: string, value: any) => {
        Object.assign(find(id), value);
      },
    },
  };
}

const run = (fn: any, ctx: any, args: any) => fn.handler(ctx, args);
const base = { serviceKey: "k", chatId: "chat-1", userId: "owner", body: {} };

describe("agent continuations", () => {
  let store: ReturnType<typeof createDb>;
  let ctx: any;
  const row = () => store.tables.agent_continuations[0];
  const begin = (over: Record<string, unknown> = {}) =>
    run(beginTurn, ctx, {
      ...base,
      isAgent: true,
      isAutoContinue: false,
      claimedBy: "browser",
      ...over,
    });
  const finish = (resumable: boolean) =>
    run(finishTurn, ctx, { serviceKey: "k", chatId: "chat-1", resumable });
  const due = (graceMs = 30_000) =>
    run(takeDue, ctx, { serviceKey: "k", graceMs });

  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date("2026-01-01T00:00:00Z"));
    store = createDb();
    ctx = { db: store.db };
    store.tables.chats.push({ _id: "c1", id: "chat-1" });
  });
  afterEach(() => jest.useRealTimers());

  it("a user turn starts running and a resumable finish owes a continuation", async () => {
    await expect(begin({ body: { selectedModel: "m" } })).resolves.toEqual({
      ok: true,
    });
    expect(row()).toMatchObject({ state: "running", continues: 0 });
    await finish(true);
    expect(row()).toMatchObject({ state: "pending" });
  });

  it("exactly one driver can claim a pending continuation", async () => {
    await begin();
    await finish(true);
    const first = await begin({ isAutoContinue: true, claimedBy: "browser" });
    const second = await begin({ isAutoContinue: true, claimedBy: "worker" });
    expect(first).toEqual({ ok: true });
    expect(second).toEqual({ ok: false, reason: "not_pending" });
    expect(row()).toMatchObject({
      state: "claimed",
      claimed_by: "browser",
      continues: 1,
    });
  });

  it("the worker only sees continuations unclaimed past the grace period", async () => {
    await begin({ body: { selectedModel: "m" } });
    await finish(true);
    expect(await due()).toEqual([]);
    jest.advanceTimersByTime(31_000);
    expect(await due()).toEqual([
      { chatId: "chat-1", body: { selectedModel: "m" } },
    ]);
  });

  it("a final finish or user Stop ends the run", async () => {
    await begin();
    await finish(false);
    expect(row().state).toBe("done");
    jest.advanceTimersByTime(60_000);
    expect(await due()).toEqual([]);
  });

  it("refuses to continue after a Stop that landed while pending", async () => {
    await begin();
    await finish(true);
    jest.advanceTimersByTime(1_000);
    store.tables.chats[0].canceled_at = Date.now();
    await expect(
      begin({ isAutoContinue: true, claimedBy: "worker" }),
    ).resolves.toEqual({ ok: false, reason: "canceled" });
    expect(row().state).toBe("done");
  });

  it("a non-agent turn cancels an owed continuation", async () => {
    await begin();
    await finish(true);
    await begin({ isAgent: false });
    expect(row().state).toBe("done");
  });

  it("rejects another user's chat", async () => {
    await begin();
    await expect(begin({ userId: "intruder" })).resolves.toEqual({
      ok: false,
      reason: "forbidden",
    });
  });

  it("re-pends a segment that died without finishing, at most 3 times", async () => {
    await begin();
    for (let attempt = 1; attempt <= 3; attempt++) {
      jest.advanceTimersByTime(9 * 60_000);
      expect(await due()).toHaveLength(1);
      expect(row()).toMatchObject({
        state: "pending",
        error_continues: attempt,
      });
      await begin({ isAutoContinue: true, claimedBy: "worker" });
    }
    jest.advanceTimersByTime(9 * 60_000);
    expect(await due()).toEqual([]);
    expect(row().state).toBe("done");
  });

  it("does not re-pend a stale row whose stream is still active", async () => {
    await begin();
    store.tables.chats[0].active_stream_id = "s1";
    jest.advanceTimersByTime(9 * 60_000);
    expect(await due()).toEqual([]);
    expect(row().state).toBe("running");
  });

  it("a clean signal resets the error streak", async () => {
    await begin();
    jest.advanceTimersByTime(9 * 60_000);
    await due();
    await begin({ isAutoContinue: true, claimedBy: "worker" });
    await finish(true);
    expect(row().error_continues).toBe(0);
  });
});
