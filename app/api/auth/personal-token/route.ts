import { NextResponse } from "next/server";
import { isPersonalMode } from "@/lib/auth/personal-mode";
import { withAuth } from "@/lib/auth/personal-authkit";

export async function GET() {
  if (!isPersonalMode()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const headers = { "Cache-Control": "no-store" };
  try {
    const auth = await withAuth();
    if (!auth.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers },
      );
    }
    return NextResponse.json({ accessToken: auth.accessToken }, { headers });
  } catch {
    return NextResponse.json(
      { error: "Session verification temporarily unavailable" },
      { status: 503, headers },
    );
  }
}
