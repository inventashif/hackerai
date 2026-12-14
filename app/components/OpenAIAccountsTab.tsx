"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ExternalLink, LoaderCircle, Send, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";

type Account = {
  id: string;
  label: string;
  connected: boolean;
  active: boolean;
  permitted: boolean;
};
type Status = {
  accounts: Account[];
  waiting: boolean;
  url?: string;
  warning?: string;
};
type Model = { slug: string; name: string };
type Message = { role: "assistant" | "user"; content: string };

class Unavailable extends Error {
  constructor() {
    super(
      "The account service is temporarily unavailable. Refresh this page and try again.",
    );
  }
}

async function request<T>(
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
  if (response.status === 401 || response.redirected)
    throw new Error(
      "Sign in to Inventashif AI again, then reopen OpenAI Accounts.",
    );
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Unavailable();
  const data = await response.json().catch(() => null);
  if (!data || typeof data !== "object") throw new Unavailable();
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

function message(error: unknown) {
  return error instanceof Error ? error.message : "Couldn’t reach the VM.";
}

export function OpenAIAccountsTab() {
  const [status, setStatus] = useState<Status>();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [revision, setRevision] = useState(0);
  const active = status?.accounts.find((account) => account.active);
  const waiting = status?.waiting;
  const disabled = busy || waiting;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer: ReturnType<typeof setTimeout>;
    async function update(action: "status" | "finish", retries = 0) {
      try {
        const next = await request<Status>(action, {}, signal);
        if (signal.aborted) return;
        if (!next.waiting || action === "status") {
          setStatus((current) =>
            next.waiting ? { ...next, url: current?.url } : next,
          );
        }
        if (next.waiting) timer = setTimeout(() => update("finish"), 2000);
      } catch (error) {
        if (signal.aborted) return;
        // After a deployment interruption, check the existing sign-in.
        // Never repeat the connect action or resend a chat message.
        if (
          (error instanceof Unavailable || error instanceof TypeError) &&
          retries < 3
        ) {
          timer = setTimeout(
            () => update("status", retries + 1),
            1500 * (retries + 1),
          );
          return;
        }
        setNotice(message(error));
        setStatus(
          (current) =>
            current && { ...current, waiting: false, url: undefined },
        );
      }
    }
    void update("status");
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [revision]);

  async function manage(
    action: "switch" | "begin" | "cancel" | "disconnect",
    account?: Account,
  ) {
    if (
      action === "disconnect" &&
      !window.confirm("Disconnect " + account?.label + " from this VM?")
    )
      return;
    const tab =
      action === "begin" ? window.open("about:blank", "_blank") : null;
    if (tab) {
      tab.opener = null;
      tab.document.title = "Inventashif AI";
      tab.document.body.textContent = "Opening ChatGPT sign-in…";
    }
    setNotice("");
    setBusy(true);
    try {
      const next = await request<Status>(action, { id: account?.id });
      if (next.url) {
        const auth = new URL(next.url);
        if (
          auth.origin !== "https://auth.openai.com" ||
          auth.pathname !== "/api/accounts/authorize"
        )
          throw new Error("Unexpected ChatGPT sign-in address.");
        if (tab && !tab.closed) tab.location.replace(auth.href);
      }
      setStatus(next);
      setNotice(next.warning ?? "");
      setRevision((value) => value + 1);
    } catch (error) {
      tab?.close();
      setNotice(message(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="space-y-5 text-sm ph-no-capture ph-mask"
      data-ph-no-capture
      data-dd-privacy="hidden"
    >
      <div className="space-y-2">
        <h4 className="font-medium">Use your ChatGPT plan</h4>
        <p className="text-muted-foreground">
          Connect a personal or work account for text chats here. Each account
          uses its own allowance. Your VM saves your email and registration IDs.
          After a server restart, sign in again.
        </p>
        <details className="text-muted-foreground">
          <summary className="cursor-pointer text-foreground">
            Signing in from another computer?
          </summary>
          <p className="my-2">
            If this computer has no sign-in tunnel, start one here before
            connecting. Replace user@host with your VM’s SSH destination.
          </p>
          <code className="block break-all rounded-md bg-muted p-2 text-xs">
            ssh -N -o ExitOnForwardFailure=yes -L
            127.0.0.1:14855:127.0.0.1:14855 user@host
          </code>
        </details>
      </div>
      {status?.accounts.map((account) => (
        <div
          key={account.id}
          className="flex flex-wrap items-center gap-2 rounded-xl border p-3"
        >
          <div className="min-w-0 flex-1 basis-48">
            <div className="break-all font-medium">{account.label}</div>
            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              {account.active && (
                <>
                  <Check className="size-3.5 text-emerald-600" />
                  Active ·{" "}
                </>
              )}
              {!account.connected
                ? "Sign in again"
                : account.permitted
                  ? "Plan connected"
                  : "Plan access off"}
            </div>
          </div>
          {account.connected && !account.active && (
            <Button
              variant="outline"
              size="sm"
              disabled={disabled}
              onClick={() => manage("switch", account)}
            >
              Switch
            </Button>
          )}
          {(!account.connected || account.active || !account.permitted) && (
            <Button
              variant="outline"
              size="sm"
              disabled={disabled}
              onClick={() => manage("begin", account)}
            >
              {account.connected ? "Reconnect" : "Sign in"}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={"Disconnect " + account.label}
            title="Disconnect"
            disabled={disabled}
            onClick={() => manage("disconnect", account)}
          >
            <Unplug />
          </Button>
        </div>
      ))}
      {notice && (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-2 text-destructive"
        >
          {notice}
          <Button
            variant="outline"
            size="sm"
            className="text-foreground"
            disabled={busy}
            onClick={() => {
              setNotice("");
              setRevision((value) => value + 1);
            }}
          >
            Check status
          </Button>
        </div>
      )}
      {waiting ? (
        <div role="status" className="flex flex-wrap items-center gap-2">
          <LoaderCircle className="size-4 animate-spin" /> Finish signing in
          with OpenAI. This link expires in five minutes.
          {status?.url && (
            <a
              href={status.url}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Open sign-in link
            </a>
          )}
          <Button
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => manage("cancel")}
          >
            Cancel
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button disabled={busy} onClick={() => manage("begin")}>
            {status?.accounts.length
              ? "Add ChatGPT account"
              : "Continue with ChatGPT"}{" "}
            <ExternalLink />
          </Button>
          <a
            href="https://chatgpt.com/settings/usage"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-muted-foreground hover:underline"
          >
            Check usage <ExternalLink className="size-3.5" />
          </a>
        </div>
      )}
      {active && !active.permitted && (
        <p>
          Reconnect and allow plan usage to chat. Your workspace administrator
          may need to enable access.
        </p>
      )}
      {active?.permitted && !waiting && (
        <TextChat key={active.id + revision} id={active.id} />
      )}
    </div>
  );
}

function TextChat({ id }: { id: string }) {
  const [models, setModels] = useState<Model[]>([]);
  const [model, setModel] = useState("");
  const [history, setHistory] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pendingChat = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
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
  }, [id]);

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
          onChange={(event) => setModel(event.target.value)}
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
        This chat sends text to OpenAI. It clears when you close the panel or
        change accounts.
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
