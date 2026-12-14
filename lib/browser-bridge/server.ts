import { createHash, createHmac, randomBytes, randomInt } from "node:crypto";
import { makeFunctionReference } from "convex/server";
import { NextRequest } from "next/server";
import { getConvexClient } from "@/lib/db/convex-client";
import {
  isPersonalMode,
  PERSONAL_COOKIE_NAME,
  PERSONAL_USER_ID,
} from "@/lib/auth/personal-mode";
import { verifyPersonalSessionToken } from "@/lib/auth/personal-jwt";
import { sameOrigin } from "@/lib/auth/login-security";

export const hashSecret = (secret: string) =>
  createHash("sha256").update(secret).digest("hex");
export const newSecret = () => randomBytes(32).toString("hex");
export const newPairCode = () => String(randomInt(1000000)).padStart(6, "0");
export function hashPairCode(code: string) {
  const key = process.env.CONVEX_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Pairing unavailable");
  return createHmac("sha256", key).update(`browser-pair:${code}`).digest("hex");
}
export function panelAllowed(userId: string) {
  const rollout = process.env.BROWSER_PANEL_ROLLOUT;
  if (process.env.BROWSER_BRIDGE_ENABLED !== "true" || rollout === "off")
    return false;
  if (isPersonalMode()) return userId === PERSONAL_USER_ID;
  return (
    rollout === "public" ||
    (rollout === "allowlist" &&
      process.env.BROWSER_PANEL_USER_IDS?.split(",").some(
        (id) => id.trim() === userId,
      ) === true)
  );
}

export function browserEnabled() {
  return isPersonalMode() && process.env.BROWSER_BRIDGE_ENABLED === "true";
}
export async function browserMutation(
  operation: string,
  args: Record<string, unknown>,
) {
  const serviceKey = process.env.CONVEX_SERVICE_ROLE_KEY;
  if (!serviceKey || process.env.BROWSER_BRIDGE_ENABLED !== "true")
    throw new Error("Browser connection unavailable");
  return getConvexClient().mutation(
    makeFunctionReference<"mutation">(`browserBridge:${operation}`),
    { ...args, serviceKey },
  );
}
export async function browserQuery(
  operation: string,
  args: Record<string, unknown>,
) {
  const serviceKey = process.env.CONVEX_SERVICE_ROLE_KEY;
  if (!serviceKey || process.env.BROWSER_BRIDGE_ENABLED !== "true")
    throw new Error("Browser connection unavailable");
  return getConvexClient().query(
    makeFunctionReference<"query">(`browserBridge:${operation}`),
    { ...args, serviceKey },
  );
}
export async function requireBrowserOwner(request: NextRequest) {
  if (!isPersonalMode()) {
    if (request.method !== "GET" && !sameOrigin(request))
      throw Error("Unauthorized");
    const { getUserID } = await import("@/lib/auth/get-user-id");
    const userId = await getUserID(request);
    if (!panelAllowed(userId)) throw Error("Browser unavailable");
    return userId;
  }
  if (!browserEnabled()) throw new Error("Browser connection unavailable");
  const token = request.cookies.get(PERSONAL_COOKIE_NAME)?.value;
  if (!token || (request.method !== "GET" && !sameOrigin(request)))
    throw new Error("Unauthorized");
  await verifyPersonalSessionToken(token);
  return PERSONAL_USER_ID;
}
export function deviceCredential(request: Request, pairing = false) {
  const origin = request.headers.get("origin");
  if (origin && !/^chrome-extension:\/\/[a-p]{32}$/.test(origin))
    throw new Error("Invalid extension origin");
  const token = request.headers
    .get("authorization")
    ?.match(
      pairing ? /^Bearer ([0-9]{6}|[a-f0-9]{64})$/ : /^Bearer ([a-f0-9]{64})$/,
    )?.[1];
  if (!token) throw new Error("Unauthorized");
  return token;
}
export async function readBrowserBody(request: Request, max = 24000) {
  // Bound actual bytes, including chunked bodies without Content-Length.
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing request body");
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) {
      await reader.cancel();
      throw new Error("Body too large");
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
export function browserResponse(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}
