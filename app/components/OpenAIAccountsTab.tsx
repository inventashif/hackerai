"use client";

import { useEffect, useState } from "react";
import { Check, ExternalLink, LoaderCircle, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  TextChat,
  Unavailable,
  request,
  message,
  type Status,
  type Account,
} from "./ChatGPTTextChat";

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
          Connect a personal or work account, then select its models in Agent
          mode to analyze reports with your ChatGPT plan. Each account uses its
          own allowance. Your VM saves your email and registration IDs. After a
          server restart, sign in again.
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
