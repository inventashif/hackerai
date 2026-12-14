import { NextRequest } from "next/server";
import { command } from "@/lib/chatgpt/command";
import { handleCommand } from "@/lib/chatgpt/handle";
import { getChatGPTAccounts } from "@/lib/chatgpt/runtime";

import { isPersonalMode, PERSONAL_COOKIE_NAME } from "@/lib/auth/personal-mode";
import {
  signChatGPTCommand,
  verifyPersonalSessionToken,
} from "@/lib/auth/personal-jwt";
import { sameOrigin } from "@/lib/auth/login-security";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };
const json = (data: unknown, status = 200) =>
  Response.json(data, { headers, status });
export const maxDuration = 150;

export async function POST(request: NextRequest) {
  const service = process.env.CHATGPT_VM_URL;
  if (
    !isPersonalMode() ||
    process.env.NEXT_PUBLIC_CHATGPT_VM !== "true" ||
    (process.env.VERCEL && !service)
  )
    return json(
      { error: "ChatGPT accounts are disabled on this server." },
      404,
    );
  if (!sameOrigin(request)) return json({ error: "Invalid origin." }, 403);
  const cookie = request.cookies.get(PERSONAL_COOKIE_NAME)?.value;
  const session =
    cookie && (await verifyPersonalSessionToken(cookie).catch(() => null));
  if (!session) return json({ error: "Sign in to Inventashif AI again." }, 401);
  const result = command.safeParse(await request.json().catch(() => null));
  if (!result.success)
    return json(
      { error: "Invalid request or chat too long. Start a new chat." },
      400,
    );
  const body = result.data;
  const owner = session.jti;
  try {
    if (service) {
      const url = new URL(service);
      if (url.protocol !== "https:" || url.pathname !== "/inventashif-chatgpt")
        throw new Error("Invalid VM configuration");
      const data = JSON.stringify(body);
      const proof = await signChatGPTCommand(owner, data);
      const reply = await fetch(url, {
        method: "POST",
        cache: "no-store",
        redirect: "error",
        signal: request.signal,
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + proof,
        },
        body: data,
      });
      const contentType = reply.headers.get("content-type") ?? "";
      if (
        body.action === "agent" &&
        contentType.includes("text/event-stream")
      ) {
        const responseHeaders = new Headers(headers);
        responseHeaders.set("Content-Type", "text/event-stream; charset=utf-8");
        const requestId = reply.headers.get("x-request-id");
        if (requestId) responseHeaders.set("x-request-id", requestId);
        return new Response(reply.body, {
          status: reply.status,
          headers: responseHeaders,
        });
      }
      if (!contentType.includes("application/json"))
        throw new Error("Unexpected VM response");
      return json(await reply.json(), reply.status);
    }
    return await handleCommand(
      getChatGPTAccounts(),
      owner,
      body,
      request.signal,
    );
  } catch {
    return json(
      {
        error: "Couldn’t reach the private ChatGPT service. Please try again.",
      },
      502,
    );
  }
}
