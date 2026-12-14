import { z } from "zod";
import { ConvexError } from "convex/values";
import {
  browserEnabled,
  browserMutation,
  browserResponse,
  deviceCredential,
  hashSecret,
  readBrowserBody,
} from "@/lib/browser-bridge/server";

const commandId = z.string().min(1).max(100);
const schema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("poll"),
    enabled: z.boolean(),
    background: z.boolean().optional(),
    youtube: z.boolean().optional(),
    reviewedNavigation: z.boolean().optional(),
    mode: z.enum(["ask", "auto", "task", "local"]).optional(),
  }),
  z.object({
    action: z.literal("dispatch"),
    commandId,
    destination: z.string().max(2000).optional(),
  }),
  z.object({ action: z.literal("check"), commandId }),
  z.object({
    action: z.literal("result"),
    commandId,
    result: z.string().max(16000).optional(),
    error: z.string().max(500).optional(),
  }),
]);
export async function POST(request: Request) {
  if (!browserEnabled()) return browserResponse({ error: "Unavailable" }, 404);
  let tokenHash;
  try {
    tokenHash = hashSecret(deviceCredential(request));
  } catch {
    return browserResponse({ error: "Unauthorized" }, 401);
  }
  let body;
  try {
    body = schema.parse(await readBrowserBody(request, 100000));
  } catch {
    return browserResponse({ error: "Invalid command request" }, 400);
  }
  try {
    if (body.action === "poll")
      return browserResponse(
        await browserMutation("poll", {
          tokenHash,
          enabled: body.enabled,
          background: !!body.background,
          youtube: !!body.youtube,
          reviewedNavigation: !!body.reviewedNavigation,
          mode: body.mode,
        }),
      );
    return browserResponse(
      await browserMutation("deviceCommand", { tokenHash, ...body }),
    );
  } catch (error) {
    if (
      error instanceof ConvexError &&
      error.data === "Browser credential expired or revoked"
    )
      return browserResponse(
        { error: "Pairing expired or revoked. Generate a new pairing code." },
        401,
      );
    return browserResponse(
      {
        error:
          "Browser service could not process this request. Retry connection.",
      },
      503,
    );
  }
}
