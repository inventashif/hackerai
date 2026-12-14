/** @jest-environment node */
jest.mock("../_generated/server", () => ({
  mutation: (config: unknown) => config,
  internalMutation: (config: unknown) => config,
  query: (config: unknown) => config,
}));
jest.mock("../lib/utils", () => ({ validateServiceKey: jest.fn() }));
import * as bridge from "../browserBridge";

type Row = Record<string, any>;
function store() {
  const tables: Record<string, Row[]> = {
    browser_devices: [],
    browser_commands: [],
    browser_pairings: [],
    chats: [],
  };
  let serial = 0;
  const find = (id: string) =>
    Object.values(tables)
      .flat()
      .find((r) => r._id === id);
  const db = {
    query: (table: string) => ({
      withIndex: (_: string, build: (q: any) => unknown) => {
        const filters: ((r: Row) => boolean)[] = [];
        const q = {
          eq: (key: string, value: unknown) => {
            filters.push((r) => r[key] === value);
            return q;
          },
          lt: (key: string, value: number) => {
            filters.push((r) => r[key] < value);
            return q;
          },
        };
        build(q);
        const rows = () =>
          tables[table].filter((r) => filters.every((f) => f(r)));
        return {
          collect: async () => rows(),
          unique: async () => rows()[0] || null,
          first: async () => rows()[0] || null,
          take: async (n: number) => rows().slice(0, n),
        };
      },
    }),
    get: async (id: string) => find(id) || null,
    insert: async (table: string, value: Row) => {
      const id = `id-${++serial}`;
      tables[table].push({ ...value, _id: id });
      return id;
    },
    patch: async (id: string, value: Row) => Object.assign(find(id)!, value),
    delete: async (id: string) => {
      for (const table of Object.keys(tables))
        tables[table] = tables[table].filter((r) => r._id !== id);
    },
  };
  return { tables, db };
}
describe("browser bridge lifecycle and authorization", () => {
  let state: ReturnType<typeof store>;
  let deviceId: string;
  const run = (name: keyof typeof bridge, args: Row) =>
    (bridge[name] as any).handler(
      {
        db: state.db,
        scheduler: { runAfter: jest.fn() },
      },
      { serviceKey: "test", ...args },
    );
  const enqueue = (extra: Row = {}) =>
    run("enqueue", {
      userId: "owner",
      chatId: "chat",
      deviceId,
      callId: "tool-1",
      ...extra,
    });
  beforeEach(async () => {
    state = store();
    await state.db.insert("chats", { id: "chat", user_id: "owner" });
    await run("createPair", {
      userId: "owner",
      name: "Chrome",
      codeHash: "a".repeat(64),
    });
    const device = await run("redeem", {
      codeHash: "a".repeat(64),
      tokenHash: "b".repeat(64),
    });
    deviceId = device.id;
    await run("poll", { tokenHash: "b".repeat(64), enabled: true });
  });
  it("pairing codes are single-use", async () => {
    await expect(
      run("redeem", { codeHash: "a".repeat(64), tokenHash: "c".repeat(64) }),
    ).rejects.toThrow("Invalid");
  });
  it("invalidates a six-digit pairing after five guesses without affecting paired devices", async () => {
    const codeHash = "9".repeat(64);
    await run("createPair", {
      userId: "user_personal_local",
      name: "second",
      codeHash,
    });
    const args = { shortCode: true, tokenHash: "c".repeat(64) };
    for (let i = 0; i < 5; i++) {
      expect(
        await run("redeem", { ...args, codeHash: "0".repeat(64) }),
      ).toBeNull();
    }
    await expect(run("redeem", { ...args, codeHash })).rejects.toThrow(
      "Invalid",
    );
    expect(await run("listDevices", { userId: "owner" })).toHaveLength(1);
  });
  it("requires opt-in and authorizes a YouTube tab creation only once", async () => {
    await expect(enqueue({ kind: "open_youtube" })).rejects.toThrow(
      "not enabled",
    );
    const poll = {
      tokenHash: "b".repeat(64),
      enabled: true,
      background: true,
      youtube: true,
    };
    await run("poll", poll);
    const commandId = await enqueue({ kind: "open_youtube" });
    expect((await run("poll", poll)).command.kind).toBe("open_youtube");
    const args = { tokenHash: poll.tokenHash, commandId };
    await expect(
      run("deviceCommand", { ...args, action: "result", result: "opened" }),
    ).rejects.toThrow("Unconfirmed");
    expect(
      (await run("deviceCommand", { ...args, action: "dispatch" })).allowed,
    ).toBe(true);
    expect(
      (await run("deviceCommand", { ...args, action: "dispatch" })).allowed,
    ).toBe(false);
    await run("deviceCommand", { ...args, action: "result", result: "opened" });
    expect(
      (await run("commandStatus", { userId: "owner", commandId })).state,
    ).toBe("done");
  });
  it("recovers a claimed preview request and deduplicates tool IDs and replies", async () => {
    const commandId = await enqueue();
    expect(await enqueue()).toBe(commandId);
    expect(
      (await run("poll", { tokenHash: "b".repeat(64), enabled: true })).command
        .id,
    ).toBe(commandId);
    expect(
      (await run("poll", { tokenHash: "b".repeat(64), enabled: true })).command
        .id,
    ).toBe(commandId);
    await run("deviceCommand", {
      tokenHash: "b".repeat(64),
      commandId,
      action: "result",
      result: '{"clicked":true}',
    });
    expect(
      (await run("commandStatus", { userId: "owner", commandId })).state,
    ).toBe("done");
    await run("deviceCommand", {
      tokenHash: "b".repeat(64),
      commandId,
      action: "result",
      result: "duplicate",
    });
    expect(
      (await run("commandStatus", { userId: "owner", commandId })).result,
    ).toBe('{"clicked":true}');
  });
  it("binds link approval to the exact destination on a compatible device", async () => {
    const request = { kind: "open_link", destination: "https://example.com" };
    await expect(enqueue(request)).rejects.toThrow("Update the Chrome");
    const tokenHash = "b".repeat(64);
    const poll = { tokenHash, enabled: true, reviewedNavigation: true };
    await run("poll", poll);
    await expect(
      enqueue({ ...request, destination: "https://user@example.com/" }),
    ).rejects.toThrow("embedded credentials");
    const commandId = await enqueue(request);
    const { command } = await run("poll", poll);
    expect(command.destination).toBe("https://example.com/");
    const deviceAction = { tokenHash, commandId };
    await expect(
      run("deviceCommand", {
        ...deviceAction,
        action: "result",
        result: "opened",
      }),
    ).rejects.toThrow("Unconfirmed");
    const dispatch = { ...deviceAction, action: "dispatch" };
    expect(
      (
        await run("deviceCommand", {
          ...dispatch,
          destination: "https://example.org/",
        })
      ).allowed,
    ).toBe(false);
    const approval = { ...dispatch, destination: command.destination };
    expect((await run("deviceCommand", approval)).allowed).toBe(true);
    expect((await run("deviceCommand", approval)).allowed).toBe(false);
    await run("deviceCommand", {
      ...deviceAction,
      action: "result",
      result: "opened",
    });
    const next = await enqueue({ ...request, callId: "tool-2" });
    expect(
      (await run("poll", { tokenHash, enabled: true })).command,
    ).toBeNull();
    expect(
      (await run("deviceCommand", { ...approval, commandId: next })).allowed,
    ).toBe(false);
  });
  it("runs agent browser actions automatically only under Full access", async () => {
    const tokenHash = "b".repeat(64);
    const request = {
      kind: "agent",
      operation: "read_dom",
      payload: JSON.stringify({ which: "html" }),
    };
    const commandId = await enqueue(request);
    // Full access is recorded from the panel's mode on poll.
    await run("poll", { tokenHash, enabled: true, mode: "task" });
    const { command } = await run("poll", {
      tokenHash,
      enabled: true,
      mode: "task",
    });
    expect(command.operation).toBe("read_dom");
    expect(command.payload).toBe(request.payload);
    const action = { tokenHash, commandId };
    expect(
      (await run("deviceCommand", { ...action, action: "dispatch" })).allowed,
    ).toBe(true);
    expect(
      (await run("deviceCommand", { ...action, action: "dispatch" })).allowed,
    ).toBe(false);
    await run("deviceCommand", {
      ...action,
      action: "result",
      result: "<html></html>",
    });
    expect(
      (await run("commandStatus", { userId: "owner", commandId })).result,
    ).toBe("<html></html>");
  });
  it("requires an explicit approval before an agent action outside Full access", async () => {
    const tokenHash = "b".repeat(64);
    const commandId = await enqueue({
      kind: "agent",
      operation: "click",
      payload: JSON.stringify({ target: "#login" }),
    });
    await run("poll", { tokenHash, enabled: true, mode: "ask" });
    await run("poll", { tokenHash, enabled: true, mode: "ask" });
    const action = { tokenHash, commandId };
    // No destination: the user has not approved it in the panel.
    expect(
      (await run("deviceCommand", { ...action, action: "dispatch" })).allowed,
    ).toBe(false);
    // The panel sends "approved" only after the user allows that exact action.
    expect(
      (
        await run("deviceCommand", {
          ...action,
          action: "dispatch",
          destination: "approved",
        })
      ).allowed,
    ).toBe(true);
  });
  it("rejects malformed or oversized agent operations", async () => {
    await expect(enqueue({ kind: "agent" })).rejects.toThrow("Invalid");
    await expect(
      enqueue({
        kind: "agent",
        operation: "read_dom",
        payload: "x".repeat(24001),
      }),
    ).rejects.toThrow("Invalid");
    await expect(
      enqueue({
        kind: "agent",
        operation: "read_dom",
        destination: "https://example.com",
      }),
    ).rejects.toThrow("Only a link");
  });
  it("rejects wrong tokens and cross-owner devices, status and revocation", async () => {
    await expect(
      run("poll", { tokenHash: "wrong", enabled: true }),
    ).rejects.toThrow();
    await state.db.insert("chats", { id: "other-chat", user_id: "other" });
    await expect(
      enqueue({ userId: "other", chatId: "other-chat" }),
    ).rejects.toThrow();
    const commandId = await enqueue();
    await expect(
      run("commandStatus", { userId: "other", commandId }),
    ).rejects.toThrow();
    await expect(
      run("revoke", { userId: "other", deviceId }),
    ).rejects.toThrow();
  });
  it("drops expired queued commands without executing them", async () => {
    const commandId = await enqueue();
    await state.db.patch(commandId, { expires_at: Date.now() - 1 });
    expect(
      (await run("poll", { tokenHash: "b".repeat(64), enabled: true })).command,
    ).toBeNull();
    expect(
      (await run("commandStatus", { userId: "owner", commandId })).state,
    ).toBe("cancelled");
  });
  it("checks chat Stop immediately before dispatch and cancels queued work", async () => {
    const commandId = await enqueue();
    await run("poll", { tokenHash: "b".repeat(64), enabled: true });
    state.tables.chats[0].canceled_at = Date.now();
    expect(
      (
        await run("deviceCommand", {
          tokenHash: "b".repeat(64),
          commandId,
          action: "check",
        })
      ).allowed,
    ).toBe(false);
    await expect(enqueue({ callId: "tool-2" })).rejects.toThrow("stopped");
  });
  it("revocation invalidates credential and pending commands", async () => {
    const commandId = await enqueue();
    await run("revoke", { userId: "owner", deviceId });
    await expect(
      run("poll", { tokenHash: "b".repeat(64), enabled: true }),
    ).rejects.toThrow("revoked");
    expect(
      (await run("commandStatus", { userId: "owner", commandId })).state,
    ).toBe("cancelled");
  });
  it("turning control off cancels the queue", async () => {
    const commandId = await enqueue();
    await run("poll", { tokenHash: "b".repeat(64), enabled: false });
    expect(
      (await run("commandStatus", { userId: "owner", commandId })).state,
    ).toBe("cancelled");
  });
  it("never returns a command method, selector, or script to execute", async () => {
    const id = await enqueue();
    const { command } = await run("poll", {
      tokenHash: "b".repeat(64),
      enabled: true,
    });
    expect(command).toEqual({ id, expiresAt: expect.any(Number) });
  });
});
