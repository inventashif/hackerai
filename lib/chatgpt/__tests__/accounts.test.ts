/** @jest-environment node */
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:net";
import { createHash } from "node:crypto";
import { jwtVerify } from "jose";
import { ChatGPTAccounts } from "../accounts";

jest.mock("jose", () => ({
  createRemoteJWKSet: () => jest.fn(),
  jwtVerify: jest.fn(),
}));

const localFetch = global.fetch;
const owner = "browser";
let directory: string;
let accounts: ChatGPTAccounts;
let oauth: jest.Mock;
let port: number;

beforeEach(async () => {
  const socket = createServer();
  await new Promise<void>((resolve, reject) =>
    socket.once("error", reject).listen(0, "127.0.0.1", resolve),
  );
  port = (socket.address() as { port: number }).port;
  await new Promise<void>((resolve) => socket.close(() => resolve()));
  directory = mkdtempSync(join(tmpdir(), "ivt-test-"));
  accounts = new ChatGPTAccounts(directory, port);
  oauth = jest.fn();
  global.fetch = oauth;
});
afterEach(() => {
  accounts?.cancel(owner);
  global.fetch = localFetch;
  if (directory) rmSync(directory, { recursive: true, force: true });
});

async function login(
  client: string,
  options: {
    id?: string;
    subject?: string;
    scope?: string;
    lifetime?: number;
  } = {},
) {
  const params = new URL(await accounts.begin(owner, options.id)).searchParams;
  const callback = new URL(params.get("redirect_uri")!);
  callback.search = new URLSearchParams({
    state: params.get("state")!,
    code: "sample",
    client_id: client,
  }).toString();
  expect((await localFetch(callback)).status).toBe(200);
  (jwtVerify as jest.Mock).mockResolvedValueOnce({
    payload: {
      sub: options.subject ?? "person",
      email: "example@example.org",
      nonce: params.get("nonce"),
    },
  });
  oauth.mockResolvedValueOnce(
    Response.json({
      id_token: "test-id-token",
      access_token: "private-" + client,
      refresh_token: "renew-" + client,
      expires_in: options.lifetime ?? 3600,
      scope: options.scope ?? "openid chatgpt.tokens.use.direct",
    }),
  );
  await accounts.finish(owner);
  const fields = oauth.mock.calls.at(-1)![1].body;
  expect(fields.get("client_id")).toBe(client);
  expect(
    createHash("sha256")
      .update(fields.get("code_verifier"))
      .digest("base64url"),
  ).toBe(params.get("code_challenge"));
  expect(jwtVerify).toHaveBeenLastCalledWith(
    "test-id-token",
    expect.anything(),
    expect.objectContaining({
      audience: client,
      issuer: "https://auth.openai.com",
    }),
  );
  return accounts.view(owner).accounts.find((a) => a.active)!;
}

it("keeps same-email registrations separate and never saves or exposes tokens", async () => {
  const first = await login("one");
  const second = await login("two");
  expect(first.label).not.toEqual(second.label);
  await expect(accounts.access(first.id)).rejects.toThrow("changed");
  await accounts.activate(first.id);
  expect(await accounts.access(first.id)).toBe("private-one");
  const file = join(directory, "accounts.json");
  expect(statSync(file).mode & 0o777).toBe(0o600);
  expect(
    readFileSync(file, "utf8") + JSON.stringify(accounts.view(owner)),
  ).not.toMatch(/private-|renew-|test-id-token/);
  const restarted = new ChatGPTAccounts(directory, port);
  expect(restarted.view(owner).accounts).toHaveLength(2);
  await expect(restarted.activate(first.id)).rejects.toThrow("Sign in");
  await expect(
    login("one", { id: first.id, subject: "someone-else" }),
  ).rejects.toThrow("verify");
  expect(await accounts.access(first.id)).toBe("private-one");
});

it("rejects mismatched state, other browsers and denied grants", async () => {
  const params = new URL(await accounts.begin(owner)).searchParams;
  const callback = params.get("redirect_uri")!;
  expect((await localFetch(callback + "?state=oops")).status).toBe(400);
  await expect(accounts.finish("other")).rejects.toThrow("expired");
  await localFetch(
    callback + "?error=access_denied&state=" + params.get("state"),
  );
  await expect(accounts.finish(owner)).rejects.toThrow("declined");
  expect(oauth).not.toHaveBeenCalled();
  expect(accounts.view(owner).accounts).toEqual([]);
});

it("requires the plan scope and never uses a different account automatically", async () => {
  await login("one");
  const second = await login("two", { scope: "openid email" });
  expect(second.permitted).toBe(false);
  await expect(accounts.access(second.id)).rejects.toThrow("plan usage");
  oauth
    .mockResolvedValueOnce(
      Response.json({ revocation_endpoint: "https://auth.openai.com/revoke" }),
    )
    .mockResolvedValueOnce(new Response(""));
  expect(await accounts.disconnect(second.id)).toBe(true);
  expect(accounts.view(owner).accounts.some((a) => a.active)).toBe(false);
});

it("serializes expiring grants and revokes the latest refresh token", async () => {
  const first = await login("one", { lifetime: 20 });
  oauth.mockResolvedValueOnce(
    Response.json({
      access_token: "new",
      refresh_token: "replaced",
      expires_in: 3600,
    }),
  );
  const calls = [1, 2].map(() => accounts.run(() => accounts.access(first.id)));
  expect(await Promise.all(calls)).toEqual(["new", "new"]);
  expect(oauth).toHaveBeenCalledTimes(2);
  oauth
    .mockResolvedValueOnce(
      Response.json({ revocation_endpoint: "https://auth.openai.com/revoke" }),
    )
    .mockResolvedValueOnce(new Response(""));
  expect(await accounts.disconnect(first.id)).toBe(true);
  expect(oauth.mock.calls.at(-1)![1].body.get("token")).toBe("replaced");
});
