/** @jest-environment node */
import { NextRequest } from "next/server";
import { POST } from "@/app/api/auth/session/route";
import { PERSONAL_COOKIE_NAME } from "../personal-mode";
import { SESSION_SECONDS } from "../login-security";
import {
  PersonalSessionInvalidError,
  verifyPersonalSessionToken,
  signPersonalSessionToken,
} from "../personal-jwt";
import { getConvexClient } from "@/lib/db/convex-client";

jest.mock("@/lib/db/convex-client", () => ({ getConvexClient: jest.fn() }));
jest.mock("../personal-jwt", () => ({
  PersonalSessionInvalidError: class PersonalSessionInvalidError extends Error {},
  verifyPersonalSessionToken: jest.fn(),
  signPersonalSessionToken: jest.fn(),
  serializePersonalSessionCookie: (token: string) =>
    `test-session=${token}; HttpOnly; Max-Age=172800`,
}));

describe("session activity endpoint", () => {
  const original = { ...process.env };
  const mutation = jest.fn();
  const verify = jest.mocked(verifyPersonalSessionToken);
  const sign = jest.mocked(signPersonalSessionToken);
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.PERSONAL_MODE = "true";
    process.env.PERSONAL_JWT_ISSUER = "https://app.example";
    process.env.CONVEX_SERVICE_ROLE_KEY = "test-only";
    jest.mocked(getConvexClient).mockReturnValue({ mutation } as any);
    mutation.mockResolvedValue(true);
    verify.mockResolvedValue({ jti: "existing-session" });
    sign.mockResolvedValue("renewed-token");
  });
  afterAll(() => {
    process.env = original;
  });
  const request = (origin = "https://app.example", cookie = true) =>
    new NextRequest("https://app.example/api/auth/session", {
      method: "POST",
      headers: {
        Origin: origin,
        ...(cookie ? { Cookie: `${PERSONAL_COOKIE_NAME}=test-token` } : {}),
      },
    });
  it("renews the same session and cookie for 48 hours", async () => {
    expect(SESSION_SECONDS).toBe(172800);
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(mutation).toHaveBeenCalledWith(expect.anything(), {
      serviceKey: "test-only",
      sessionId: "existing-session",
    });
    expect(sign).toHaveBeenCalledWith("existing-session");
    expect(response.headers.get("set-cookie")).toContain("Max-Age=172800");
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
  it("rejects cross-site or anonymous renewal without touching storage", async () => {
    expect((await POST(request("https://evil.example"))).status).toBe(403);
    expect((await POST(request("https://app.example", false))).status).toBe(
      401,
    );
    expect(mutation).not.toHaveBeenCalled();
  });
  it("does not resurrect a session revoked between verification and touch", async () => {
    mutation.mockResolvedValue(false);
    const response = await POST(request());
    expect(response.status).toBe(401);
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(sign).not.toHaveBeenCalled();
  });
  it("does not issue cookies when validation/storage fails", async () => {
    verify.mockRejectedValueOnce(new Error("expired"));
    expect((await POST(request())).headers.has("set-cookie")).toBe(false);
    mutation.mockRejectedValueOnce(new Error("offline"));
    const response = await POST(request());
    expect(response.status).toBe(503);
    expect(response.headers.has("set-cookie")).toBe(false);
  });
  it("answers 401, not 503, when the session is invalid or revoked", async () => {
    verify.mockRejectedValueOnce(new PersonalSessionInvalidError());
    const response = await POST(request());
    expect(response.status).toBe(401);
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(mutation).not.toHaveBeenCalled();
  });
});
