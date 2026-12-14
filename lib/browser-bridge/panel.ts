import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import {
  panelAllowed,
  browserMutation,
  browserQuery,
  hashSecret,
  newSecret,
} from "./server";
import { PANEL_EXTENSION_ID } from "./protocol";

const digest = z.string().regex(/^[a-f0-9]{64}$/);
const identifier = z.string().regex(/^[\w-]{1,100}$/);
export const panelChallenge = z
  .object({
    chatId: identifier,
    challenge: digest,
    deviceId: identifier.optional(),
  })
  .strict();
const claims = panelChallenge.extend({
  owner: z.string().min(1).max(200),
  expires: z.number().int(),
});
type Claims = z.infer<typeof claims>;

function sign(purpose: string, value: string) {
  const key = process.env.CONVEX_SERVICE_ROLE_KEY;
  if (!key) throw Error("Browser unavailable");
  return createHmac("sha256", key)
    .update("inventashif:panel:v3:" + purpose + ":" + value)
    .digest("hex");
}
function equal(a: string, b: string) {
  return (
    /^[a-f0-9]{64}$/.test(a) && timingSafeEqual(Buffer.from(a), Buffer.from(b))
  );
}
function issue(purpose: string, data: Claims) {
  const payload = Buffer.from(JSON.stringify(data)).toString("base64url");
  return payload + "." + sign(purpose, payload);
}
function read(purpose: string, value: unknown) {
  if (typeof value !== "string" || value.length > 2048)
    throw Error("Missing browser proof");
  const [payload, mac, extra] = value.split(".");
  if (extra !== undefined || !mac || !equal(mac, sign(purpose, payload)))
    throw Error("Invalid browser proof");
  const data = claims.parse(
    JSON.parse(Buffer.from(payload, "base64url").toString()),
  );
  if (data.expires <= Date.now() || !panelAllowed(data.owner))
    throw Error("Browser authorization expired");
  return data;
}

async function requireDevice(userId: string, deviceId: string) {
  const devices: { id: string }[] = await browserQuery("listDevices", {
    userId,
  });
  if (!devices.some((d) => d.id === deviceId))
    throw Error("Revoke or reconnect browser");
}

// Only a first-party authenticated chat can mint this short-lived proof.
// The verifier never crosses the website's message port.
export async function makePanelTicket(owner: string, body: unknown) {
  const input = panelChallenge.parse(body);
  if (!panelAllowed(owner)) throw Error("Browser unavailable");
  const ticket = issue("connect", {
    ...input,
    owner,
    expires: Date.now() + 30000,
  });
  if (!input.deviceId) {
    await browserMutation("createPair", {
      userId: owner,
      name: "Inventashif Browser · Chrome",
      codeHash: sign("pair", ticket),
    });
  }
  return ticket;
}

export async function exchangePanelTicket(request: Request, body: unknown) {
  if (
    request.headers.get("origin") !==
    "chrome-extension://" + PANEL_EXTENSION_ID
  )
    throw Error("Wrong extension");
  const { ticket, verifier, credential } = z
    .object({
      ticket: z.string().max(2048),
      verifier: digest,
      credential: digest.optional(),
    })
    .strict()
    .parse(body);
  const data = read("connect", ticket);
  if (!equal(data.challenge, hashSecret(verifier)))
    throw Error("Wrong installation");
  let deviceId = data.deviceId;
  if (deviceId) {
    if (!credential || !equal(credential, sign("device", deviceId)))
      throw Error("Reconnect browser");
    await requireDevice(data.owner, deviceId);
  } else {
    // The single-use code and device namespace are deliberately distinct
    // from the old six-digit popup and background command credentials.
    const device = await browserMutation("redeem", {
      codeHash: sign("pair", ticket),
      tokenHash: hashSecret(newSecret()),
    });
    deviceId = identifier.parse(device.id);
  }
  const expires = Date.now() + 60000;
  return {
    deviceId,
    credential: sign("device", deviceId),
    chatId: data.chatId,
    grant: issue("chat", { ...data, deviceId, expires }),
    expires,
  };
}

export async function verifyBrowserTurn(
  grant: unknown,
  userId: string,
  chatId: string,
) {
  const data = read("chat", grant);
  if (!data.deviceId || data.owner !== userId || data.chatId !== chatId)
    throw Error("Chat mismatch");
  await requireDevice(userId, data.deviceId);
}
