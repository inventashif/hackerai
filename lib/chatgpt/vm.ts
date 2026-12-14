// Standalone web companion on the owner's VM. OpenAI access and refresh
// tokens stay in this process. The public app signs individual commands.
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { ChatGPTAccounts } from "./accounts";
import { command } from "./command";
import { handleCommand } from "./handle";

const origin = new URL(process.env.INVENTASHIF_ORIGIN!).origin;
const keys = createRemoteJWKSet(new URL("/api/auth/jwks", origin));
const accounts = new ChatGPTAccounts(process.env.STATE_DIRECTORY!);
const consumed = new Map<string, number>();

createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "private, no-store");
  function deny(status = 403) {
    res
      .writeHead(status)
      .end(
        JSON.stringify({ error: "The VM couldn’t verify the app request." }),
      );
  }
  if (
    req.method !== "POST" ||
    req.url !== "/inventashif-chatgpt" ||
    !req.headers.authorization?.startsWith("Bearer ")
  )
    return deny();
  try {
    const { payload } = await jwtVerify(
      req.headers.authorization.slice(7),
      keys,
      {
        algorithms: ["RS256"],
        issuer: "inventashif:personal-web",
        audience: "inventashif:chatgpt-vm",
        subject: "user_personal_local",
        maxTokenAge: "45s",
        requiredClaims: ["exp", "jti", "owner", "digest"],
      },
    );
    if (!payload.jti || !payload.exp || typeof payload.owner !== "string")
      return deny();
    const data: Buffer[] = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 4_000_000) return deny(413);
      data.push(chunk);
    }
    const bytes = Buffer.concat(data);
    const now = Date.now() / 1000;
    for (const [key, expiry] of consumed)
      if (expiry <= now) consumed.delete(key);
    if (
      payload.exp <= now ||
      consumed.has(payload.jti) ||
      payload.digest !== createHash("sha256").update(bytes).digest("base64url")
    )
      return deny();
    consumed.set(payload.jti, payload.exp);
    const action = command.safeParse(JSON.parse(bytes.toString("utf8")));
    if (!action.success) return deny(400);
    const controller = new AbortController();
    res.once("close", () => controller.abort());
    const reply = await handleCommand(
      accounts,
      payload.owner,
      action.data,
      controller.signal,
    );
    const result = await reply.text();
    res.writeHead(reply.status).end(result);
  } catch {
    deny();
  }
}).listen(14854, "127.0.0.1");
