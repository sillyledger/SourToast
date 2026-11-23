import type { Metadata } from "next";
import { ArrowUpRight } from "@/components/arrow-up-right";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Contact — SourToast",
  description: "Ways to reach Pieter Borremans.",
  alternates: { canonical: "/contact" },
};

const LINKS = [
  { label: "EMAIL", value: "p@ryoka.xyz", href: "mailto:p@ryoka.xyz", external: false },
  {
    label: "BLOG",
    value: "pieterborremans.com/blog",
    href: "https://www.pieterborremans.com/blog",
    external: true,
  },
  {
    label: "GITHUB",
    value: "github.com/sillyledger",
    href: "https://github.com/sillyledger",
    external: true,
  },
  {
    label: "ABSURDITY",
    value: "onpointvc.com/absurdity-projects",
    href: "https://www.onpointvc.com/absurdity-projects",
    external: true,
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
            Most things here are dead. I&apos;m not. My inbox still works.
          </p>
          <p className="max-w-[46ch]">
            No forms, no funnels, no &quot;quick sync&quot;. Just an email, or one
            of the links below.
          </p>
        </div>
      </section>

      <section className="mt-16 flex max-w-[1280px] flex-col gap-[18px]">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="group grid grid-cols-[1fr_20px] gap-x-5 gap-y-1 sm:grid-cols-[150px_1fr_20px] sm:items-baseline"
          >
            <span className="col-span-2 font-mono text-[11px] tracking-[0.14em] text-subtle sm:col-span-1">
              {link.label}
            </span>
            <span className="text-[17px] text-muted transition-colors group-hover:text-[var(--pop)]">
              {link.value}
            </span>
            <span className="text-subtle transition-colors group-hover:text-[var(--pop)]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        ))}
      </section>
    </SiteShell>
  );
}
