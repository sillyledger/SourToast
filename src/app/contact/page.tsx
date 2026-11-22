import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Contact — SourToast",
  description: "Ways to reach Pieter Borremans.",
};

const LINKS = [
  { label: "Blog", href: "https://www.pieterborremans.com/blog" },
  { label: "GitHub", href: "https://github.com/sillyledger" },
  {
    label: "Absurdity Index",
    href: "https://www.onpointvc.com/absurdity-projects",
  },
];

export default function ContactPage() {
  return (
    <SiteShell active="contact">
      <section className="mt-5">
        <h1 className="max-w-[15ch] text-[clamp(3.5rem,6.4vw,6.5rem)] font-medium leading-[1.02] tracking-[-0.055em] text-foreground">
          contact
        </h1>
        <div className="mt-10 grid max-w-[1120px] gap-x-12 gap-y-6 text-[17px] leading-[1.6] text-muted sm:grid-cols-2 sm:text-[18px]">
          <p className="max-w-[46ch]">
            Placeholder. Ways to reach me will land here.
          </p>
          <p className="max-w-[46ch]">
            In the meantime, the links below go somewhere real.
          </p>
        </div>
      </section>

      <section className="mt-16 border-t border-line">
        {LINKS.map((link, index) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-b border-line py-5 text-[18px] font-medium tracking-[-0.01em] text-foreground transition-colors hover:text-muted"
          >
            <span>{link.label}</span>
            <span className="flex items-center gap-5 font-mono text-[10px] text-subtle">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>↗</span>
            </span>
          </a>
        ))}
      </section>
    </SiteShell>
  );
}
