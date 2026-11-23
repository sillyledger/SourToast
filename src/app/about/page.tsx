import type { Metadata } from "next";
import { ArrowUpRight } from "@/components/arrow-up-right";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "About — SourToast",
  description: "About Pieter Borremans.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <SiteShell active="about">
      <section className="mt-5">
        <h1 className="max-w-[15ch] text-[clamp(3.5rem,6.4vw,6.5rem)] font-medium leading-[1.02] tracking-[-0.055em] text-foreground">
          about
        </h1>
        <div className="mt-10 grid max-w-[1120px] gap-x-12 gap-y-6 text-[17px] leading-[1.6] text-muted sm:grid-cols-2 sm:text-[18px]">
          <p className="max-w-[46ch]">
            I&apos;m{" "}
            <a
              href="https://www.pieterborremans.com/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              Pieter Borremans
            </a>
            . Writer, content creator, founder, and proud owner of too many
            domains.
          </p>
          <p className="max-w-[46ch]">
            Born in Asia, raised in Belgium, now split between Taichung and
            London. I&apos;ve been moving abroad for 25 years. The trip got out
            of hand.
          </p>
        </div>

        <div className="mt-10 flex max-w-[72ch] flex-col gap-4 text-[17px] leading-[1.65] text-muted">
          <p>
            I spent years in business and digital strategy. Turns out I&apos;d
            rather write things people want to read and build things people want
            to use. So I cut the rest.
          </p>
          <p>
            These days that means writing about content, creativity, and
            starting over on purpose. Plus an audio journal podcast, because
            some things are easier said than written. Also because I like
            talking.
          </p>
        </div>
      </section>

      <section className="mt-16 flex max-w-[1280px] flex-col gap-[18px]">
        <div className="grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-[150px_1fr]">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            STARTED
          </span>
          <p className="text-[17px] leading-relaxed text-muted">
            First business at 22. Sold it years later, just before AI made
            everyone a developer. Rude timing.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-[150px_1fr]">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            DOING
          </span>
          <p className="text-[17px] leading-relaxed text-muted">
            <a
              href="https://www.ryokagroup.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link inline-flex items-center gap-1"
            >
              Ryoka Group
              <ArrowUpRight className="h-3 w-3" />
            </a>{" "}
            and{" "}
            <a
              href="https://www.onpointvc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link inline-flex items-center gap-1"
            >
              OnPoint VC
              <ArrowUpRight className="h-3 w-3" />
            </a>
            . I build internet brands and software, some of it unhinged. All
            with my own money. It&apos;s just me.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-[150px_1fr]">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            WRITING
          </span>
          <p className="text-[17px] leading-relaxed text-muted">
            About the lonely, weird, emotional side of building alone. Burnout,
            decision fatigue, and the small wins that keep you going.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-[150px_1fr]">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            ALSO
          </span>
          <p className="text-[17px] leading-relaxed text-muted">
            A podcast, a $168M lifetime earnings challenge, and a growing pile
            of projects that didn&apos;t make it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-[150px_1fr]">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            2026
          </span>
          <p className="text-[17px] leading-relaxed text-muted">
            Newly founded path career: content creator and builder. Starting
            over on purpose, this time with fewer domains.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-[150px_1fr]">
          <span className="font-mono text-[11px] tracking-[0.14em] text-subtle">
            ELSEWHERE
          </span>
          <p className="text-[17px] leading-relaxed text-muted">
            You can also find me on{" "}
            <a
              href="https://www.linkedin.com/in/pieter-borremans/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link inline-flex items-center gap-1"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
            ,{" "}
            <a
              href="https://www.pinterest.com/borremanspieter/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link inline-flex items-center gap-1"
            >
              Pinterest
              <ArrowUpRight className="h-3 w-3" />
            </a>
            , and{" "}
            <a
              href="https://www.f6s.com/pieterborremans"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link inline-flex items-center gap-1"
            >
              F6S
              <ArrowUpRight className="h-3 w-3" />
            </a>
            .
          </p>
        </div>
      </section>

      <p className="mt-16 text-[18px] leading-[1.6] text-muted">
        If it can go sour, it&apos;ll probably end up here.
      </p>
    </SiteShell>
  );
}
