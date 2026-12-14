import { z } from "zod";
const id = z.uuid();
export const command = z.discriminatedUnion("action", [
  z.object({ action: z.literal("status") }),
  z.object({ action: z.literal("begin"), id: id.optional() }),
  z.object({ action: z.literal("finish") }),
  z.object({ action: z.literal("cancel") }),
  z.object({ action: z.literal("switch"), id }),
  z.object({ action: z.literal("disconnect"), id }),
  z.object({ action: z.literal("models"), id }),
  z.object({
    action: z.literal("agent"),
    id,
    model: z.string().min(1).max(160),
    request: z.record(z.string(), z.unknown()),
  }),
  z.object({
    action: z.literal("chat"),
    id,
    model: z.string().min(1).max(160),
    input: z
      .array(
        z.object({
          role: z.enum(["user", "assistant"]),
          content: z.string().min(1).max(64000),
        }),
      )
      .min(1)
      .max(40),
  }),
]);
