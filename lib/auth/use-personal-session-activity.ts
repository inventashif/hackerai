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
    let lastSent = -Infinity;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const flush = async () => {
      timer = undefined;
      if (
        disposed ||
        inFlight ||
        !pending ||
        document.visibilityState === "hidden"
      )
        return;
      pending = false;
      inFlight = true;
      lastSent = Date.now();
      try {
        const response = await fetch("/api/auth/session", {
          method: "POST",
          credentials: "include",
          cache: "no-store",
        });
        // 401 means the session is gone; retrying cannot revive it. The next
        // navigation will route to login. Retry only transient failures.
        if (!response.ok && response.status !== 401) pending = true;
      } catch {
        pending = true; // Retry only on subsequent activity/reconnect.
      } finally {
        inFlight = false;
      }
    };
    const activity = () => {
      if (document.visibilityState === "hidden") return;
      pending = true;
      if (timer === undefined)
        timer = setTimeout(
          flush,
          Math.max(0, SESSION_ACTIVITY_INTERVAL_MS - (Date.now() - lastSent)),
        );
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    for (const event of events)
      window.addEventListener(event, activity, { passive: true });
    const resume = () => {
      if (pending) activity();
    };
    window.addEventListener("online", resume);
    document.addEventListener("visibilitychange", resume);
    void flush();
    return () => {
      disposed = true;
      if (timer !== undefined) clearTimeout(timer);
      for (const event of events) window.removeEventListener(event, activity);
      window.removeEventListener("online", resume);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [enabled]);
}
