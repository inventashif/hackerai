import { homedir } from "node:os";
import { join } from "node:path";
import { ChatGPTAccounts } from "./accounts";

const runtime = globalThis as typeof globalThis & {
  inventashifChatGPT?: ChatGPTAccounts;
};

export function getChatGPTAccounts(): ChatGPTAccounts {
  return (runtime.inventashifChatGPT ??= new ChatGPTAccounts(
    join(homedir(), ".config", "inventashif", "chatgpt"),
  ));
}
