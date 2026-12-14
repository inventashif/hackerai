"use client";

import { useState, useRef } from "react";
import { useOnlineStatus } from "@/app/hooks/useOnlineStatus";
import { useDataStreamState } from "./DataStreamProvider";
import type { ChatStatus } from "@/types";

interface ReplyActivityProps {
  status: ChatStatus;
  loading: boolean;
  approval: boolean;
  stopState: "pending" | "stopped" | "failed" | null;
  hasActiveStream: boolean;
  finishReason?: string;
  lastRole?: string;
  onResume: () => Promise<void> | void;
}

export function ReplyActivity({
  status,
  loading,
  approval,
  stopState,
  hasActiveStream,
  finishReason,
  lastRole,
  onResume,
}: ReplyActivityProps) {
  const online = useOnlineStatus();
  const { isAutoResuming, isAutoContinuing } = useDataStreamState();
  const [retrying, setRetrying] = useState(false);
  const pending = useRef(false);
  const reconnecting = retrying || isAutoResuming;
  const canResume =
    online &&
    hasActiveStream &&
    status === "error" &&
    !stopState &&
    !loading &&
    !approval &&
    !reconnecting &&
    !isAutoContinuing;

  async function reconnect() {
    if (!canResume || pending.current) return;
    pending.current = true;
    setRetrying(true);
    try {
      await onResume();
    } catch {
      // The existing message error UI owns detailed recovery instructions.
    } finally {
      pending.current = false;
      setRetrying(false);
    }
  }

  function label() {
    if (!online) return "Offline";
    if (loading) return "Loading conversation…";
    if (stopState === "pending") return "Stopping…";
    if (stopState === "failed") return "Stop unconfirmed";
    if (approval) return "Waiting for approval";
    if (reconnecting) return "Reconnecting…";
    if (status === "submitted") return "Sending…";
    if (status === "streaming") return "Replying…";
    if (stopState === "stopped") return "Stopped";
    if (status === "error") return "Reply interrupted";
    if (isAutoContinuing) return "Continuing…";
    if (hasActiveStream) return "In progress";
    if (finishReason === "timeout") return "Reply timed out";
    if (finishReason === "error" || finishReason === "length")
      return "Reply incomplete";
    if (lastRole === "assistant" && (!finishReason || finishReason === "stop"))
      return "Reply complete";
    return "";
  }

  return (
    <div className="flex min-w-0 items-center gap-2 text-xs font-normal text-muted-foreground">
      <span role="status" className="truncate">
        {label()}
      </span>
      {canResume && (
        <button
          type="button"
          className="rounded px-1 text-link underline underline-offset-2"
          onClick={reconnect}
        >
          Reconnect
        </button>
      )}
    </div>
  );
}
