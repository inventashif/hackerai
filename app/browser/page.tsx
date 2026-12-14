"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AppearanceMenu } from "../components/AppearanceMenu";
import { ArrowLeft, PanelsTopLeft, Download, RefreshCw } from "lucide-react";
import browserManifest from "@/packages/inventashif-browser/manifest.json";

type Device = {
  id: string;
  name: string;
  online: boolean;
  expiresAt: number;
  lastSeen: number;
};
export default function BrowserConnections() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [panel, setPanel] = useState(false);
  const [legacy, setLegacy] = useState(false);
  const [name, setName] = useState("My Chrome");
  const [code, setCode] = useState("");
  const [pairId, setPairId] = useState("");
  const [status, setStatus] = useState("");
  const [loadError, setLoadError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const request = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const refresh = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    try {
      const response = await fetch("/api/browser/manage", {
        cache: "no-store",
        signal: controller.signal,
      });
      const data = await response.json();
      if (controller.signal.aborted) return;
      if (!response.ok) {
        setLoadError(data.error || "Couldn’t load browsers. Try refreshing.");
        if ([401, 403].includes(response.status)) {
          setDevices([]);
          setCode("");
          setPairId("");
          setPanel(false);
          setLegacy(false);
          setStatus("");
          setLoaded(false);
        }
        return;
      }
      setLoadError("");
      setLoaded(true);
      setDevices(data.devices);
      setPanel(data.panel === true);
      setLegacy(data.legacy === true);
      if (pairId && data.pendingPairId !== pairId) {
        setPairId("");
        setCode("");
        setStatus("Pairing has ended. Check the devices below.");
      }
    } catch {
      if (!controller.signal.aborted)
        setLoadError(
          "Couldn’t update devices. Check your connection and refresh.",
        );
    }
  }, [pairId]);
  useEffect(() => {
    const sync = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    const timer = window.setInterval(sync, pairId ? 5000 : 60000);
    return () => {
      request.current?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [refresh, pairId]);
  useEffect(() => {
    if (!code) return;
    const timer = setTimeout(() => {
      setCode("");
      setPairId("");
      setStatus("Pairing code expired. Generate another if needed.");
    }, 300000);
    return () => clearTimeout(timer);
  }, [code]);
  async function update(body: Record<string, string>) {
    setBusy(true);
    try {
      const response = await fetch("/api/browser/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setCode(data.code || "");
      setPairId(data.pairId || "");
      setStatus(
        data.code
          ? "Paste this one-use code into the extension within five minutes. Treat it as a password."
          : "Browser revoked.",
      );
      if (!data.code && !pairId) await refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="access-space min-h-dvh px-4 pb-14">
      <div className="mx-auto max-w-3xl space-y-5">
        <header className="mb-8 flex items-center justify-between border-b py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={16} aria-hidden /> Back to chat
          </Link>
          <AppearanceMenu />
        </header>
        <h1 className="flex items-center gap-3 text-balance text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
          <PanelsTopLeft className="shrink-0 text-link" aria-hidden />
          Inventashif Browser
        </h1>
        {loadError && (
          <p
            role="alert"
            className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive"
          >
            {loadError}
          </p>
        )}
        {panel && (
          <section className="glass-panel space-y-5 rounded-[1.75rem] border p-5 sm:p-7">
            <h2 className="text-xl font-medium tracking-tight">
              One chat in Chrome and Inventashif
            </h2>
            <p className="text-sm text-muted-foreground">
              Read PDFs, DOCX files and selected page text in a side panel. Send
              questions to your selected model without starting IVT Sandbox.
            </p>
            <a
              href="/inventashif-browser.zip"
              download
              className="inline-flex items-center gap-2 rounded-full bg-action px-5 py-3 text-sm font-semibold text-on-action hover:opacity-90"
            >
              <Download size={16} aria-hidden /> Download for Chrome ·{" "}
              {browserManifest.version}
            </a>
            <div className="rounded-2xl border bg-muted/60 p-4 text-sm">
              <strong className="text-xs tracking-wide">
                USE THIS IN SEPARATE TEST BROWSER PROFILE
              </strong>
              <p className="mt-2 text-muted-foreground">
                Install in a dedicated Chrome profile. If upgrading, replace the
                extracted files and click Reload in chrome://extensions.
              </p>
            </div>
            <ol className="ml-5 list-decimal space-y-3 text-sm leading-relaxed marker:font-mono marker:text-link">
              <li>
                Extract the ZIP into a permanent folder. Open{" "}
                <code>chrome://extensions</code>, enable Developer mode, then
                choose Load unpacked and select that folder.
              </li>
              <li>
                Pin Inventashif Browser. In a{" "}
                <Link href="/" className="underline">
                  web chat
                </Link>
                , select Browser → Connect this chat. Keep the chat open.
              </li>
              <li>
                Select Check connection to verify Chrome. Type{" "}
                <code>open example.org</code> in either composer, then review
                the address and select Open in new tab. Opening a site does not
                share it with the model.
              </li>
              <li>
                On an HTTPS page, click the Inventashif icon to open the panel.
                Choose Selected text or Page text, edit the preview, then ask a
                question.
              </li>
            </ol>
            <details className="text-sm">
              <summary className="cursor-pointer font-medium">
                Choose a sharing mode
              </summary>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li>
                  <b>Ask for approval</b> confirms each action and each outgoing
                  message.
                </li>
                <li>
                  <b>Approve for me</b> runs read-only browser tools with your
                  question. Actions and sensitive reads are confirmed once, and
                  you can tick <b>Always allow</b> so that action is never asked
                  again in this chat. Unchanged selections and structure
                  summaries need no review; files, page text and OCR do.
                </li>
                <li>
                  <b>Full access</b> is confirmed once per chat in the panel,
                  after a separate-test-profile acknowledgement. Browser tools
                  and excerpts then run without asking until you revoke access,
                  disconnect or the grant expires. A chat change ends it.
                </li>
              </ul>
            </details>
            <p className="text-sm text-muted-foreground">
              The panel mirrors recent chat text. Shared excerpts become part of
              your chat and may reach your model provider. Local only disables
              sending. Disconnecting clears panel excerpts.
            </p>
          </section>
        )}
        {legacy && (
          <details
            open={!panel}
            className="space-y-4 rounded-2xl border bg-card/60 p-5"
          >
            <summary className="cursor-pointer font-medium">
              Legacy Browser Bridge · 2.3.1
            </summary>
            <p>
              Share a reviewed page excerpt directly with your Agent. OpenCode
              is not required. Version 2.3.1 listens in the background while
              Chrome is running.
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                <a
                  className="underline"
                  href="/inventashif-security-chrome.zip"
                  download
                >
                  Download the Chrome extension
                </a>
                . Extract it and use Chrome’s Load unpacked option. To update an
                existing installation, replace the files in the same folder and
                click Reload in chrome://extensions.
              </li>
              <li>Name your browser below and generate a pairing code.</li>
              <li>
                Enter the six digits in the extension and click Pair. Pairing is
                saved on this Chrome profile.
              </li>
              <li>
                In Agent chat, ask it to review text from your paired Chrome
                browser.
              </li>
              <li>
                On the page to share, open the popup when its badge says READ.
                Preview and edit the text before sharing.
              </li>
              <li>
                To open a link, ask in Agent chat and review the destination
                when the popup badge says LINK. Click Open this link or Decline.
                The popup also has an optional setting to open the YouTube
                homepage without asking each time.
              </li>
            </ol>
            <label className="block">
              Browser name
              <input
                value={name}
                maxLength={80}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 block w-full rounded border p-2"
              />
            </label>
            <button
              disabled={busy || !name.trim()}
              onClick={() => update({ action: "pair", name })}
              className="rounded-full bg-action px-4 py-2 text-on-action disabled:opacity-50"
            >
              Generate pairing code
            </button>
            {code && (
              <label className="block">
                One-use pairing code
                <input
                  aria-label="Pairing code"
                  type="text"
                  readOnly
                  value={code}
                  autoComplete="off"
                  className="mt-2 w-full rounded border p-2 font-mono text-sm"
                />
                <button
                  className="mt-2 underline"
                  onClick={() => {
                    navigator.clipboard.writeText(code).then(
                      () =>
                        setStatus(
                          "Pairing code copied. Paste it into the extension.",
                        ),
                      () =>
                        setStatus(
                          "Could not copy the code. Check your browser’s clipboard permissions.",
                        ),
                    );
                  }}
                >
                  Copy pairing code
                </button>
              </label>
            )}
          </details>
        )}
        <p role="status" className="text-sm text-muted-foreground empty:hidden">
          {status}
        </p>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Paired browsers</h2>
          <button
            disabled={busy}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            onClick={() => void refresh()}
          >
            <RefreshCw size={15} aria-hidden />
            Refresh
          </button>
        </div>
        {!loaded && !loadError && <p role="status">Loading browsers…</p>}
        {loaded && devices.length === 0 && (
          <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
            No browsers paired yet. Connect a chat to see this browser here.
          </p>
        )}
        {devices.map((device) => (
          <article
            key={device.id}
            className="space-y-2 rounded-2xl border bg-card/80 p-5 text-sm"
          >
            <h3 className="break-words text-base font-semibold">
              {device.name}
            </h3>
            <p>
              Paired ·{" "}
              {device.name === "Inventashif Browser · Chrome"
                ? "Side panel"
                : device.online
                  ? "Connected (recent heartbeat)"
                  : "Not currently listening"}{" "}
              · Expires {new Date(device.expiresAt).toLocaleDateString()}
            </p>
            <button
              disabled={busy}
              className="text-destructive underline underline-offset-4 hover:opacity-80"
              onClick={() => {
                if (
                  confirm(
                    `Revoke ${device.name}? Its queued commands will be cancelled.`,
                  )
                )
                  update({ action: "revoke", deviceId: device.id });
              }}
            >
              Revoke browser
            </button>
          </article>
        ))}
        <p className="text-sm">
          Pairings expire after 30 days. Revoking a browser does not remove
          excerpts already shared in a conversation.
        </p>
      </div>
    </main>
  );
}
