/** @jest-environment node */
jest.mock("../_generated/server", () => ({
  mutation: (config: unknown) => config,
  query: (config: unknown) => config,
}));
jest.mock("../lib/utils", () => ({ validateServiceKey: jest.fn() }));
import {
  createSession,
  validSession,
  touchSession,
  revokeSession,
} from "../personalLogin";

const IDLE_MS = 48 * 3600_000;

describe("rolling personal sessions", () => {
  let row: { _id: string; session_id: string; expires_at: number } | null;
  let ctx: any;
  const args = { serviceKey: "test-only", sessionId: "test-session" };
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date("2026-01-01T00:00:00Z"));
    row = null;
    ctx = {
      db: {
        query: () => ({
          withIndex: () => ({
            unique: async () => row,
            take: async () => [],
          }),
        }),
        insert: jest.fn(async (_table: string, value: any) => {
          row = { _id: "row", ...value };
        }),
        patch: jest.fn(async (_id: string, value: any) => {
          if (row) Object.assign(row, value);
        }),
        delete: jest.fn(async () => {
          row = null;
        }),
      },
    };
  });
  afterEach(() => jest.useRealTimers());
  const call = (fn: unknown, values: unknown = args) =>
    (fn as any).handler(ctx, values);
  const create = () =>
    call(createSession, { ...args, expiresAt: Date.now() + IDLE_MS });

  it("accepts a 48-hour session and rejects a longer initial expiry", async () => {
    await expect(create()).resolves.toBeUndefined();
    await expect(
      call(createSession, { ...args, expiresAt: Date.now() + IDLE_MS + 1 }),
    ).rejects.toThrow();
  });
  it("expires exactly after 48 hours without activity; validation never extends it", async () => {
    await create();
    jest.advanceTimersByTime(IDLE_MS - 1);
    expect(await call(validSession)).toBe(true);
    jest.advanceTimersByTime(1);
    expect(await call(validSession)).toBe(false);
    expect(await call(touchSession)).toBe(false);
    expect(ctx.db.patch).not.toHaveBeenCalled();
  });
  it("survives beyond the original expiry while activity continues", async () => {
    await create();
    for (let day = 0; day < 5; day++) {
      jest.advanceTimersByTime(24 * 3600_000);
      expect(await call(touchSession)).toBe(true);
      expect(row!.expires_at).toBe(Date.now() + IDLE_MS);
    }
    jest.advanceTimersByTime(IDLE_MS);
    expect(await call(validSession)).toBe(false);
  });
  it("cannot renew a missing or logged-out session", async () => {
    expect(await call(touchSession)).toBe(false);
    await create();
    await call(revokeSession);
    expect(await call(touchSession)).toBe(false);
    expect(ctx.db.patch).not.toHaveBeenCalled();
  });
});
