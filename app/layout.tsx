import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import localFont from "next/font/local";
// NOTE (health-check 2026-10-29): self-hosted Geist instead of next/font/google.
// The sandbox egress proxy is too slow for Next's font downloads (proxy fetch
// ~4s vs Next's 3s timeout; Turbopack's native fetch bypasses the proxy and
// fails on TLS interception), which 500'd every page. Same font files, same
// CSS variables; only the source changed from Google Fonts to ./fonts/.
import { cookies, headers } from "next/headers";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { isPersonalMode } from "@/lib/auth/personal-mode";
import "./globals.css";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { GlobalStateProvider } from "./contexts/GlobalState";
import { AgentAutoReviewAvailabilityProvider } from "./contexts/AgentAutoReviewAvailabilityContext";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { TodoBlockProvider } from "./contexts/TodoBlockContext";
import { AgentApprovalProvider } from "./contexts/AgentApprovalContext";
import { PostHogProvider } from "./providers";
import { DataStreamProvider } from "./components/DataStreamProvider";
import { ChunkLoadRecovery } from "./components/ChunkLoadRecovery";
import { resolveClientInitialAuth } from "@/lib/auth/initial-auth";
import {
  FIRST_TOUCH_ATTRIBUTION_COOKIE_NAME,
  parseFirstTouchAttribution,
} from "@/lib/analytics/acquisition";

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const APP_NAME = "Inventashif";
const APP_DEFAULT_TITLE = "Inventashif | AI Security Workspace";
const APP_TITLE_TEMPLATE = "%s | Inventashif";
const APP_DESCRIPTION =
  "Inventashif is an AI security workspace for research, testing, and practical agent workflows.";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_DEFAULT_TITLE,
    template: "%s",
  },
  description: APP_DESCRIPTION,
  manifest: "/manifest.json",
  keywords: [
    "inventashif",
    "ivt sandbox",
    "inventashif ai",
    "pentest ai",
    "penetration testing tool",
    "penetration testing ai",
    "hacking ai",
    "pentesting ai",
    "pentest automation",
    "security assessment ai",
    "vulnerability scanner ai",
    "offensive security ai",
    "red team ai",
    "cybersecurity ai assistant",
    "bug bounty ai",
    "pentest gpt",
    "security ai",
  ],
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
    images: [
      {
        url: "https://app.inventashif.tech/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Inventashif",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
    images: [
      {
        url: "https://app.inventashif.tech/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Inventashif",
      },
    ],
  },
};

async function getInitialAuth() {
  if (isPersonalMode()) {
    const { withAuth: withPersonalAuth } =
      await import("@/lib/auth/personal-authkit");
    return resolveClientInitialAuth(withPersonalAuth as typeof withAuth);
  }

  const requestHeaders = await headers();

  // Static public pages are prerendered without proxy-injected AuthKit headers.
  if (!requestHeaders.has("x-workos-middleware")) {
    return { user: null } as const;
  }

  // Never serialize the server-only access token into the client provider.
  // An ended refresh session is equivalent to being signed out; hydrating that
  // state keeps the root layout available so the user can sign in again.
  return resolveClientInitialAuth(withAuth);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Supplying server-resolved auth prevents AuthKitProvider from invoking its
  // getAuth Server Action on every mount.
  const [initialAuth, cookieStore] = await Promise.all([
    getInitialAuth(),
    cookies(),
  ]);
  const firstTouchAttribution = parseFirstTouchAttribution(
    cookieStore.get(FIRST_TOUCH_ATTRIBUTION_COOKIE_NAME)?.value,
  );

  const content = (
    <GlobalStateProvider>
      <AgentAutoReviewAvailabilityProvider>
        <PostHogProvider firstTouchAttribution={firstTouchAttribution}>
          <ChunkLoadRecovery />
          <DataStreamProvider>
            <TodoBlockProvider>
              <AgentApprovalProvider>
                <TooltipProvider>
                  {children}
                  <Toaster />
                </TooltipProvider>
              </AgentApprovalProvider>
            </TodoBlockProvider>
          </DataStreamProvider>
        </PostHogProvider>
      </AgentAutoReviewAvailabilityProvider>
    </GlobalStateProvider>
  );

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased h-full">
        <ThemeProvider
          attribute="class"
          storageKey="inventashif-appearance"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ConvexClientProvider initialAuth={initialAuth}>
            {content}
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
