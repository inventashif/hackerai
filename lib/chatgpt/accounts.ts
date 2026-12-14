import { createHash, randomBytes, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { z } from "zod";

const issuer = "https://auth.openai.com";
const resource = "https://api.openai.com/v1";
const register = "dynamic_agent_client";
const permission = "chatgpt.tokens.use.direct";
const jwks = createRemoteJWKSet(new URL("/.well-known/jwks.json", issuer));
const random = () => randomBytes(32).toString("base64url");

const registrations = z.object({
  host: z.string(),
  accounts: z.array(
    z.object({
      id: z.uuid(),
      client: z.string(),
      subject: z.string(),
      label: z.string(),
    }),
  ),
});
type Registry = z.infer<typeof registrations>;
type Account = Registry["accounts"][number];

const grant = z.object({
  access_token: z.string().min(1).optional(),
  refresh_token: z.string().min(1).optional(),
  id_token: z.string().optional(),
  expires_in: z.number().positive().optional(),
  scope: z.string().optional(),
});

type Session = {
  access: string;
  refresh?: string;
  expires: number;
  permitted: boolean;
};

export class AccountError extends Error {}

async function exchange(fields: Record<string, string>) {
  const response = await fetch(issuer + "/api/accounts/oauth/token", {
    method: "POST",
    body: new URLSearchParams({ ...fields, resource }),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok)
    throw new AccountError(
      "OpenAI couldn’t renew or complete sign-in. Please sign in again.",
    );
  return grant.parse(await response.json());
}

function sessionFrom(
  tokens: z.infer<typeof grant>,
  previous?: Session,
): Session {
  const permitted =
    tokens.scope === undefined
      ? (previous?.permitted ?? false)
      : tokens.scope.split(/\s+/).includes(permission);
  if (permitted && (!tokens.access_token || !tokens.expires_in)) {
    throw new AccountError("OpenAI returned an incomplete plan authorization.");
  }
  return {
    permitted,
    access: tokens.access_token ?? "",
    refresh: tokens.refresh_token ?? previous?.refresh,
    expires: Date.now() + (tokens.expires_in ?? 0) * 1000,
  };
}

// A single SSH-forwarded, one-use listener. Only the authenticated browser
// that started the flow may finish the exchange through the application.
function listen(port: number, state: string) {
  let result: URLSearchParams | undefined;
  const address = "127.0.0.1:" + port;
  const redirect = "http://" + address + "/auth/callback";
  const server = createServer((req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Referrer-Policy", "no-referrer");
    const url = new URL(
      "http://" + address + (req.url?.startsWith("/") ? req.url : "/"),
    );
    if (
      req.method !== "GET" ||
      req.headers.host !== address ||
      url.href.split("?")[0] !== redirect ||
      result ||
      url.searchParams.get("state") !== state
    ) {
      res.writeHead(400).end("Invalid or expired sign-in.");
      return;
    }
    result = url.searchParams;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; frame-ancestors 'none'; script-src 'nonce-" +
        state +
        "'",
    );
    res.end(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Inventashif AI</title>
      <p>Return to Inventashif AI to finish connecting your account. You can close this tab.</p>
      <script nonce="${state}">history.replaceState(null, "", "/"); window.close();</script></html>`);
    server.close();
  });
  return {
    redirect,
    result: () => result,
    close: () => server.close(),
    start: () =>
      new Promise<void>((resolve, reject) => {
        server.once("error", () =>
          reject(
            new AccountError(
              "The VM sign-in port is busy. Close the previous sign-in and retry.",
            ),
          ),
        );
        server.listen(port, "127.0.0.1", resolve);
      }),
  };
}

type Attempt = {
  owner: string;
  account?: Account;
  listener: ReturnType<typeof listen>;
  verifier: string;
  nonce: string;
  timer: NodeJS.Timeout;
};

// Designed for one personal VM, one long-lived Node process. Only verified
// registration metadata survives restarts. Never serialize the session map.
export class ChatGPTAccounts {
  private registry: Registry;
  private sessions = new Map<string, Session>();
  private active?: string;
  private pending?: Attempt;
  private queue = Promise.resolve();
  private file: string;

  private port: number;

  constructor(directory: string, port = 14855) {
    this.port = port;
    this.file = join(directory, "accounts.json");
    mkdirSync(directory, { mode: 0o700, recursive: true });
    try {
      this.registry = registrations.parse(
        JSON.parse(readFileSync(this.file, "utf8")),
      );
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      this.registry = { host: "urn:uuid:" + randomUUID(), accounts: [] };
      this.save([]);
    }
  }

  private save(accounts: Account[]) {
    const next = { host: this.registry.host, accounts };
    const temp = this.file + "." + randomUUID();
    writeFileSync(temp, JSON.stringify(next), { mode: 0o600, flag: "wx" });
    renameSync(temp, this.file);
    this.registry = next;
  }

  // Serialize changes and rotating refresh grants across concurrent tabs.
  run<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.queue.then(operation);
    this.queue = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  private account(id: string) {
    const account = this.registry.accounts.find((a) => a.id === id);
    if (!account) throw new AccountError("Account not found. Reopen settings.");
    return account;
  }

  view(owner: string) {
    return {
      waiting: this.pending?.owner === owner,
      accounts: this.registry.accounts.map(({ id, label }) => ({
        id,
        label,
        active: this.active === id,
        connected: this.sessions.has(id),
        permitted: this.sessions.get(id)?.permitted ?? false,
      })),
    };
  }

  async begin(owner: string, id?: string) {
    if (this.pending)
      throw new AccountError(
        "A sign-in is already open. Finish it or wait five minutes.",
      );
    const account = id ? this.account(id) : undefined;
    const state = random(),
      nonce = random(),
      verifier = random();
    const listener = listen(this.port, state);
    await listener.start();
    const timer = setTimeout(() => this.cancel(owner), 300000);
    timer.unref();
    this.pending = { owner, account, listener, nonce, verifier, timer };
    const params = new URLSearchParams({
      client_id: account?.client ?? register,
      ...(!account && { agent_name_hint: "Inventashif AI" }),
      ...(account &&
        this.sessions.get(account.id)?.permitted === false && {
          prompt: "consent",
        }),
      ext_agent_host_id: this.registry.host,
      response_type: "code",
      redirect_uri: listener.redirect,
      scope:
        "openid profile email offline_access resource.invoke " + permission,
      resource,
      state,
      nonce,
      code_challenge_method: "S256",
      code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    });
    return issuer + "/api/accounts/authorize?" + params;
  }

  cancel(owner: string) {
    if (this.pending?.owner !== owner) return;
    clearTimeout(this.pending.timer);
    this.pending.listener.close();
    this.pending = undefined;
  }

  async finish(owner: string) {
    const attempt = this.pending;
    if (!attempt || attempt.owner !== owner)
      throw new AccountError("Sign-in expired. Please start again.");
    const result = attempt.listener.result();
    if (!result) return;
    this.cancel(owner);
    const code = result.get("code");
    const client = result.get("client_id") ?? attempt.account?.client;
    if (
      result.has("error") ||
      !code ||
      !client ||
      client === register ||
      (attempt.account && attempt.account.client !== client)
    ) {
      throw new AccountError(
        "Sign-in was declined or the account changed. Try again.",
      );
    }
    const tokens = await exchange({
      grant_type: "authorization_code",
      client_id: client,
      code,
      code_verifier: attempt.verifier,
      redirect_uri: attempt.listener.redirect,
    });
    const { payload } = await jwtVerify(tokens.id_token ?? "", jwks, {
      issuer,
      audience: client,
      requiredClaims: ["exp", "sub", "nonce"],
    });
    const existing = this.registry.accounts.find((a) => a.client === client);
    if (
      !payload.sub ||
      payload.nonce !== attempt.nonce ||
      (existing && existing.subject !== payload.sub) ||
      (attempt.account && existing?.id !== attempt.account.id)
    ) {
      throw new AccountError("Couldn’t verify the selected ChatGPT account.");
    }
    const session = sessionFrom(tokens);
    const id = existing?.id ?? randomUUID();
    if (!existing) {
      const email =
        typeof payload.email === "string" ? payload.email : "ChatGPT";
      this.save([
        ...this.registry.accounts,
        {
          id,
          client,
          subject: payload.sub,
          label: email + " · " + id.slice(0, 6),
        },
      ]);
    }
    this.sessions.set(id, session);
    this.active = id;
  }

  async activate(id: string) {
    const session = await this.connectedSession(id);
    this.active = id;
    return session;
  }

  private async connectedSession(id: string) {
    const account = this.account(id);
    let session = this.sessions.get(id);
    if (!session) throw new AccountError("Sign in to this account first.");
    if (session.permitted && session.expires <= Date.now() + 60000) {
      if (!session.refresh)
        throw new AccountError("Session expired. Sign in again.");
      const tokens = await exchange({
        grant_type: "refresh_token",
        client_id: account.client,
        refresh_token: session.refresh,
      });
      session = sessionFrom(tokens, session);
      this.sessions.set(id, session);
    }
    return session;
  }

  async access(id: string) {
    if (this.active !== id)
      throw new AccountError("The selected account changed. Reopen settings.");
    return this.accessConnected(id);
  }

  async accessConnected(id: string) {
    const session = await this.connectedSession(id);
    if (!session.permitted)
      throw new AccountError("Enable ChatGPT plan usage when signing in.");
    return session.access;
  }

  async disconnect(id: string) {
    const account = this.account(id);
    if (this.pending) throw new AccountError("Finish or cancel sign-in first.");
    const refresh = this.sessions.get(id)?.refresh;
    this.sessions.delete(id);
    if (this.active === id) this.active = undefined;
    this.save(this.registry.accounts.filter((a) => a.id !== id));
    if (!refresh) return false;
    try {
      const discovery = await fetch(
        issuer + "/.well-known/openid-configuration",
        {
          redirect: "error",
          signal: AbortSignal.timeout(5000),
        },
      );
      const endpoint = new URL((await discovery.json()).revocation_endpoint);
      if (endpoint.origin !== issuer) return false;
      const response = await fetch(endpoint, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(5000),
        body: new URLSearchParams({
          token: refresh,
          token_type_hint: "refresh_token",
          client_id: account.client,
        }),
      });
      return response.status === 200;
    } catch {
      return false;
    }
  }
}
