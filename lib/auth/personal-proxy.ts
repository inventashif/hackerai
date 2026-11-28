import { NextRequest, NextResponse } from "next/server";
import { authkit } from "./personal-authkit";
import { PERSONAL_ACCESS_TOKEN_HEADER } from "./personal-mode";
import { sameOrigin } from "./login-security";
import { isAgentWorkerRequest } from "./agent-worker";

export async function handlePersonalProxy(
  request: NextRequest,
): Promise<NextResponse> {
  const pathname = request.nextUrl.pathname;
  const headers = new Headers(request.headers);
  // Client-supplied middleware/auth headers cannot establish identity.
  for (const key of [...headers.keys()]) {
    if (
      key.startsWith("x-middleware-") ||
      key.startsWith("x-workos-") ||
      key === PERSONAL_ACCESS_TOKEN_HEADER
    )
      headers.delete(key);
  }
  const next = () => NextResponse.next({ request: { headers } });
  let response: NextResponse;
  const read = request.method === "GET" || request.method === "HEAD";
  if (
    pathname === "/signup" ||
    pathname.startsWith("/signup/") ||
    pathname === "/register"
  ) {
    response = new NextResponse("Not found", { status: 404 });
  } else if (
    (pathname.startsWith("/_next/static/") ||
      pathname === "/favicon.ico" ||
      pathname === "/.well-known/jwks.json" ||
      pathname === "/api/auth/jwks" ||
      pathname === "/login" ||
      pathname === "/inventashif-login") &&
    read
  ) {
    response = next();
  } else if (
    (pathname === "/api/auth/login" ||
      pathname === "/api/auth/logout" ||
      pathname === "/logout") &&
    request.method === "POST"
  ) {
    // These routes enforce their own origin check. Sign-out must also be
    // able to clear an expired cookie.
    response = next();
  } else if (
    (pathname === "/api/browser/pair" || pathname === "/api/browser/device") &&
    request.method === "POST"
  ) {
    // Exact device endpoints authenticate their non-ambient bearer credentials.
    // The management endpoint and browser page still require website login.
    response = next();
  } else {
    response = await authorize(request, next, read);
  }
  // Login tokens, pages, and private API responses must not be shared by a cache.
  if (!pathname.startsWith("/_next/static/"))
    response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set(
    "Content-Security-Policy",
    "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  );
  if (process.env.NODE_ENV === "production")
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains",
    );
  return response;
}

async function authorize(
  request: NextRequest,
  next: () => NextResponse,
  read: boolean,
) {
  const pathname = request.nextUrl.pathname;
  try {
    const { session } = await authkit(request);
    if (!session.user) {
      if (
        pathname.startsWith("/api/") ||
        pathname.startsWith("/trpc/") ||
        !read
      )
        return NextResponse.json(
          { error: "Authentication required" },
          { status: 401 },
        );
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (
      !read &&
      request.method !== "OPTIONS" &&
      !sameOrigin(request) &&
      // Header-secret auth is not ambient, so CSRF origin checks don't apply.
      !isAgentWorkerRequest(request)
    ) {
      return NextResponse.json(
        { error: "Invalid request origin" },
        { status: 403 },
      );
    }
    return next();
  } catch {
    return NextResponse.json(
      { error: "Session verification temporarily unavailable. Please retry." },
      { status: 503 },
    );
  }
}
