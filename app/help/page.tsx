import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Help | Inventashif",
  description: "Get started with Inventashif chat and IVT Sandbox.",
};

export default function HelpPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 text-foreground sm:py-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
        Inventashif
      </p>
      <h1 className="text-4xl font-semibold tracking-tight text-balance">
        Help
      </h1>
      <p className="mt-4 text-muted-foreground text-pretty">
        Start in Chat for questions and image analysis. Use Agent when you need
        terminal commands, files, or longer security workflows.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold">Chat</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose a model, type a question, or attach an image or document.
            Your saved chats are available from the sidebar.
          </p>
        </section>
        <section
          id="local-tools"
          className="rounded-xl border border-border bg-card p-6 scroll-mt-16"
        >
          <h2 className="text-lg font-semibold">IVT Sandbox</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Agent tools need an execution environment. Install IVT Sandbox to
            run them on your own computer, then select Local in the Agent
            toolbar. Cloud access appears when your plan supports it.
          </p>
          <Link
            href="/download"
            className="mt-4 inline-block text-sm font-medium text-[var(--brand)] underline underline-offset-4 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)]"
          >
            Download IVT Sandbox
          </Link>
        </section>
        <section
          id="usage"
          className="rounded-xl border border-border bg-card p-6 scroll-mt-16"
        >
          <h2 className="text-lg font-semibold">Usage &amp; plans</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Open Settings to see your plan, usage, and available upgrades before
            starting a costly Agent run.
          </p>
        </section>
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold">Privacy &amp; security</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Review how files, model providers, and sandbox sessions are handled.
          </p>
          <Link
            href="/trust"
            className="mt-4 inline-block text-sm font-medium text-[var(--brand)] underline underline-offset-4 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)]"
          >
            Read Security &amp; Trust
          </Link>
        </section>
      </div>
    </main>
  );
}
