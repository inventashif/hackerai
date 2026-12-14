"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PanelsTopLeft, Settings2 } from "lucide-react";
import type { useBrowserPanel } from "../hooks/useBrowserPanel";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

export function BrowserControl({
  panel,
  disabled,
  email,
}: {
  panel: ReturnType<typeof useBrowserPanel>;
  disabled: boolean;
  email: string;
}) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/browser/session", {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((r) => r.json())
      .then((data) => setEnabled(data.enabled === true))
      .catch(() => {});
    return () => controller.abort();
  }, [email]);
  if (!enabled && !panel.connected) return null;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="glass-control flex min-h-9 items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <PanelsTopLeft size={16} aria-hidden />
          {panel.connected ? (
            <span className="text-[var(--link-color)]">Chrome paired</span>
          ) : (
            "Browser"
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[min(20rem,calc(100vw-2rem))] space-y-3 rounded-2xl p-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Inventashif Browser</h2>
          <Link
            href="/browser"
            aria-label="Manage connected browsers"
            className="rounded-md p-1 hover:bg-muted"
          >
            <Settings2 size={18} />
          </Link>
        </div>
        <p className="break-words text-sm">
          Signed in as <strong>{email}</strong>
        </p>
        <p className="text-sm text-muted-foreground">
          {panel.connected
            ? "Keep this chat open. Use the Chrome panel to share excerpts or type “open example.org” here to review a link."
            : disabled
              ? "Finish your current task or open a chat outside a project to connect."
              : "Pair this Chrome profile and share recent messages from this chat with the side panel. Browser replies use your selected model without a sandbox."}
        </p>
        <button
          type="button"
          className="w-full rounded-lg bg-action px-3 py-2 text-sm font-medium text-on-action hover:opacity-90 disabled:opacity-50"
          disabled={
            panel.linking || (!panel.connected && (panel.busy || disabled))
          }
          onClick={() =>
            panel.connected ? panel.disconnect() : panel.connect()
          }
        >
          {panel.connected
            ? "Disconnect chat"
            : panel.linking
              ? "Connecting…"
              : "Connect this chat"}
        </button>
        <p role="status" className="text-sm text-muted-foreground">
          {panel.notice}
        </p>
        <Link
          href="/browser"
          className="inline-block text-sm text-[var(--link-color)] underline underline-offset-4"
        >
          Install or manage browsers
        </Link>
      </PopoverContent>
    </Popover>
  );
}
