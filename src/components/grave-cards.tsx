"use client";

import { useState } from "react";
import { ArrowUpRight } from "./arrow-up-right";
import { ToastSpecimen, type ToastVariant } from "./toast-specimen";

type Step = {
  label: string;
  text: string;
  link?: { label: string; href: string };
  variant?: ToastVariant;
};

type Project = {
  name: string;
  pitch: string;
  died: string;
  variant: ToastVariant;
  status: string;
  reborn?: boolean;
  story?: Step[];
};

const projects: Project[] = [
  {
    name: "Harova",
    pitch: "A curated directory of software, services, and platforms",
    died: "Aug 2026",
    variant: "cooked",
    status: "REBORN",
    reborn: true,
    story: [
      { label: "THE IDEA", text: "Wanted to build one because everyone had one." },
      {
        label: "THE BRAND",
        text: "Stayed with the Japanese-inspired brand. The domain never felt right.",
      },
      {
        label: "THE POINT",
        text: "Turned out it was practice for understanding vibe coding.",
      },
      {
        label: "THE END",
        text: "Too much manual work. People kept submitting projects anyway.",
      },
      {
        label: "THE AFTERLIFE",
        text: "Rebuilt from scratch and renamed Stackdesk. New design, free listings, same tombstone.",
        variant: "tombstone",
        link: { label: "stackdesk.work", href: "https://stackdesk.work" },
      },
    ],
  },
  {
    name: "Liyo",
    pitch: "One shareable page for your stack, tools, books and desk setup.",
    died: "Dec 2026",
    variant: "burnt",
    status: "BURNT",
    story: [
      {
        label: "THE IDEA",
        text: "Got tired of explaining my stack, tools and interests to other solo builders.",
      },
      {
        label: "THE PROBLEM",
        text: "Hard to track what others build with, and I couldn't remember it myself.",
      },
      { label: "THE FEELING", text: "Still think it's a great idea." },
      {
        label: "THE BUILD",
        text: "Started in the early days of my vibe coding journey.",
      },
      {
        label: "THE REALITY",
        text: "Can't monetize it right now. Needed focus for a real SaaS, not passion projects.",
      },
      { label: "THE NAME", text: "Wrong name again, probably." },
      {
        label: "THE END",
        text: "Cooked to fuck. Switched off in December 2026. No comeback.",
      },
    ],
  },
  {
    name: "Kiroka",
    pitch: "Track your subscriptions and spending. It worked. The brand didn't fit.",
    died: "Dec 2026",
    variant: "burnt",
    status: "BURNT",
    story: [
      { label: "THE IDEA", text: "Wanted to build a subscription tracker." },
      {
        label: "THE BUILD",
        text: "Worked flawlessly. Reminders came in like a charm.",
      },
      {
        label: "THE PROBLEM",
        text: "Realized nobody uses a web app for subscription tracking.",
      },
      {
        label: "THE LIMIT",
        text: "At the time, I didn't know how to build mobile apps with Claude and Xcode.",
      },
      { label: "THE NAME", text: "Bad domain again. It was a test project." },
      {
        label: "THE END",
        text: "Switched off in December 2026. It worked. Nobody used it.",
      },
    ],
  },
  {
    name: "Aegos Intel",
    pitch: "Data and company intelligence. A PitchBook competitor, in theory.",
    died: "Dec 2026",
    variant: "cooked",
    status: "REBORN",
    reborn: true,
    story: [
      {
        label: "THE IDEA",
        text: "Wanted to take on PitchBook and CB Insights. Alone.",
      },
      {
        label: "THE BRAND",
        text: "Bought aegosintel.com and kept it for a year. The name was the best part.",
      },
      {
        label: "THE POINT",
        text: "A PitchBook competitor was too big a bet. I put it aside to work on a small one first.",
      },
      {
        label: "THE END",
        text: "Never got built. It was a domain and a big idea.",
      },
      {
        label: "THE AFTERLIFE",
        text: "Reborn as aegos, my personal AI brain. Same domain, completely different idea.",
        variant: "tombstone",
        link: { label: "aegosintel.com", href: "https://www.aegosintel.com" },
      },
    ],
  },
  {
    name: "Sorano",
    pitch: "Public roadmaps for indie founders who build in the open.",
    died: "Dec 2026",
    variant: "halved",
    status: "DEAD",
    story: [
      {
        label: "THE IDEA",
        text: "One public link for your roadmap and changelog. No login needed to view it.",
      },
      {
        label: "THE BUILD",
        text: "Built from scratch, with boards, labels and a changelog.",
      },
      {
        label: "THE PRICE",
        text: "Free for 3 boards, $4 a month, or $60 for life. The payments didn't work.",
      },
      {
        label: "THE PROBLEM",
        text: "Roadmap tools are everywhere, and plenty of them are free.",
      },
      {
        label: "THE REALITY",
        text: "Live for about six months. The only user was me.",
      },
      { label: "THE END", text: "Dead as a product in December 2026." },
      {
        label: "THE AFTERLIFE",
        text: "Moved to personal use. It's now part of my own dashboard, and my public roadmaps are on point7.be.",
        variant: "tombstone",
        link: { label: "point7.be/roadmap", href: "https://point7.be/roadmap" },
      },
    ],
  },
  {
    name: "Kira",
    pitch: "Domain, SSL and DNS monitoring, with one health score.",
    died: "Dec 2026",
    variant: "burnt",
    status: "BURNT",
    story: [
      {
        label: "THE IDEA",
        text: "Get a warning before a domain or SSL certificate expires, or when a DNS record changes.",
      },
      {
        label: "THE NAME",
        text: "Started as Tenkaro, became Kira, and lived at kirapulse.com.",
      },
      {
        label: "THE BUILD",
        text: "Built in June and July 2026, with a dashboard and a health score from 0 to 100.",
      },
      {
        label: "THE PRICE",
        text: "Free, $9 or $29 a month. The homepage only had a waitlist.",
      },
      {
        label: "THE REALITY",
        text: "The last code went in on July 12. Then nothing for five months.",
      },
      {
        label: "THE END",
        text: "Switched off in December 2026. It never launched.",
      },
    ],
  },
  {
    name: "Strevius",
    pitch: "A knowledge base and project tool for teams, like Notion.",
    died: "Dec 2026",
    variant: "crumbs",
    status: "CRUMBS",
    story: [
      { label: "THE IDEA", text: "One place for everything a company knows." },
      {
        label: "THE BUILD",
        text: "Got a login, a dashboard and a notes editor in July 2026.",
      },
      {
        label: "THE PIVOT",
        text: "In September the homepage switched to investment funds. That was the last update it ever got.",
      },
      {
        label: "THE PRICE",
        text: "Free or $29 a month, under a badge that said launching soon.",
      },
      { label: "THE DOMAIN", text: "Even the domain expired." },
      { label: "THE END", text: "Dead. Fucking dead." },
    ],
  },
];

export const PROJECT_COUNT = String(projects.length).padStart(2, "0");
export const RESURRECTED_COUNT = String(
  projects.filter((project) => project.reborn).length,
).padStart(2, "0");

const STEP_VARIANTS: ToastVariant[] = [
  "stale",
  "cracked",
  "mould",
  "cooked",
  "undecided",
  "misfit",
  "halved",
];

export function GraveCards() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="graves" className="mt-16 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {projects.map((project, index) => {
        const isOpen = open === project.name;

        return (
          <article key={project.name} className="group">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : project.name)}
              className="block w-full text-left"
            >
              <span className="relative flex h-[270px] items-center justify-center rounded-xl border border-line bg-surface transition-colors group-hover:border-subtle">
                <span className="absolute left-[18px] top-[18px] font-mono text-[10px] text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`status-label absolute right-[18px] top-[18px] font-mono text-[10px]${project.reborn ? " status-label-alt" : ""}`}
                >
                  {project.status}
                </span>
                <ToastSpecimen
                  variant={project.variant}
                  className="h-[108px] w-[108px] text-muted opacity-90 transition-opacity group-hover:opacity-100"
                />
              </span>

              <span className="mt-5 block">
                <span className="block text-[18px] font-medium tracking-[-0.01em] text-foreground">
                  {project.name}
                </span>
                <span className="mt-2 block text-[14px] leading-relaxed text-muted">
                  {project.pitch}
                </span>
                <span className="mt-4 flex items-center justify-between font-mono text-[10px] text-subtle">
                  <span>DIED {project.died.toUpperCase()}</span>
                  <span>{project.story ? (isOpen ? "CLOSE" : "THE MOMENT +") : ""}</span>
                </span>
              </span>
            </button>

            {isOpen && project.story && (
              <div className="mt-5 border-t border-line pt-5">
                <p className="font-mono text-[9px] tracking-[0.2em] text-subtle">
                  THE MOMENT
                </p>
                <ol className="mt-4 space-y-4">
                  {project.story.map((step, i) => (
                    <li key={step.label} className="flex items-start gap-3">
                      <ToastSpecimen
                        variant={step.variant ?? STEP_VARIANTS[i % STEP_VARIANTS.length]}
                        className="mt-0.5 h-4 w-4 shrink-0 text-subtle"
                      />
                      <span className="flex flex-col gap-1">
                        <span className="font-mono text-[9px] tracking-wider text-muted">
                          {step.label}
                        </span>
                        <span className="text-[12px] leading-relaxed text-muted">
                          {step.text}
                        </span>
                        {step.link && (
                          <a
                            href={step.link.href}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-foreground hover:text-muted"
                          >
                            {step.link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
