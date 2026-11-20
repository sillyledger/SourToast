import type { Metadata } from "next";
import Link from "next/link";
import { graves } from "@/lib/graves";
import { PixelToast } from "@/components/pixel-toast";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "The Graveyard — SourToast",
  description: "Where good ideas go to get moldy.",
};

export default function GraveyardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-pixel text-[9px] tracking-[0.2em] text-accent">
              EST. WHENEVER
            </p>
            <h1 className="mt-5 font-pixel text-2xl leading-[1.6] tracking-tight text-foreground sm:text-4xl">
              THE STARTUP
              <br />
              GRAVEYARD
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
              Where good ideas go to get moldy. Every project started as fresh
              toast. Click a headstone to see exactly when it went sour.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            <Stat value={String(graves.length).padStart(2, "0")} label="BURIED" />
            <Stat value="100%" label="SOUR" />
            <Stat value="00" label="RISEN" />
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {graves.map((grave, index) => (
            <Link
              key={grave.slug}
              href={`/grave/${grave.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.04]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-white/10 bg-[#10100f]">
                  <PixelToast mood="sour" className="h-14 w-14" />
                </div>
                <span className="font-pixel text-[8px] tracking-widest text-muted/70">
                  R.I.P. #{String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-6 font-pixel text-sm leading-relaxed text-foreground group-hover:text-accent">
                {grave.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {grave.pitch}
              </p>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4 font-pixel text-[8px] tracking-wider text-muted/80">
                <span>DIED {grave.died.toUpperCase()}</span>
                <span className="text-accent">SOUR {grave.sourness}/10</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl border border-dashed border-white/15 px-6 py-8 sm:flex-row">
          <p className="text-sm text-muted">
            Got a project that went sour? There&apos;s always room for one more.
          </p>
          <Link
            href="/dig"
            className="rounded-full bg-accent px-6 py-3 font-pixel text-[9px] tracking-wider text-[#1a1208] transition-opacity hover:opacity-85"
          >
            DIG A NEW GRAVE →
          </Link>
        </div>
      </main>
      <footer className="px-5 pb-10 text-center font-pixel text-[8px] tracking-[0.2em] text-muted/50">
        BURIED WITH LOVE · © 2026 SOURTOAST
      </footer>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-[72px] flex-col items-center rounded-xl border border-white/10 bg-white/[0.02] px-3 py-4 sm:min-w-[100px]">
      <span className="font-pixel text-base text-accent sm:text-2xl">{value}</span>
      <span className="mt-2 font-pixel text-[7px] tracking-widest text-muted">
        {label}
      </span>
    </div>
  );
}
