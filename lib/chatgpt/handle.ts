import OpenAI from "openai";
import { z } from "zod";
import { AccountError, type ChatGPTAccounts } from "./accounts";
import type { command } from "./command";

const json = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const baseURL = "https://api.openai.com/v1";

// Only fixed error categories leave this process. Provider messages can
// contain user text, so never log or forward them.
function providerFailure(
  status?: number,
  code?: string | null,
  param?: string | null,
  requestId?: string | null,
) {
  const category =
    code &&
    /^(?:subscription_sharing_[a-z_]+|chatpass_v2_[a-z_]+|model_not_found|context_length_exceeded|rate_limit_exceeded|invalid_request_error|server_error|stream_incomplete|invalid_catalog|timeout|connection_error)$/.test(
      code,
    )
      ? code
      : undefined;
  const field =
    param &&
    /^(model|instructions|input|store|stream|tools)(?:[.[]|$)/.test(param)
      ? param.split(/[.[]/)[0]
      : undefined;
  const reference =
    requestId && /^req_[a-zA-Z0-9_-]{1,96}$/.test(requestId)
      ? requestId
      : undefined;
  console.warn(
    JSON.stringify({
      event: "chatgpt_provider_failure",
      status,
      category,
      field,
      reference,
    }),
  );
  let message = "ChatGPT couldn’t finish the response. Please try again.";
  if (
    status === 429 ||
    category === "subscription_sharing_usage_limit_exceeded"
  )
    message = "ChatGPT usage limit reached. Check your plan and app limits.";
  else if (status === 401)
    message =
      "OpenAI couldn’t verify plan access. Reconnect the selected ChatGPT account.";
  else if (category === "subscription_sharing_user_not_eligible")
    message =
      "This account or workspace isn’t eligible for ChatGPT plan sharing.";
  else if (status === 403)
    message =
      "OpenAI denied this request. Check plan sharing and workspace permissions.";
  else if (category === "context_length_exceeded")
    message = "This conversation is too long. Start a new text chat.";
  else if (
    status === 404 ||
    field === "model" ||
    category === "model_not_found"
  )
    message =
      "This model isn’t available for your ChatGPT account. Choose another model.";
  else if (status === 400 || status === 422)
    message =
      "OpenAI rejected " +
      (field ? "the " + field + " field" : "this request") +
      ". Try another model.";
  else if (status === 503 || status === 504 || category === "connection_error")
    message =
      "ChatGPT is temporarily unavailable. Your account is still connected. Try again shortly.";
  else if (category === "invalid_catalog")
    message =
      "ChatGPT returned an unreadable model list. Try loading it again.";
  const details = [status, category].filter(Boolean).join(" · ");
  return json(
    {
      error: message + (details ? " (" + details + ")" : ""),
      providerStatus: status,
      code: category,
      requestId: reference,
    },
    status && status >= 400 && status <= 599 ? status : 502,
  );
}

const modelEntry = z.object({
  slug: z.string().min(1).max(160),
  display_name: z.string().nullish(),
  visibility: z.literal("list"),
});

export async function handleCommand(
  accounts: ChatGPTAccounts,
  owner: string,
  body: z.infer<typeof command>,
  signal: AbortSignal,
) {
  try {
    if (body.action === "agent") {
      const access = await accounts.run(() =>
        accounts.accessConnected(body.id),
      );
      if (body.request.model !== body.model)
        return providerFailure(400, "invalid_request_error", "model");
      const upstream = await fetch(baseURL + "/responses", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + access,
          "Content-Type": "application/json",
          Accept: "text/event-stream",
        },
        body: JSON.stringify({
          ...body.request,
          model: body.model,
          store: false,
          stream: true,
        }),
        cache: "no-store",
        redirect: "error",
        signal,
      });
      return upstream;
    }

    if (body.action === "models" || body.action === "chat") {
      const access = await accounts.run(() => accounts.access(body.id));
      if (body.action === "models") {
        const response = await fetch(baseURL + "/models", {
          headers: { Authorization: "Bearer " + access },
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(15000),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok)
          return providerFailure(
            response.status,
            data?.error?.code,
            data?.error?.param,
            response.headers.get("x-request-id"),
          );
        if (!Array.isArray(data?.models))
          return providerFailure(undefined, "invalid_catalog");
        const models = [];
        for (const item of data.models) {
          const parsed = modelEntry.safeParse(item);
          if (parsed.success) {
            const { slug, display_name } = parsed.data;
            models.push({ slug, name: display_name?.trim() || slug });
          }
        }
        return json({ models });
      }
      // Text conversations stay separate from agent workflows, tools and history.
      const client = new OpenAI({
        apiKey: access,
        baseURL,
        organization: null,
        project: null,
        maxRetries: 0,
        timeout: 120000,
        logLevel: "off",
        fetchOptions: { redirect: "error" },
      });
      const { data: events, request_id } = await client.responses
        .create(
          {
            model: body.model,
            instructions: "Answer the user directly in a text conversation.",
            input: body.input,
            store: false,
            stream: true,
          },
          { signal, headers: { Accept: "text/event-stream" } },
        )
        .withResponse();
      let text = "";
      for await (const event of events) {
        if (
          event.type === "response.output_text.delta" ||
          event.type === "response.refusal.delta"
        )
          text += event.delta;
        if (event.type === "response.completed") {
          if (!text) {
            for (const item of event.response?.output ?? []) {
              if (item.type !== "message") continue;
              for (const part of item.content)
                text += part.type === "output_text" ? part.text : part.refusal;
            }
          }
          if (text) return json({ text });
          break;
        }
        if (event.type === "response.failed")
          return providerFailure(
            undefined,
            event.response.error?.code,
            null,
            request_id,
          );
        if (event.type === "error")
          return providerFailure(
            undefined,
            event.code,
            event.param,
            request_id,
          );
      }
      return providerFailure(undefined, "stream_incomplete", null, request_id);
    }
    return await accounts.run(async () => {
      let url: string | undefined;
      let warning: string | undefined;
      switch (body.action) {
        case "begin":
          url = await accounts.begin(owner, body.id);
          break;
        case "finish":
          await accounts.finish(owner);
          break;
        case "cancel":
          accounts.cancel(owner);
          break;
        case "switch":
          await accounts.activate(body.id);
          break;
        case "disconnect":
          if (!(await accounts.disconnect(body.id)))
            warning =
              "Removed from this VM. Revocation wasn’t confirmed. Check Login connections in ChatGPT settings.";
          break;
      }
      return json({ ...accounts.view(owner), url, warning });
    });
  } catch (error) {
    if (error instanceof AccountError)
      return json({ error: error.message }, 400);
    if (
      error instanceof OpenAI.APIConnectionTimeoutError ||
      (error instanceof Error && error.name === "TimeoutError")
    )
      return providerFailure(504, "timeout");
    if (error instanceof OpenAI.APIConnectionError)
      return providerFailure(503, "connection_error");
    if (error instanceof OpenAI.APIError)
      return providerFailure(
        error.status,
        error.code,
        error.param,
        error.requestID,
      );
    if (
      body.action === "agent" ||
      body.action === "chat" ||
      body.action === "models"
    )
      return providerFailure();
    return json(
      {
        error:
          "Couldn’t finish connecting the ChatGPT account. Please try again.",
      },
      502,
    );
  }
}
