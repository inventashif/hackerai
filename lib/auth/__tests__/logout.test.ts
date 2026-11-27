/** @jest-environment node */
import { NextRequest } from "next/server";
import { POST } from "@/app/api/auth/logout/route";
import { PERSONAL_COOKIE_NAME } from "../personal-mode";
import { verifyPersonalSessionSignature } from "../personal-jwt";
import { getConvexClient } from "@/lib/db/convex-client";

jest.mock("@/lib/db/convex-client", () => ({ getConvexClient: jest.fn() }));
jest.mock("../personal-jwt", () => ({
  verifyPersonalSessionSignature: jest.fn(),
  clearPersonalSessionCookie: () => "test-session=; Max-Age=0",
}));

describe("logout endpoint", () => {
  const original = { ...process.env };
  const mutation = jest.fn();
  const verify = jest.mocked(verifyPersonalSessionSignature);
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.PERSONAL_MODE = "true";
    process.env.PERSONAL_JWT_ISSUER = "https://app.example";
    process.env.CONVEX_SERVICE_ROLE_KEY = "test-only";
    jest.mocked(getConvexClient).mockReturnValue({ mutation } as any);
    mutation.mockResolvedValue(undefined);
    verify.mockResolvedValue({ jti: "session-1" } as any);
  });
  afterAll(() => {
    process.env = original;
  });
  const request = () =>
    new NextRequest("https://app.example/api/auth/logout", {
      method: "POST",
      headers: {
        Origin: "https://app.example",
        Cookie: `${PERSONAL_COOKIE_NAME}=token`,
      },
    });

  it("revokes the session and clears the cookie", async () => {
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(mutation).toHaveBeenCalledWith(expect.anything(), {
      serviceKey: "test-only",
      sessionId: "session-1",
    });
    const cookies = response.headers.getSetCookie();
    expect(cookies).toContain("test-session=; Max-Age=0");
    expect(cookies.some((c) => c.startsWith("personal-session=;"))).toBe(true);
  });

  it("still clears the cookie when the token is already invalid or expired", async () => {
    verify.mockRejectedValueOnce(new Error("expired"));
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(mutation).not.toHaveBeenCalled();
    expect(response.headers.getSetCookie()).toContain(
      "test-session=; Max-Age=0",
    );
  });

  it("fails closed with 503 when revocation storage is unavailable", async () => {
    mutation.mockRejectedValueOnce(new Error("offline"));
    const response = await POST(request());
    expect(response.status).toBe(503);
    expect(response.headers.has("set-cookie")).toBe(false);
  });
});
