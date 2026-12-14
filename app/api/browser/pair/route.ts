import { exchangePanelTicket } from "@/lib/browser-bridge/panel";
import {
  readBrowserBody,
  browserEnabled,
  browserMutation,
  browserResponse,
  deviceCredential,
  hashSecret,
  hashPairCode,
  newSecret,
} from "@/lib/browser-bridge/server";

export async function POST(request: Request) {
  if (request.headers.get("x-inventashif-panel") === "3") {
    try {
      return browserResponse(
        await exchangePanelTicket(
          request,
          await readBrowserBody(request, 4096),
        ),
      );
    } catch {
      return browserResponse(
        { error: "Reconnect this browser from your signed-in chat." },
        401,
      );
    }
  }
  if (!browserEnabled()) return browserResponse({ error: "Unavailable" }, 404);
  try {
    const code = deviceCredential(request, true);
    const token = newSecret();
    const device = await browserMutation("redeem", {
      codeHash: code.length === 6 ? hashPairCode(code) : hashSecret(code),
      ...(code.length === 6 && { shortCode: true }),
      tokenHash: hashSecret(token),
    });
    if (!device)
      return browserResponse(
        {
          error:
            "Invalid or expired code. Generate a new code after five incorrect attempts.",
        },
        401,
      );
    return browserResponse({ token, device });
  } catch {
    return browserResponse(
      {
        error:
          "Pairing failed. Use a fresh code; revoke an old browser if five are already paired.",
      },
      401,
    );
  }
}
