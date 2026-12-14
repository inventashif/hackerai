"use client";

import { useConvexAuth } from "convex/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChatLayout } from "@/app/components/ChatLayout";
import Loading from "@/components/ui/loading";
import { useHasAuthenticatedBefore } from "@/app/hooks/useHasAuthenticatedBefore";
import { ChatRoutePresentationProvider } from "@/app/contexts/ChatRoutePresentationContext";
import { isPersonalMode } from "@/lib/auth/personal-mode";

const fullWidthShell = (
  <div className="h-dvh min-h-0 flex flex-col bg-background overflow-hidden">
    <div className="flex-1 flex items-center justify-center min-h-0">
      <Loading />
    </div>
  </div>
);

/**
 * Shared layout for / and /c/[id]. Requires authentication.
 * Unauthenticated users are redirected to the secure login page.
 */
export default function ChatRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const hasAuthHint = useHasAuthenticatedBefore();
  const router = useRouter();
  const personal = isPersonalMode();
  const [connectionLost, setConnectionLost] = useState(false);

  useEffect(() => {
    if (isLoading || isAuthenticated) return;
    if (!personal) {
      router.replace("/inventashif-login");
      return;
    }

    // Losing the Convex access token does not end the website session.
    const controller = new AbortController();
    const checkSession = async () => {
      try {
        const response = await fetch("/api/auth/personal-token", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          router.replace("/inventashif-login");
          return;
        }
      } catch {
        if (controller.signal.aborted) return;
      }
      setConnectionLost(true);
    };
    void checkSession();
    return () => controller.abort();
  }, [isLoading, isAuthenticated, personal, router]);

  if (personal && connectionLost && !isLoading && !isAuthenticated) {
    return (
      <div className="grid h-dvh place-content-center gap-4 px-4 text-center">
        <p>
          Couldn’t reconnect to Inventashif. Try reconnecting to reload this
          chat.
        </p>
        <button className="underline" onClick={() => window.location.reload()}>
          Reconnect
        </button>
      </div>
    );
  }

  if (isLoading || !isAuthenticated) {
    return fullWidthShell;
  }

  return (
    <div className="h-dvh min-h-0 flex flex-col bg-background overflow-hidden">
      <ChatRoutePresentationProvider>
        <ChatLayout>{children}</ChatLayout>
      </ChatRoutePresentationProvider>
    </div>
  );
}
