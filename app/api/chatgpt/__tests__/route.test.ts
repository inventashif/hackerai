/** @jest-environment node */
import { NextRequest } from "next/server";
import { POST } from "../route";
import { PERSONAL_COOKIE_NAME } from "@/lib/auth/personal-mode";
import { verifyPersonalSessionToken } from "@/lib/auth/personal-jwt";

jest.mock("@/lib/auth/personal-jwt", () => ({
  verifyPersonalSessionToken: jest.fn(),
  signChatGPTCommand: jest.fn().mockResolvedValue("signed-request"),
}));
jest.mock("@/lib/auth/login-security", () => ({
  sameOrigin: (req: Request) =>
    req.headers.get("origin") === "https://app.example",
}));
jest.mock("jose", () => ({ createRemoteJWKSet: () => jest.fn() }));

const env = process.env;
const realFetch = global.fetch;
const id = "b86a9d30-08a7-4f11-879a-95fff6dfd723";
const mockAccess = jest.fn(async () => "test-access");
const runtime = globalThis as typeof globalThis & {
  inventashifChatGPT?: unknown;
};

function send(body: unknown, origin = "https://app.example", cookie = true) {
  return POST(
    new NextRequest("https://app.example/api/chatgpt", {
      method: "POST",
      headers: {
        origin,
        ...(cookie && { cookie: PERSONAL_COOKIE_NAME + "=test" }),
      },
      body: JSON.stringify(body),
    }),
  );
}
beforeEach(() => {
  process.env = {
    ...env,
    PERSONAL_MODE: "true",
    NEXT_PUBLIC_PERSONAL_MODE: "true",
    NEXT_PUBLIC_CHATGPT_VM: "true",
  };
  delete process.env.VERCEL;
  delete process.env.CHATGPT_VM_URL;
  (verifyPersonalSessionToken as jest.Mock).mockResolvedValue({ jti: "owner" });
  runtime.inventashifChatGPT = {
    run: (fn: () => unknown) => fn(),
    access: mockAccess,
  };
});
afterEach(() => {
  delete runtime.inventashifChatGPT;
  process.env = env;
  global.fetch = realFetch;
});

it("only runs for an opted-in personal VM", async () => {
  const body = { action: "status" };
  process.env.VERCEL = "1";
  expect((await send(body)).status).toBe(404);
  delete process.env.VERCEL;
  process.env.NEXT_PUBLIC_CHATGPT_VM = "false";
  expect((await send(body)).status).toBe(404);
  process.env.NEXT_PUBLIC_CHATGPT_VM = "true";
  process.env.PERSONAL_MODE = process.env.NEXT_PUBLIC_PERSONAL_MODE = "false";
  expect((await send(body)).status).toBe(404);
});

it("requires same-origin and a valid personal session", async () => {
  const body = { action: "models", id };
  expect((await send(body, "https://other.example")).status).toBe(403);
  expect((await send(body, undefined, false)).status).toBe(401);
  (verifyPersonalSessionToken as jest.Mock).mockRejectedValueOnce(
    new Error("expired"),
  );
  expect((await send(body)).status).toBe(401);
  expect(mockAccess).not.toHaveBeenCalled();
});

it("returns only visible model labels and IDs", async () => {
  global.fetch = jest.fn().mockResolvedValue(
    Response.json({
      models: [
        { visibility: "list", slug: "one", display_name: "One" },
        { visibility: "hide", slug: "two", display_name: "Two" },
      ],
    }),
  );
  const response = await send({ action: "models", id });
  expect(response.headers.get("cache-control")).toContain("no-store");
  expect(await response.json()).toEqual({
    models: [{ slug: "one", name: "One" }],
  });
});

it("sends a text-only turn and waits for response.completed", async () => {
  const input = [{ role: "user", content: "Hello" }];
  const stream = [
    { type: "response.output_text.delta", delta: "Hi" },
    { type: "response.completed" },
  ]
    .map((event) => "data: " + JSON.stringify(event) + "\n\n")
    .join("");
  const api = jest.fn().mockResolvedValue(
    new Response(stream, {
      headers: { "content-type": "text/event-stream" },
    }),
  );
  global.fetch = api;
  const result = await send({
    action: "chat",
    model: "one",
    id,
    input,
    tools: [{}],
  });
  expect(await result.json()).toEqual({ text: "Hi" });
  expect(JSON.parse(api.mock.calls[0][1].body)).toEqual({
    model: "one",
    input,
    stream: true,
    store: false,
  });
});

it("forwards only a signed command to the configured VM without the owner cookie", async () => {
  process.env.VERCEL = "1";
  process.env.CHATGPT_VM_URL = "https://private.example/inventashif-chatgpt";
  const api = jest
    .fn()
    .mockResolvedValue(Response.json({ accounts: [], waiting: false }));
  global.fetch = api;
  const result = await send({ action: "status", unused: "ignore" });
  expect(result.status).toBe(200);
  expect(api.mock.calls[0][0].href).toBe(process.env.CHATGPT_VM_URL);
  expect(api.mock.calls[0][1].headers).toEqual({
    "Content-Type": "application/json",
    Authorization: "Bearer signed-request",
  });
  expect(api.mock.calls[0][1].body).toBe('{"action":"status"}');
});
