"use client";

import { useRef, useState } from "react";
import { ArrowUp, Square, PanelsTopLeft } from "lucide-react";
import { useGlobalState } from "@/app/contexts/GlobalState";
import {
  browserCommand,
  connectionSummary,
  addressHint,
} from "@/packages/inventashif-browser/commands";
import { ModelSelector } from "./ModelSelector";
import type { useBrowserPanel } from "@/app/hooks/useBrowserPanel";

export function BrowserComposer({
  panel,
  stop,
}: {
  panel: ReturnType<typeof useBrowserPanel>;
  stop: () => Promise<boolean>;
}) {
  const [text, setText] = useState("");
  const [showStatus, setShowStatus] = useState(false);
  const [destination, setDestination] = useState("");
  const review = useRef<HTMLDialogElement>(null);
  function check() {
    setShowStatus(true);
    setError("");
    panel.checkConnection();
  }
  const [error, setError] = useState("");
  const { subscription, selectedModel, setSelectedModel } = useGlobalState();
  return (
    <form
      className="chat-input-glass-surface mx-auto mb-[max(0.75rem,env(safe-area-inset-bottom))] w-[calc(100%-2rem)] max-w-3xl rounded-[22px] border p-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (panel.busy) return;
        const command = browserCommand(text, showStatus);
        if (command?.kind === "status") {
          setText("");
          check();
          return;
        }
        setShowStatus(false);
        if (command?.kind === "open") {
          if (!command.url) return setError(addressHint);
          setError("");
          setDestination(command.url);
          review.current?.showModal();
          return;
        }
        if (await panel.send(text)) {
          setText("");
          setError("");
        } else
          setError(
            "Could not send. Check the browser connection and try again.",
          );
      }}
    >
      <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--link-color)]">
        <PanelsTopLeft size={15} aria-hidden /> Chrome paired
        <button
          type="button"
          className="rounded px-1 py-1 underline underline-offset-2 hover:bg-muted"
          onClick={check}
          disabled={panel.checking}
        >
          Check connection
        </button>
        <button
          type="button"
          className="ml-auto rounded px-1 py-1 text-muted-foreground hover:bg-muted"
          onClick={() => panel.disconnect()}
        >
          Disconnect
        </button>
      </div>
      <p
        role="status"
        className="mt-1 text-xs leading-relaxed text-muted-foreground"
      >
        {showStatus
          ? panel.checking
            ? "Checking Chrome…"
            : connectionSummary
          : "The model sees this chat and excerpts you share in Chrome. IVT Sandbox is off."}
      </p>
      <dialog
        ref={review}
        aria-labelledby="browser-destination-heading"
        className="fixed inset-0 m-auto w-[min(26rem,90vw)] rounded-2xl border bg-popover p-5 text-popover-foreground shadow-xl backdrop:bg-black/50"
        onClose={() => setDestination("")}
      >
        <h2 id="browser-destination-heading" className="font-semibold">
          Open this website?
        </h2>
        <p
          dir="ltr"
          className="my-3 max-h-36 overflow-auto rounded-lg bg-muted p-3 text-sm [overflow-wrap:anywhere]"
        >
          {destination}
        </p>
        <p className="mb-4 text-sm text-muted-foreground">
          Opening the site won’t share its contents with the chat.
        </p>
        <div className="flex flex-wrap justify-end gap-2 text-sm">
          <button
            type="button"
            className="rounded-lg border px-3 py-2"
            onClick={() => review.current?.close()}
          >
            Cancel
          </button>
          <a
            href={destination || undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-action px-3 py-2 font-medium text-on-action"
            onClick={() => {
              setText("");
              review.current?.close();
            }}
          >
            Open in new tab
          </a>
        </div>
      </dialog>
      <textarea
        aria-label="Message in browser chat"
        placeholder="Ask about excerpts or type “open example.org”…"
        rows={2}
        maxLength={16000}
        className="my-2 block w-full resize-y rounded-md bg-transparent p-2 text-base focus-visible:outline-2 focus-visible:outline-ring"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setError("");
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (text.trim() && !panel.busy)
              e.currentTarget.form?.requestSubmit();
          }
        }}
      />
      <div className="flex items-center justify-between gap-2">
        <ModelSelector
          value={selectedModel}
          onChange={setSelectedModel}
          mode={subscription === "free" ? "ask" : "agent"}
        />
        {panel.busy ? (
          <button
            type="button"
            aria-label="Stop response"
            className="rounded-full border p-2"
            onClick={() => void stop()}
          >
            <Square size={18} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!text.trim()}
            aria-label="Send message"
            className="rounded-full bg-action p-2.5 text-on-action hover:opacity-90 disabled:opacity-40"
          >
            <ArrowUp size={18} />
          </button>
        )}
      </div>
      {selectedModel === "hackerai-max" &&
        (subscription === "pro" || subscription === "pro-plus") && (
          <p role="status" className="mt-1 text-xs text-muted-foreground">
            Max is billed separately through Extra Usage on this plan.
          </p>
        )}
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
