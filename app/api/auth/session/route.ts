import { NextRequest, NextResponse } from "next/server";
import { PERSONAL_COOKIE_NAME, isPersonalMode } from "@/lib/auth/personal-mode";
import { loginStore, sameOrigin } from "@/lib/auth/login-security";
import {
  PersonalSessionInvalidError,
  serializePersonalSessionCookie,
  signPersonalSessionToken,
  verifyPersonalSessionToken,
} from "@/lib/auth/personal-jwt";

export async function POST(request: NextRequest) {
  const headers = { "Cache-Control": "no-store" };
  if (!isPersonalMode())
    return NextResponse.json({ error: "Not found" }, { status: 404, headers });
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Invalid request origin" },
      { status: 403, headers },
    );
  const token = request.cookies.get(PERSONAL_COOKIE_NAME)?.value;
  if (!token)
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  try {
    const payload = await verifyPersonalSessionToken(token);
    // A second atomic check prevents a concurrent logout/expiry from being
    // resurrected between validation and renewal. Never create a replacement.
    if (!(await loginStore("touchSession", { sessionId: payload.jti })))
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers },
      );
    const renewed = await signPersonalSessionToken(payload.jti);
    const response = NextResponse.json({ success: true }, { headers });
    response.headers.append(
      "Set-Cookie",
      serializePersonalSessionCookie(renewed),
    );
    return response;
  } catch (error) {
    // No cookie is issued on invalid sessions or backend/signing failures.
    // A dead session is a 401 so the client stops retrying; anything else is
    // transient and stays 503.
    if (error instanceof PersonalSessionInvalidError)
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers },
      );
    return NextResponse.json(
      { error: "Session renewal unavailable" },
      { status: 503, headers },
    );
  }
}
