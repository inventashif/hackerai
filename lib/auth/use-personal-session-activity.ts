"use client";

import { useEffect } from "react";

export const SESSION_ACTIVITY_INTERVAL_MS = 60_000;

/** Renew on navigation/interaction, not an idle interval or background polling. */
export function usePersonalSessionActivity(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    let pending = true; // Mounting the authenticated app counts as navigation.
    let inFlight = false;
    let ended = false;
    let lastSent = -Infinity;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const flush = async (leaving = false) => {
      timer = undefined;
      if (
        disposed ||
        ended ||
        inFlight ||
        !pending ||
        (!leaving && document.visibilityState === "hidden")
      )
        return;
      pending = false;
      inFlight = true;
      lastSent = Date.now();
      let retryOnActivity = false;
      try {
        const response = await fetch("/api/auth/session", {
          method: "POST",
          credentials: "include",
          cache: "no-store",
          keepalive: true,
        });
        // 401 means the session is gone; retrying cannot revive it. The next
        // navigation will route to login. Retry only transient failures.
        ended = response.status === 401;
        retryOnActivity = !response.ok && !ended;
      } catch {
        retryOnActivity = true;
      } finally {
        inFlight = false;
        // Activity while this request was in flight still needs its own touch.
        if (pending) schedule();
        pending ||= retryOnActivity;
      }
    };
    const schedule = () => {
      if (disposed || ended || inFlight || timer !== undefined) return;
      timer = setTimeout(
        () => void flush(),
        Math.max(0, SESSION_ACTIVITY_INTERVAL_MS - (Date.now() - lastSent)),
      );
    };
    const activity = () => {
      if (document.visibilityState === "hidden") return;
      pending = true;
      schedule();
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    for (const event of events)
      window.addEventListener(event, activity, { passive: true });
    const resume = () => {
      if (pending) activity();
    };
    const flushOnExit = () => {
      if (timer !== undefined) {
        clearTimeout(timer);
        void flush(true);
      }
    };
    const visibilityChanged = () => {
      if (document.visibilityState === "hidden") flushOnExit();
      else resume();
    };
    window.addEventListener("online", resume);
    document.addEventListener("visibilitychange", visibilityChanged);
    window.addEventListener("pagehide", flushOnExit);
    void flush();
    return () => {
      disposed = true;
      if (timer !== undefined) clearTimeout(timer);
      for (const event of events) window.removeEventListener(event, activity);
      window.removeEventListener("online", resume);
      document.removeEventListener("visibilitychange", visibilityChanged);
      window.removeEventListener("pagehide", flushOnExit);
    };
  }, [enabled]);
}
