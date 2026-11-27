/** @jest-environment node */
import { NextRequest } from "next/server";
import {
  AGENT_WORKER_HEADER,
  isAgentWorkerEnabled,
  isAgentWorkerRequest,
} from "../agent-worker";

const SECRET = "s".repeat(40);

describe("agent worker auth", () => {
  const original = { ...process.env };
  beforeEach(() => {
    process.env.PERSONAL_MODE = "true";
    process.env.AGENT_WORKER_SECRET = SECRET;
  });
  afterAll(() => {
    process.env = original;
  });
  const request = (
    path = "/api/chat",
    secret: string | null = SECRET,
    method = "POST",
  ) =>
    new NextRequest(`https://app.example${path}`, {
      method,
      headers: secret ? { [AGENT_WORKER_HEADER]: secret } : {},
    });

  it("accepts the secret on worker routes only", () => {
    expect(isAgentWorkerRequest(request())).toBe(true);
    expect(isAgentWorkerRequest(request("/api/agent-worker/due"))).toBe(true);
    expect(isAgentWorkerRequest(request("/api/sandbox/files"))).toBe(false);
    expect(isAgentWorkerRequest(request("/api/chat/x/stream"))).toBe(false);
    expect(isAgentWorkerRequest(request("/api/chat", SECRET, "GET"))).toBe(
      false,
    );
  });

  it("rejects wrong, missing, or prefix secrets", () => {
    expect(isAgentWorkerRequest(request("/api/chat", "wrong"))).toBe(false);
    expect(isAgentWorkerRequest(request("/api/chat", null))).toBe(false);
    expect(
      isAgentWorkerRequest(request("/api/chat", SECRET.slice(0, 39))),
    ).toBe(false);
  });

  it("is disabled without personal mode or with a short secret", () => {
    process.env.AGENT_WORKER_SECRET = "short";
    expect(isAgentWorkerEnabled()).toBe(false);
    expect(isAgentWorkerRequest(request("/api/chat", "short"))).toBe(false);
    process.env.AGENT_WORKER_SECRET = SECRET;
    delete process.env.PERSONAL_MODE;
    delete process.env.NEXT_PUBLIC_PERSONAL_MODE;
    expect(isAgentWorkerRequest(request())).toBe(false);
  });
});
