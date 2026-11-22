import { GraveCards, PROJECT_COUNT } from "@/components/grave-cards";
import { SiteShell } from "@/components/site-shell";

export default function Home() {
  return (
    <SiteShell active="graveyard">
      <section className="mt-5">
        <h1 className="max-w-[15ch] text-[clamp(3.5rem,6.4vw,6.5rem)] font-medium leading-[1.02] tracking-[-0.055em] text-foreground">
          a graveyard for my dead projects
        </h1>
        <div className="mt-10 grid max-w-[1120px] gap-x-12 gap-y-6 text-[17px] leading-[1.6] text-muted sm:grid-cols-2 sm:text-[18px]">
          <p className="max-w-[46ch]">
            This is my personal graveyard of dead-ass projects I built, plus the
            exact moment each one gave up. I&apos;m{" "}
            <a
              href="https://www.pieterborremans.com/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              Pieter Borremans
            </a>
            .
          </p>
          <p className="max-w-[46ch]">
            I also build{" "}
            <a
              href="https://www.onpointvc.com/absurdity-projects"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              absurd projects
            </a>
            . That&apos;s where the weird ones go when they work.
          </p>
        </div>
      </section>

      <GraveCards />

      <div className="mt-16 flex items-center justify-between border-t border-line pt-6 font-mono text-[10px] text-subtle">
        <span>{PROJECT_COUNT} BURIED · 00 RESURRECTED</span>
        <span>
          © 2026 SOURTOAST,{" "}
          <a
            href="https://www.onpointvc.com/absurdity-projects"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            An Absurdity Index project by OnPoint VC
          </a>
        </span>
      </div>
    </SiteShell>
  );
}
