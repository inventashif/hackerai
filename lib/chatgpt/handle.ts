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

export async function handleCommand(
  accounts: ChatGPTAccounts,
  owner: string,
  body: z.infer<typeof command>,
  signal: AbortSignal,
) {
  try {
    if (body.action === "models" || body.action === "chat") {
      const access = await accounts.run(() => accounts.access(body.id));
      if (body.action === "models") {
        const response = await fetch(baseURL + "/models", {
          headers: { Authorization: "Bearer " + access },
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok)
          throw new AccountError(
            "Couldn’t load models. Check plan access or sign in again.",
          );
        const { models } = z
          .object({
            models: z.array(
              z.object({
                slug: z.string(),
                display_name: z.string(),
                visibility: z.string(),
              }),
            ),
          })
          .parse(await response.json());
        return json({
          models: models
            .filter((m) => m.visibility === "list")
            .map((m) => ({ slug: m.slug, name: m.display_name })),
        });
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
      const events = await client.responses.create(
        {
          model: body.model,
          input: body.input,
          store: false,
          stream: true,
        },
        { signal: signal },
      );
      let text = "";
      for await (const event of events) {
        if (event.type === "response.output_text.delta") text += event.delta;
        if (event.type === "response.completed" && text) return json({ text });
        if (event.type === "response.failed") break;
      }
      throw new AccountError(
        "ChatGPT didn’t complete the response. Please try again.",
      );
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
    if (error instanceof OpenAI.APIError && error.status === 429)
      return json(
        { error: "ChatGPT usage limit reached. Check your plan usage." },
        429,
      );
    return json(
      {
        error:
          "Couldn’t complete the ChatGPT request. Check the VM connection and sign in again.",
      },
      502,
    );
  }
}
