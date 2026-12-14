"use client";

import { useRef } from "react";
import { Braces, ListChecks, NotebookText, PencilLine } from "lucide-react";
import { useComposerActions } from "@/app/contexts/ComposerState";
import { Orbit } from "./Orbit";

const starters = [
  {
    icon: NotebookText,
    label: "Summarize",
    prompt:
      "Summarize the following in three key points and list any open questions.",
  },
  {
    icon: Braces,
    label: "Explain code",
    prompt:
      "Explain how this code works step by step. Use a small example to show the result.",
  },
  {
    icon: ListChecks,
    label: "Make a plan",
    prompt:
      "Help me make a practical plan for this goal. Break it into milestones and suggest a first step.",
  },
  {
    icon: PencilLine,
    label: "Improve writing",
    prompt:
      "Edit the following for clarity and flow while keeping my tone and meaning.",
  },
];

export function Welcome({ browser }: { browser: boolean }) {
  return (
    <div className="welcome-heading mb-6 w-full text-center md:mb-7">
      <div className="welcome-orbit mx-auto">
        <Orbit />
      </div>
      <h1 className="mt-3 text-balance text-[clamp(1.8rem,4.2vw,2.95rem)] font-[510] leading-[1.12] tracking-[-0.058em]">
        {browser ? (
          <>
            Ask about <span className="text-link">your browser</span>
          </>
        ) : (
          <>
            What’s on your <span className="text-link">mind?</span>
          </>
        )}
      </h1>
      {browser && (
        <p className="mx-auto mt-2 max-w-sm text-pretty text-sm text-muted-foreground">
          Select text in another tab and attach it in the Inventashif side
          panel.
        </p>
      )}
    </div>
  );
}

export function TaskStarters() {
  const { getInput, setInput } = useComposerActions();
  const inserted = useRef("");
  function insert(prompt: string) {
    const textarea = document.getElementById("inventashif-message");
    if (!(textarea instanceof HTMLTextAreaElement) || textarea.disabled) return;
    const draft = getInput();
    // Switching starters replaces only a previously inserted, unedited prefix.
    const body =
      inserted.current && draft.startsWith(inserted.current)
        ? draft.slice(inserted.current.length)
        : draft;
    inserted.current = prompt + "\n\n";
    const next = inserted.current + body;
    setInput(next);
    textarea.focus();
    requestAnimationFrame(() => {
      if (textarea.value === next)
        textarea.setSelectionRange(next.length, next.length);
    });
  }
  return (
    <div
      aria-label="Task starters"
      role="group"
      className="task-starters mt-1 grid max-w-full grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-wrap sm:justify-center"
    >
      {starters.map(({ icon: Icon, label, prompt }) => (
        <button
          type="button"
          key={label}
          onClick={() => insert(prompt)}
          title={prompt}
          className="inline-flex min-h-10 items-center gap-2 glass-control rounded-full border px-2.5 text-xs min-[360px]:px-3.5 min-[360px]:text-[13px] font-medium text-foreground/85 transition-colors hover:border-ring/50 hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        >
          <Icon
            aria-hidden
            className="size-4 shrink-0 text-[var(--ice)]"
            strokeWidth={1.7}
          />
          {label}
        </button>
      ))}
    </div>
  );
}
