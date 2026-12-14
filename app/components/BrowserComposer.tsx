"use client";

import { useState } from "react";
import { ArrowUp, Square, PanelsTopLeft } from "lucide-react";
import { useGlobalState } from "@/app/contexts/GlobalState";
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
  const [error, setError] = useState("");
  const { subscription, selectedModel, setSelectedModel } = useGlobalState();
  return (
    <form
      className="chat-input-glass-surface mx-auto mb-[max(0.75rem,env(safe-area-inset-bottom))] w-[calc(100%-2rem)] max-w-3xl rounded-[22px] border p-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (panel.busy) return;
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
        <PanelsTopLeft size={15} aria-hidden /> Browser connected
        <button
          type="button"
          className="ml-auto rounded px-1 py-1 text-muted-foreground hover:bg-muted"
          onClick={() => panel.disconnect()}
        >
          Disconnect
        </button>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        Messages and shared excerpts go to the selected model. IVT Sandbox is
        off.
      </p>
      <textarea
        aria-label="Message in browser chat"
        placeholder="Ask about shared content…"
        rows={2}
        maxLength={16000}
        className="my-2 block w-full resize-y rounded-md bg-transparent p-2 text-base focus-visible:outline-2 focus-visible:outline-ring"
        value={text}
        onChange={(e) => setText(e.target.value)}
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
