import { createOpenAI } from "@ai-sdk/openai";

export const SUBQ_MODEL_KEY = "subq-savant-1.4";
export const SUBQ_BASE_URL = "https://api.subq.ai/v1";

export function getSubqApiKey(): string | undefined {
  return process.env.SUBQ_API_KEY?.trim() || undefined;
}

const subq = createOpenAI({
  name: "subq",
  baseURL: SUBQ_BASE_URL,
  apiKey: getSubqApiKey() ?? "missing-subq-api-key",
});

export function createSubqModel() {
  return subq.chat(SUBQ_MODEL_KEY);
}
