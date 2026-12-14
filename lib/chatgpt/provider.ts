/**
 * AI SDK provider backed by the connected ChatGPT plan account on the user's
 * private VM. The AI SDK still owns Agent streaming and tool execution. This
 * adapter only relays each Responses API request through the signed VM route.
 */
import { createOpenAI } from "@ai-sdk/openai";
import { isPersonalMode } from "@/lib/auth/personal-mode";
import { getChatGPTModelSelection } from "@/types/chat";

export type ChatGPTProviderConfig = {
  owner: string;
  accountId: string;
};

function getServiceUrl(): URL {
  const configured = process.env.CHATGPT_VM_URL;
  if (!configured) {
    throw new Error("The private ChatGPT service is not configured.");
  }
  const url = new URL(configured);
  if (url.protocol !== "https:" || url.pathname !== "/inventashif-chatgpt") {
    throw new Error("The private ChatGPT service is misconfigured.");
  }
  return url;
}

async function readRequestBody(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<string> {
  const body =
    init?.body ??
    (input instanceof Request ? await input.clone().text() : null);
  if (typeof body === "string") return body;
  if (body instanceof Uint8Array) return new TextDecoder().decode(body);
  throw new Error("The ChatGPT Agent request could not be read.");
}

export function createChatGPTProvider(config: ChatGPTProviderConfig) {
  return (modelKey: string) => {
    const selection = getChatGPTModelSelection(modelKey);
    if (!selection || selection.accountId !== config.accountId) {
      throw new Error("Choose a connected ChatGPT account and model again.");
    }
    const client = createOpenAI({
      name: "chatgpt-plan",
      // The OpenAI key placeholder is never forwarded. Access stays in the VM.
      apiKey: "personal-vm-relay",
      baseURL: "https://api.openai.com/v1",
      fetch: async (input, init) => {
        const endpoint = new URL(
          input instanceof Request ? input.url : input.toString(),
        );
        if (
          endpoint.origin !== "https://api.openai.com" ||
          endpoint.pathname !== "/v1/responses" ||
          (init?.method && init.method.toUpperCase() !== "POST")
        ) {
          throw new Error(
            "The ChatGPT Agent requested an unsupported endpoint.",
          );
        }

        const request = JSON.parse(
          await readRequestBody(input, init),
        ) as Record<string, unknown> & { model?: unknown };
        if (request.model !== selection.modelId) {
          throw new Error(
            "The selected ChatGPT model changed. Choose it again.",
          );
        }
        const relayBody = JSON.stringify({
          action: "agent",
          id: selection.accountId,
          model: selection.modelId,
          request,
        });
        if (!process.env.CHATGPT_VM_URL) {
          if (!isPersonalMode() || process.env.VERCEL) {
            throw new Error("The private ChatGPT service is not configured.");
          }
          const [{ getChatGPTAccounts }, { handleCommand }] = await Promise.all(
            [import("@/lib/chatgpt/runtime"), import("@/lib/chatgpt/handle")],
          );
          return handleCommand(
            getChatGPTAccounts(),
            config.owner,
            {
              action: "agent",
              id: selection.accountId,
              model: selection.modelId,
              request,
            },
            init?.signal ?? new AbortController().signal,
          );
        }
        const { signChatGPTCommand } = await import("@/lib/auth/personal-jwt");
        const proof = await signChatGPTCommand(config.owner, relayBody);
        return fetch(getServiceUrl(), {
          method: "POST",
          cache: "no-store",
          redirect: "error",
          signal: init?.signal,
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + proof,
          },
          body: relayBody,
        });
      },
    });
    return client.responses(
      selection.modelId as Parameters<typeof client.responses>[0],
    );
  };
}
