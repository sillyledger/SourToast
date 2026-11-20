import Link from "next/link";
import { PixelToast } from "@/components/pixel-toast";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-20">
        <div
          aria-hidden="true"
          className="animate-gentle-glow pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-[70%] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(217,160,102,0.20), transparent 65%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <PixelToast mood="fresh" className="mb-8 h-16 w-16" />

          <span className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-pixel text-[8px] font-medium tracking-[0.08em] text-muted backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            SOMETHING WARM IS COMING
          </span>

          <h1 className="text-[clamp(3.5rem,12vw,8rem)] leading-none font-semibold tracking-[-0.06em]">
            <span className="bg-gradient-to-b from-foreground via-foreground to-accent/70 bg-clip-text text-transparent">
              SourToast
            </span>
          </h1>

          <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted sm:text-lg">
            A quiet little corner of the internet. Warm ideas, gently served.
          </p>

          <Link
            href="/graveyard"
            className="mt-10 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-all duration-300 hover:bg-accent hover:shadow-[0_0_30px_rgba(217,160,102,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Enter the graveyard
          </Link>

          <p className="mt-5 font-pixel text-[8px] tracking-[0.15em] text-muted/60">
            THE GAMES COME LATER
          </p>
        </div>

        <footer className="absolute bottom-8 text-xs tracking-[0.08em] text-muted/60">
          © 2026 SOURTOAST
        </footer>
      </main>
    </div>
  );
}
