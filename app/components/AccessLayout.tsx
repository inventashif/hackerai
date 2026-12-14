import type { ReactNode } from "react";
import { HackerAISVG } from "@/components/icons/hackerai-svg";
import { AppearanceMenu } from "./AppearanceMenu";
import { Orbit } from "./Orbit";

export function AccessLayout({ children }: { children?: ReactNode }) {
  const Title = children ? "p" : "h1";
  return (
    <main className="access-space flex min-h-dvh flex-col px-6 sm:px-[6vw]">
      <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between border-b py-4 md:py-6">
        <a
          href="https://inventashif.tech/"
          className="flex items-center gap-2 rounded-lg text-[22px] font-[550] tracking-[-0.05em] hover:text-link"
          translate="no"
        >
          <HackerAISVG theme="dark" scale={0.19} /> Inventashif
        </a>
        <AppearanceMenu />
      </header>
      <div className="mx-auto my-auto grid w-full max-w-[1120px] items-center gap-7 py-9 md:grid-cols-2 md:gap-12 md:py-16">
        <div
          className={children ? "hidden md:block" : "order-last md:order-first"}
        >
          <div className="mb-5 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.13em] text-link">
            <span className="size-2 rounded-full bg-current shadow-[0_0_14px_currentColor]" />
            Inventashif AI
          </div>
          <Title className="text-balance text-[clamp(2.6rem,6vw,5.5rem)] font-[510] leading-[1.01] tracking-[-0.065em]">
            Your private <span className="text-link">workspace.</span>
          </Title>
          {!children && (
            <>
              <p className="mt-6 max-w-[25rem] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Access is restricted. If you have an account, use your private
                sign-in link to open this workspace.
              </p>
              <a
                href="https://inventashif.tech/"
                className="mt-8 inline-flex min-h-12 items-center gap-4 rounded-full bg-action px-6 text-sm font-semibold text-on-action hover:opacity-90"
              >
                Visit Inventashif <span aria-hidden>↗</span>
              </a>
            </>
          )}
          {children && (
            <div className="mt-7 w-[65%]">
              <Orbit />
            </div>
          )}
        </div>
        {children ?? (
          <div className="mx-auto w-[min(70%,18rem)] md:w-full">
            <Orbit />
          </div>
        )}
      </div>
    </main>
  );
}
