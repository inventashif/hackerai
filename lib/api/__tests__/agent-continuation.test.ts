/** @jest-environment node */
import {
  AgentContinuationTakenError,
  beginAgentTurn,
  finishAgentTurn,
} from "../agent-continuation";
import { getConvexClient } from "@/lib/db/convex-client";

jest.mock("@/lib/db/convex-client", () => ({ getConvexClient: jest.fn() }));

describe("agent continuation bookkeeping", () => {
  const original = { ...process.env };
  const mutation = jest.fn();
  const turn = (isAutoContinue: boolean) =>
    beginAgentTurn({
      chatId: "c",
      userId: "u",
      isAgent: true,
      isAutoContinue,
      claimedBy: "browser",
      rawBody: { selectedModel: "m", messages: ["not stored"], todos: [] },
    });
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, "error").mockImplementation(() => {});
    process.env.PERSONAL_MODE = "true";
    process.env.AGENT_WORKER_SECRET = "s".repeat(40);
    process.env.CONVEX_SERVICE_ROLE_KEY = "test-only";
    jest.mocked(getConvexClient).mockReturnValue({ mutation } as any);
    mutation.mockResolvedValue({ ok: true });
  });
  afterAll(() => {
    process.env = original;
  });

  it("stores only replayable request fields", async () => {
    await turn(false);
    expect(mutation.mock.calls[0][1].body).toEqual({ selectedModel: "m" });
  });

  it("is a no-op when the worker is not configured", async () => {
    delete process.env.AGENT_WORKER_SECRET;
    await turn(true);
    await finishAgentTurn("c", true);
    expect(mutation).not.toHaveBeenCalled();
  });

  it("throws a typed error when the claim is lost", async () => {
    mutation.mockResolvedValue({ ok: false, reason: "not_pending" });
    await expect(turn(true)).rejects.toBeInstanceOf(
      AgentContinuationTakenError,
    );
  });

  it("fails open for user turns but closed for claims when Convex errors", async () => {
    mutation.mockRejectedValue(new Error("offline"));
    await expect(turn(false)).resolves.toBeUndefined();
    await expect(turn(true)).rejects.toThrow("offline");
    await expect(finishAgentTurn("c", true)).resolves.toBeUndefined();
  });
});
