import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "About — SourToast",
  description: "The story behind the graveyard.",
};

const SECTIONS = [
  { label: "WHO", text: "Pieter Borremans. Solo builder, writer, and collector of dead domains." },
  { label: "WHY", text: "Every project starts fresh. Some turn sour. This is where they go." },
  { label: "WHAT", text: "A low-maintenance display. Once buried, a project stays buried." },
];

export default function AboutPage() {
  return (
    <SiteShell active="about">
      <section className="mt-5">
        <h1 className="max-w-[15ch] text-[clamp(3.5rem,6.4vw,6.5rem)] font-medium leading-[1.02] tracking-[-0.055em] text-foreground">
          about
        </h1>
        <div className="mt-10 grid max-w-[1120px] gap-x-12 gap-y-6 text-[17px] leading-[1.6] text-muted sm:grid-cols-2 sm:text-[18px]">
          <p className="max-w-[46ch]">
            Placeholder. This is where the story behind the graveyard will go.
          </p>
          <p className="max-w-[46ch]">
            Built by{" "}
            <a
              href="https://www.pieterborremans.com/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              Pieter Borremans
            </a>
            . Content coming later.
          </p>
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-3">
        {SECTIONS.map((section, index) => (
          <div
            key={section.label}
            className="rounded-xl border border-line bg-surface p-6"
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-subtle">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span className="status-label">{section.label}</span>
            </div>
            <p className="mt-16 text-[14px] leading-relaxed text-muted">
              {section.text}
            </p>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}
