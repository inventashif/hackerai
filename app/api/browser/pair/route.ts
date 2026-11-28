import {
  browserEnabled,
  browserMutation,
  browserResponse,
  deviceCredential,
  hashSecret,
  hashPairCode,
  newSecret,
} from "@/lib/browser-bridge/server";

export async function POST(request: Request) {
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
