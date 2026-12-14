"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/types/chat";
import {
  PANEL_EXTENSION_ID,
  PANEL_PROTOCOL,
  PANEL_CONTEXT_LIMIT,
} from "@/lib/browser-bridge/protocol";
import { useLatestRef } from "./useLatestRef";

type PortMessage = Record<string, unknown>;
type Port = {
  postMessage(message: PortMessage): void;
  disconnect(): void;
  onMessage: { addListener(fn: (message: PortMessage) => void): void };
  onDisconnect: { addListener(fn: () => void): void };
};
type Runtime = {
  connect(id: string, options: { name: string }): Port;
  lastError?: unknown;
};
type Options = {
  chatId: string;
  userId?: string;
  title?: string | null;
  messages: ChatMessage[];
  model: string;
  status: string;
  blocked: boolean;
  send: (text: string, grant: string) => Promise<void>;
  stop: () => Promise<boolean>;
};

function transcript(messages: ChatMessage[]) {
  return messages
    .slice(-24)
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({
      id: m.id,
      role: m.role,
      text: m.parts
        .filter((p) => p.type === "text")
        .map((p) => p.text)
        .join("\n")
        .slice(-PANEL_CONTEXT_LIMIT),
    }));
}

export function useBrowserPanel(options: Options) {
  const latest = useLatestRef(options);
  const { chatId, userId, model, title, status, messages, blocked } = options;
  const [phase, setPhase] = useState<"off" | "linking" | "ready">("off");
  const [checking, setChecking] = useState(false);
  const [notice, setNotice] = useState("");
  const port = useRef<Port | null>(null);
  const proof = useRef({ grant: "", expires: 0 });
  const submitting = useRef(false);
  const busy = status === "submitted" || status === "streaming";

  function checkConnection() {
    if (checking) return;
    if (!port.current || proof.current.expires <= Date.now())
      return disconnect("Session expired. Reconnect this chat.");
    try {
      setChecking(true);
      port.current.postMessage({ type: "refresh" });
    } catch {
      disconnect("Connection lost. Reconnect this chat.");
    }
  }

  function disconnect(reason = "") {
    const active = port.current;
    port.current = null;
    proof.current = { grant: "", expires: 0 };
    active?.disconnect();
    setChecking(false);
    setNotice(reason);
    setPhase("off");
  }

  useEffect(() => {
    return () => {
      const active = port.current;
      port.current = null;
      active?.disconnect();
      proof.current = { grant: "", expires: 0 };
      setPhase("off");
      setNotice("");
    };
  }, [chatId, userId]);

  useEffect(() => {
    if (phase !== "ready") return;
    const link = port.current;
    function refresh() {
      if (link && port.current === link) link.postMessage({ type: "refresh" });
    }
    const timer = setInterval(refresh, 20000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [phase]);

  const nextUpdate = useRef(0);
  useEffect(() => {
    if (phase !== "ready") return;
    const timer = setTimeout(
      () => {
        if (proof.current.expires <= Date.now()) return;
        nextUpdate.current = Date.now() + 150;
        port.current?.postMessage({
          type: "state",
          chatId,
          model,
          title,
          status,
          blocked,
          messages: transcript(messages),
        });
      },
      busy ? Math.max(0, nextUpdate.current - Date.now()) : 0,
    );
    return () => clearTimeout(timer);
  }, [phase, chatId, model, title, status, blocked, messages, busy]);

  async function send(text: string) {
    const value = latest.current;
    if (
      !value.userId ||
      value.userId !== userId ||
      value.chatId !== chatId ||
      value.blocked ||
      submitting.current ||
      !["ready", "error"].includes(value.status) ||
      !text.trim() ||
      text.length > 32000 ||
      !port.current ||
      proof.current.expires <= Date.now() + 1000
    )
      return false;
    submitting.current = true;
    void value
      .send(text.trim(), proof.current.grant)
      .catch(() => {
        setNotice("Delivery failed. Check the chat before retrying.");
      })
      .finally(() => {
        submitting.current = false;
      });
    return true;
  }

  function connect() {
    if (port.current || !userId || blocked || busy) return;
    const runtime = (window as Window & { chrome?: { runtime?: Runtime } })
      .chrome?.runtime;
    if (!runtime?.connect)
      return disconnect("Install Inventashif Browser in Chrome to connect.");
    setNotice("");
    setPhase("linking");
    let link: Port;
    try {
      link = runtime.connect(PANEL_EXTENSION_ID, { name: PANEL_PROTOCOL });
    } catch {
      return disconnect("Install or reload Inventashif Browser and try again.");
    }
    port.current = link;
    const seen = new Set<string>();
    link.onDisconnect.addListener(() => {
      void runtime.lastError;
      if (port.current === link)
        disconnect("Browser disconnected. Check the extension and reconnect.");
    });
    link.onMessage.addListener(async (msg) => {
      if (port.current !== link || !msg) return;
      if (latest.current.chatId !== chatId || latest.current.userId !== userId)
        return disconnect();
      try {
        if (msg.type === "challenge") {
          const response = await fetch("/api/browser/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
            redirect: "error",
            body: JSON.stringify({
              chatId,
              expectedOwner: userId,
              challenge: msg.challenge,
              deviceId: msg.deviceId,
            }),
            signal: AbortSignal.timeout(10000),
          });
          if (!response.ok) throw Error();
          const { ticket } = await response.json();
          if (port.current === link)
            link.postMessage({ type: "ticket", ticket });
        }
        if (msg.type === "offline") disconnect(String(msg.reason));
        if (
          msg.type === "authorized" &&
          msg.chatId === chatId &&
          typeof msg.grant === "string" &&
          typeof msg.expires === "number"
        ) {
          if (
            !msg.grant ||
            !Number.isFinite(msg.expires) ||
            msg.expires <= Date.now()
          )
            return disconnect("Session expired. Reconnect this chat.");
          proof.current = { grant: msg.grant, expires: msg.expires };
          setChecking(false);
          setPhase("ready");
        }
        if (
          msg.type === "stop" &&
          proof.current.expires > Date.now() &&
          ["submitted", "streaming"].includes(latest.current.status)
        )
          await latest.current.stop();
        if (
          msg.type === "submit" &&
          msg.chatId === chatId &&
          typeof msg.text === "string" &&
          typeof msg.id === "string" &&
          !seen.has(msg.id)
        ) {
          seen.add(msg.id);
          const accepted = await send(msg.text);
          if (port.current === link)
            link.postMessage({ type: "receipt", id: msg.id, accepted });
        }
      } catch {
        if (port.current === link)
          disconnect("Could not verify your session. Sign in and reconnect.");
      }
    });
  }
  return {
    connected: phase === "ready",
    linking: phase === "linking",
    checkConnection,
    checking,
    connect,
    disconnect,
    notice,
    send,
    busy,
  };
}
