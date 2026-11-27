import { NextRequest, NextResponse } from "next/server";
import { PERSONAL_COOKIE_NAME, isPersonalMode } from "@/lib/auth/personal-mode";
import {
  clearPersonalSessionCookie,
  verifyPersonalSessionSignature,
} from "@/lib/auth/personal-jwt";
import { loginStore, sameOrigin } from "@/lib/auth/login-security";

export async function POST(request: NextRequest) {
  if (!isPersonalMode()) return new NextResponse(null, { status: 404 });
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Invalid request origin" },
      { status: 403 },
    );
  const token = request.cookies.get(PERSONAL_COOKIE_NAME)?.value;
  // A token that fails signature/claim checks (e.g. already expired) cannot
  // authenticate anything, so just clear the cookie. Revoking by jti needs no
  // validSession round-trip: deleting an absent session is a no-op.
  const payload = token
    ? await verifyPersonalSessionSignature(token).catch(() => null)
    : null;
  try {
    if (payload) await loginStore("revokeSession", { sessionId: payload.jti });
  } catch {
    // Fail closed on the next request; do not create a replacement session.
    return NextResponse.json(
      { error: "Unable to revoke session. Please retry." },
      { status: 503 },
    );
  }
  const response = NextResponse.json(
    { success: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  // Clear the legacy cookie first: the cookies API rewrites Set-Cookie and
  // would otherwise drop the session-cookie header appended before it.
  response.cookies.delete("personal-session");
  response.headers.append("Set-Cookie", clearPersonalSessionCookie());
  return response;
}
