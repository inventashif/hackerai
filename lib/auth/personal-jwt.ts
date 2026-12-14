import {
  createHash,
  randomUUID,
  createPrivateKey,
  createPublicKey,
  type KeyObject,
} from "node:crypto";
import { readFileSync } from "node:fs";
import { exportJWK, SignJWT, jwtVerify, type JWTPayload } from "jose";
import { loginStore, SESSION_SECONDS } from "./login-security";
import {
  PERSONAL_COOKIE_NAME,
  PERSONAL_USER_ID,
  getPersonalJwtAudience,
  getPersonalJwtIssuer,
  getPersonalUserEmail,
} from "./personal-mode";

const JWT_ALG = "RS256";
const JWT_TTL = "5m";

function readOptionalFile(pathValue: string | undefined): string | undefined {
  const filePath = pathValue?.trim();
  if (!filePath) return undefined;
  return readFileSync(filePath, "utf8");
}

function decodeKeyMaterial(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  if (trimmed.includes("BEGIN ")) {
    return trimmed.replace(/\\n/g, "\n");
  }
  try {
    return Buffer.from(trimmed, "base64").toString("utf8");
  } catch {
    return trimmed;
  }
}

function getPrivateKeyPem(): string {
  const fromFile = readOptionalFile(process.env.PERSONAL_JWT_PRIVATE_KEY_PATH);
  const fromEnv = decodeKeyMaterial(process.env.PERSONAL_JWT_PRIVATE_KEY);
  const pem = fromFile || fromEnv;
  if (!pem) {
    throw new Error(
      "PERSONAL_JWT_PRIVATE_KEY or PERSONAL_JWT_PRIVATE_KEY_PATH is required in personal mode",
    );
  }
  return pem;
}

function getPublicKeyPem(): string {
  const fromFile = readOptionalFile(process.env.PERSONAL_JWT_PUBLIC_KEY_PATH);
  const fromEnv = decodeKeyMaterial(process.env.PERSONAL_JWT_PUBLIC_KEY);
  const pem = fromFile || fromEnv;
  if (!pem) {
    throw new Error(
      "PERSONAL_JWT_PUBLIC_KEY or PERSONAL_JWT_PUBLIC_KEY_PATH is required in personal mode",
    );
  }
  return pem;
}

/** Thrown when a session token is invalid, expired, or revoked (not a backend failure). */
export class PersonalSessionInvalidError extends Error {
  constructor(message = "Invalid session") {
    super(message);
    this.name = "PersonalSessionInvalidError";
  }
}

// Parsing PEM into a KeyObject is relatively costly and happens on every
// authenticated request. Cache by PEM text so a changed key is picked up.
const keyCache = new Map<string, KeyObject>();
function cachedKey(pem: string, kind: "private" | "public"): KeyObject {
  const cacheKey = `${kind}:${pem}`;
  let key = keyCache.get(cacheKey);
  if (!key) {
    key = kind === "private" ? createPrivateKey(pem) : createPublicKey(pem);
    if (keyCache.size >= 8) keyCache.clear();
    keyCache.set(cacheKey, key);
  }
  return key;
}
const privateKey = () => cachedKey(getPrivateKeyPem(), "private");
const publicKey = () => cachedKey(getPublicKeyPem(), "public");

export async function getPersonalJwks() {
  const jwk = await exportJWK(publicKey());
  return {
    keys: [
      {
        ...jwk,
        kid: process.env.PERSONAL_JWT_KEY_ID || "hackerai-personal-v2",
        alg: JWT_ALG,
        use: "sig",
      },
    ],
  };
}

// Bind one authenticated settings operation to the VM. The browser session
// cookie and its raw identifier stay on the web server.
export async function signChatGPTCommand(session: string, body: string) {
  const hash = (value: string) =>
    createHash("sha256").update(value).digest("base64url");
  return new SignJWT({ owner: hash(session), digest: hash(body) })
    .setProtectedHeader({
      alg: JWT_ALG,
      kid: process.env.PERSONAL_JWT_KEY_ID || "hackerai-personal-v2",
      typ: "JWT",
    })
    .setIssuer("inventashif:personal-web")
    .setAudience("inventashif:chatgpt-vm")
    .setSubject(PERSONAL_USER_ID)
    .setJti(randomUUID())
    .setIssuedAt()
    .setExpirationTime("45s")
    .sign(privateKey());
}

export async function signPersonalAccessToken(): Promise<string> {
  const issuer = getPersonalJwtIssuer();
  const audience = getPersonalJwtAudience();
  const email = getPersonalUserEmail();

  return new SignJWT({
    email,
    name: email,
    entitlements: ["ultra-plan"],
  })
    .setProtectedHeader({
      alg: JWT_ALG,
      kid: process.env.PERSONAL_JWT_KEY_ID || "hackerai-personal-v2",
      typ: "JWT",
    })
    .setSubject(PERSONAL_USER_ID)
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(JWT_TTL)
    .sign(privateKey());
}

export async function verifyPersonalAccessToken(
  token: string,
): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, publicKey(), {
    issuer: getPersonalJwtIssuer(),
    audience: getPersonalJwtAudience(),
    algorithms: [JWT_ALG],
  });
  return payload;
}

export function serializePersonalSessionCookie(token: string): string {
  const maxAge = SESSION_SECONDS;
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${PERSONAL_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export async function signPersonalSessionToken(
  sessionId: string,
): Promise<string> {
  return new SignJWT({ purpose: "browser-session", auth_version: 2 })
    .setProtectedHeader({
      alg: JWT_ALG,
      kid: process.env.PERSONAL_JWT_KEY_ID || "hackerai-personal-v2",
      typ: "JWT",
    })
    .setSubject(PERSONAL_USER_ID)
    .setJti(sessionId)
    .setIssuer(getPersonalJwtIssuer())
    .setAudience(`${getPersonalJwtAudience()}:session`)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(privateKey());
}

/** Verifies signature and claims only; does not consult the session store. */
export async function verifyPersonalSessionSignature(
  token: string,
): Promise<JWTPayload & { jti: string }> {
  const key = publicKey();
  let payload: JWTPayload;
  try {
    ({ payload } = await jwtVerify(token, key, {
      issuer: getPersonalJwtIssuer(),
      audience: `${getPersonalJwtAudience()}:session`,
      algorithms: [JWT_ALG],
      requiredClaims: ["exp", "iat", "sub", "jti"],
      maxTokenAge: `${SESSION_SECONDS}s`,
    }));
  } catch {
    throw new PersonalSessionInvalidError();
  }
  if (
    payload.sub !== PERSONAL_USER_ID ||
    payload.purpose !== "browser-session" ||
    payload.auth_version !== 2 ||
    !payload.jti
  )
    throw new PersonalSessionInvalidError();
  return payload as JWTPayload & { jti: string };
}

/**
 * Verifies the session token and that the session is still live in Convex.
 * Throws PersonalSessionInvalidError for bad/expired/revoked sessions; store
 * failures propagate unchanged so callers can answer 503 instead of 401.
 */
export async function verifyPersonalSessionToken(
  token: string,
): Promise<JWTPayload & { jti: string }> {
  const payload = await verifyPersonalSessionSignature(token);
  if (!(await loginStore("validSession", { sessionId: payload.jti })))
    throw new PersonalSessionInvalidError("Session expired or revoked");
  return payload;
}

export function clearPersonalSessionCookie(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${PERSONAL_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}
