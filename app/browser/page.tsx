"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { PanelsTopLeft, Download } from "lucide-react";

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
  const [status, setStatus] = useState("Loading browsers…");
  const [busy, setBusy] = useState(false);
  const refresh = useCallback(async () => {
    const response = await fetch("/api/browser/manage", { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    setDevices(data.devices);
    setPanel(data.panel === true);
    setLegacy(data.legacy === true);
    if (pairId && data.pendingPairId !== pairId) {
      setPairId("");
      setCode("");
      setStatus(
        "Code no longer pending. Current paired browsers are listed below.",
      );
    }
  }, [pairId]);
  useEffect(() => {
    refresh()
      .then(() => setStatus("Ready"))
      .catch((e) => setStatus(e.message));
    const timer = setInterval(() => {
      if (document.visibilityState === "visible")
        refresh().catch((e) => setStatus(e.message));
    }, 5000);
    return () => clearInterval(timer);
  }, [refresh]);
  useEffect(() => {
    if (!code) return;
    const timer = setTimeout(() => {
      setCode("");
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
      await refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <Link href="/" className="underline">
        ← Back to chat
      </Link>
      <h1 className="flex items-center gap-3 text-2xl font-semibold">
        <PanelsTopLeft aria-hidden />
        Inventashif Browser
      </h1>
      {panel && (
        <section className="space-y-4 rounded-2xl border p-5">
          <h2 className="text-lg font-medium">
            One chat in Chrome and Inventashif
          </h2>
          <p className="text-sm text-muted-foreground">
            Collect excerpts, read files and extract image text in a side panel.
            Send questions to your selected model without starting IVT Sandbox.
          </p>
          <a
            href="/inventashif-browser.zip"
            download
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background"
          >
            <Download size={16} aria-hidden /> Download for Chrome · 3.0.0
          </a>
          <ol className="ml-5 list-decimal space-y-2 text-sm">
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
              On an HTTPS page, click the Inventashif icon to open the panel.
              Choose Selected text or Page text, edit the preview, then ask a
              question.
            </li>
          </ol>
          <p className="text-sm text-muted-foreground">
            The panel mirrors recent chat text. Shared excerpts become part of
            your chat and may reach your model provider. Local only disables
            sending. Disconnecting clears panel excerpts.
          </p>
        </section>
      )}
      {legacy && (
        <details open={!panel} className="space-y-4 rounded-2xl border p-5">
          <summary className="cursor-pointer font-medium">
            Legacy Browser Bridge · 2.3.1
          </summary>
          <p>
            Share a reviewed page excerpt directly with your Agent. OpenCode is
            not required. Version 2.3.1 listens in the background while Chrome
            is running.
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
              To open a link, ask in Agent chat and review the destination when
              the popup badge says LINK. Click Open this link or Decline. The
              popup also has an optional setting to open the YouTube homepage
              without asking each time.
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
            className="rounded bg-emerald-700 px-4 py-2 text-white disabled:opacity-50"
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
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Paired browsers</h2>
        <button
          disabled={busy}
          className="underline"
          onClick={() =>
            refresh()
              .then(() => setStatus("Updated"))
              .catch((e) => setStatus(e.message))
          }
        >
          Refresh
        </button>
      </div>
      {devices.length === 0 && <p>No browsers paired.</p>}
      {devices.map((device) => (
        <article key={device.id} className="space-y-2 rounded border p-4">
          <h3 className="font-semibold">{device.name}</h3>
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
            className="text-red-600 underline"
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
    </main>
  );
}
