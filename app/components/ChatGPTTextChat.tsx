"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Account = {
  id: string;
  label: string;
  connected: boolean;
  active: boolean;
  permitted: boolean;
};
export type Status = {
  accounts: Account[];
  waiting: boolean;
  url?: string;
  warning?: string;
};
export type Model = { slug: string; name: string };
type Message = { role: "assistant" | "user"; content: string };

export class Unavailable extends Error {
  constructor() {
    super(
      "The account service is temporarily unavailable. Refresh this page and try again.",
    );
  }
}

export async function request<T>(
  action: string,
  fields = {},
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch("/api/chatgpt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...fields }),
    signal,
  });
  if (
    response.redirected ||
    (response.status === 401 &&
      !response.headers.get("content-type")?.includes("application/json"))
  )
    throw new Error(
      "Sign in to Inventashif AI again, then reopen OpenAI Accounts.",
    );
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Unavailable();
  const data = await response.json().catch(() => null);
  if (!data || typeof data !== "object") throw new Unavailable();
  if (response.status === 401 && data.providerStatus !== 401)
    throw new Error(
      "Sign in to Inventashif AI again, then reopen OpenAI Accounts.",
    );
  if (!response.ok)
    throw new Error(
      typeof data.error === "string" ? data.error : "ChatGPT request failed.",
    );
  if (
    action !== "chat" &&
    action !== "models" &&
    (!Array.isArray(data.accounts) || typeof data.waiting !== "boolean")
  )
    throw new Unavailable();
  return data;
}

export function message(error: unknown) {
  return error instanceof Error ? error.message : "Couldn’t reach the VM.";
}

export type ChatGPTSelection = {
  id: string;
  label: string;
  models: Model[];
  model: string;
};

export function useChatGPTChoices(enabled: boolean) {
  const [catalog, setCatalog] = useState<{
    account?: Account;
    models: Model[];
    error?: string;
  }>();
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      const status = await request<Status>("status", {}, signal);
      const account = status.accounts.find(
        (item) => item.active && item.connected && item.permitted,
      );
      if (!account) return { models: [] };
      const { models } = await request<{ models: Model[] }>(
        "models",
        { id: account.id },
        signal,
      );
      return { account, models };
    }
    load()
      .then((result) => {
        if (!signal.aborted) setCatalog(result);
      })
      .catch((error) => {
        if (!signal.aborted) setCatalog({ models: [], error: message(error) });
      });
    return () => controller.abort();
  }, [enabled]);
  return catalog;
}

export function TextChat({
  id,
  selection,
}: {
  id: string;
  selection?: ChatGPTSelection;
}) {
  const [models, setModels] = useState<Model[]>(selection?.models ?? []);
  const [model, setModel] = useState(selection?.model ?? "");
  const [history, setHistory] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pendingChat = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    if (!selection)
      request<{ models: Model[] }>("models", { id }, controller.signal)
        .then(({ models }) => {
          setModels(models);
          setModel(models[0]?.slug ?? "");
          if (!models.length) setError("No models available for this account.");
        })
        .catch((error) => {
          if (!controller.signal.aborted) setError(message(error));
        });
    return () => {
      controller.abort();
      pendingChat.current?.abort();
    };
  }, [id, selection]);

  async function send() {
    pendingChat.current = new AbortController();
    const messages: Message[] = [
      ...history,
      { role: "user", content: input.trim() },
    ];
    setBusy(true);
    setError("");
    try {
      const { text } = await request<{ text: string }>(
        "chat",
        {
          id,
          model,
          input: messages,
        },
        pendingChat.current.signal,
      );
      setHistory([...messages, { role: "assistant", content: text }]);
      setInput("");
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-3 border-t pt-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-medium">Temporary text chat</h4>
        <select
          aria-label="ChatGPT model"
          value={model}
          disabled={!model || busy}
          className="max-w-[55%] rounded-lg border bg-background p-2"
          onChange={(event) => {
            setModel(event.target.value);
            setError("");
          }}
        >
          {!model && (
            <option value="">
              {error ? "Unavailable" : "Loading models…"}
            </option>
          )}
          {models.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <p className="text-muted-foreground">
        Messages go to OpenAI. This chat has no tools and clears when you close
        it.
      </p>
      {history.map((item, index) => (
        <div key={index} className="whitespace-pre-wrap break-words">
          <span className="block text-xs font-medium text-muted-foreground">
            {item.role === "user" ? "You" : "ChatGPT"}
          </span>
          {item.content}
        </div>
      ))}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <textarea
        className="w-full rounded-xl border bg-background p-3"
        aria-label="Message"
        placeholder="Message ChatGPT"
        disabled={busy}
        rows={3}
        maxLength={64000}
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
      <div className="flex justify-end gap-2">
        {history.length > 0 && (
          <Button
            disabled={busy}
            variant="ghost"
            onClick={() => {
              setHistory([]);
              setError("");
            }}
          >
            Clear chat
          </Button>
        )}
        <Button disabled={busy || !model || !input.trim()} onClick={send}>
          {busy ? <LoaderCircle className="animate-spin" /> : <Send />} Send
        </Button>
      </div>
    </div>
  );
}
