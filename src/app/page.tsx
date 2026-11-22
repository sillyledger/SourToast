import {
  ToastSpecimen,
  type ToastVariant,
} from "@/components/toast-specimen";

type Project = {
  name: string;
  pitch: string;
  died: string;
  variant: ToastVariant;
  status: string;
};

const projects: Project[] = [
  {
    name: "Harova",
    pitch: "A curated directory of software, services, and platforms",
    died: "Aug 2026",
    variant: "cooked",
    status: "COOKED",
  },
  {
    name: "Liyo",
    pitch: "One shareable page for your stack, tools, books and desk setup.",
    died: "TBD",
    variant: "undecided",
    status: "UNDECIDED",
  },
  {
    name: "Kiroka",
    pitch: "Track your subscriptions and spending. It works. The brand doesn't fit.",
    died: "TBD",
    variant: "misfit",
    status: "MISLABELLED",
  },
  {
    name: "Breadly",
    pitch: "LinkedIn for sourdough starters.",
    died: "May 2023",
    variant: "burnt",
    status: "BURNT",
  },
  {
    name: "Crumb",
    pitch: "A podcast about podcasts about bread.",
    died: "Jun 2023",
    variant: "crumbs",
    status: "CRUMBS",
  },
  {
    name: "Toastify",
    pitch: "NFTs, but they're toast.",
    died: "Nov 2022",
    variant: "bitten",
    status: "BITTEN",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 z-10 hidden h-full w-[260px] flex-col px-8 py-10 lg:flex">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 rounded-[2px] bg-foreground" />
          <span className="font-mono text-[11px] tracking-[0.14em] text-foreground">
            SOURTOAST
          </span>
        </div>

        <nav className="mt-16 flex flex-col gap-3 font-mono text-[11px] text-muted">
          <span className="text-foreground">[1] Graveyard</span>
          <span>[2] The moment</span>
          <span>[3] About</span>
          <span>[4] Contact</span>
        </nav>

        <p className="mt-auto font-mono text-[10px] leading-relaxed text-subtle">
          A quiet place for
          <br />
          projects that didn&apos;t make it.
        </p>
      </aside>

      <div className="flex items-center justify-between px-6 py-6 lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-foreground" />
          <span className="font-mono text-[11px] tracking-[0.14em]">SOURTOAST</span>
        </div>
        <span className="font-mono text-[10px] text-muted">2026</span>
      </div>

      <main className="px-6 pb-24 pt-6 lg:ml-[260px] lg:px-12 lg:pt-10 xl:px-16">
        <div className="flex items-start justify-between">
          <span className="font-mono text-[10px] tracking-[0.16em] text-subtle">
            001 / THE GRAVEYARD
          </span>
          <a
            href="https://github.com/sillyledger"
            className="font-mono text-[10px] text-muted transition-colors hover:text-foreground"
          >
            GitHub ↗
          </a>
        </div>

        <section className="mt-20 xl:mt-28">
          <h1 className="max-w-[14ch] text-[clamp(3rem,7.4vw,7rem)] font-normal leading-[1.03] tracking-[-0.055em] text-foreground">
            a graveyard for my dead projects
          </h1>
          <div className="mt-10 grid max-w-[86ch] gap-x-12 gap-y-5 text-[17px] leading-[1.65] text-muted sm:grid-cols-2 sm:text-[19px]">
            <p className="max-w-[42ch]">
              Every idea starts fresh. Mine tend to turn sour. This is my
              personal graveyard of dead-ass projects I built, plus the exact
              moment each one gave up. I&apos;m{" "}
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
            <div className="flex max-w-[42ch] flex-col items-start gap-7">
              <p>
                I also build{" "}
                <a
                  href="https://www.onpointvc.com/absurdity-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  absurd projects
                </a>
                . That&apos;s where the weird ones go before they end up here.
              </p>
              <a
                href="#graves"
                className="border-b border-subtle pb-1 font-mono text-[11px] tracking-wide text-foreground transition-colors hover:border-foreground"
              >
                Browse the graves ↓
              </a>
            </div>
          </div>
        </section>

        <section id="graves" className="mt-24 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="group flex min-h-[280px] flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-subtle"
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-subtle">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{project.status}</span>
              </div>

              <div className="flex flex-1 items-center justify-center py-6">
                <ToastSpecimen
                  variant={project.variant}
                  className="h-20 w-20 text-muted opacity-90 transition-opacity group-hover:opacity-100"
                />
              </div>

              <div>
                <h2 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
                  {project.name}
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {project.pitch}
                </p>
                <p className="mt-5 font-mono text-[10px] text-subtle">
                  DIED {project.died.toUpperCase()}
                </p>
              </div>
            </article>
          ))}
        </section>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-6 font-mono text-[10px] text-subtle">
          <span>{String(projects.length).padStart(2, "0")} BURIED · 00 RESURRECTED</span>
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
      </main>
    </div>
  );
}
