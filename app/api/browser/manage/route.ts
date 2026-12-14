import { NextRequest } from "next/server";
import { z } from "zod";
import {
  browserEnabled,
  browserMutation,
  browserQuery,
  browserResponse,
  hashPairCode,
  newPairCode,
  readBrowserBody,
  panelAllowed,
  requireBrowserOwner,
} from "@/lib/browser-bridge/server";

export async function GET(request: NextRequest) {
  try {
    const userId = await requireBrowserOwner(request);
    return browserResponse({
      panel: panelAllowed(userId),
      legacy: browserEnabled(),
      devices: await browserQuery("listDevices", { userId }),
      pendingPairId: await browserQuery("pendingPairId", { userId }),
    });
  } catch {
    return browserResponse(
      { error: "Sign in or ask the owner to enable the browser connection." },
      401,
    );
  }
}
export async function POST(request: NextRequest) {
  try {
    const userId = await requireBrowserOwner(request);
    const body = z
      .discriminatedUnion("action", [
        z.object({
          action: z.literal("pair"),
          name: z.string().trim().min(1).max(80),
        }),
        z.object({
          action: z.literal("revoke"),
          deviceId: z.string().min(1).max(100),
        }),
      ])
      .parse(await readBrowserBody(request));
    if (body.action === "pair") {
      if (!browserEnabled())
        return browserResponse(
          { error: "Use Connect browser in your chat." },
          403,
        );
      const code = newPairCode();
      const pairId = await browserMutation("createPair", {
        userId,
        name: body.name,
        codeHash: hashPairCode(code),
      });
      return browserResponse({ code, pairId, expiresIn: 300 });
    }
    await browserMutation("revoke", { userId, deviceId: body.deviceId });
    return browserResponse({ ok: true });
  } catch {
    return browserResponse(
      { error: "Could not update browsers. Check your login and request." },
      400,
    );
  }
}
