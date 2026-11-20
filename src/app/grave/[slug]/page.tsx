import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { graves, getGrave } from "@/lib/graves";
import { PixelToast } from "@/components/pixel-toast";
import { SiteNav } from "@/components/site-nav";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return graves.map((grave) => ({ slug: grave.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const grave = getGrave(slug);
  return {
    title: grave ? `${grave.name} — SourToast Graveyard` : "Not found — SourToast",
  };
}

export default async function GravePage({ params }: Props) {
  const { slug } = await params;
  const grave = getGrave(slug);
  if (!grave) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/graveyard"
          className="font-pixel text-[9px] tracking-wider text-muted transition-colors hover:text-accent"
        >
          ← BACK TO GRAVEYARD
        </Link>

        <div className="mt-10 grid gap-8 lg:grid-cols-[300px_1fr]">
          <div className="relative flex flex-col items-center rounded-2xl border border-white/10 bg-[#0e0e0d] px-6 py-10">
            <span className="font-pixel text-[8px] tracking-[0.25em] text-muted">
              R.I.P.
            </span>
            <div className="mt-8 flex h-40 w-40 items-center justify-center rounded-t-full border-4 border-[#2a2119] bg-[#1a1510]">
              <PixelToast mood="sour" className="h-24 w-24" />
            </div>
            <h1 className="mt-8 text-center font-pixel text-base leading-relaxed text-foreground">
              {grave.name}
            </h1>
            <p className="mt-3 text-center text-sm text-muted">{grave.pitch}</p>
            <div className="mt-8 w-full space-y-3 border-t border-white/10 pt-6 font-pixel text-[8px] tracking-wider">
              <Row label="BORN" value={grave.born} />
              <Row label="DIED" value={grave.died} />
              <Row label="LIVED" value={grave.lifespan} />
              <Row label="CAUSE" value={grave.cause.toUpperCase()} />
            </div>
          </div>

          <div>
            <p className="font-pixel text-[9px] tracking-[0.25em] text-accent">
              CASE FILE / {grave.slug.toUpperCase()}
            </p>
            <h2 className="mt-4 font-pixel text-xl leading-[1.6] text-foreground">
              HOW IT WENT SOUR
            </h2>

            <div className="mt-10 space-y-8">
              {grave.story.map((step) => (
                <div key={step.label} className="relative border-l border-white/10 pl-6">
                  <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-accent" />
                  <p className="font-pixel text-[8px] tracking-widest text-accent">
                    {step.label}
                  </p>
                  <h3 className="mt-3 text-lg font-medium text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="font-pixel text-[8px] tracking-widest text-muted">
                FINAL WORDS
              </p>
              <blockquote className="mt-4 text-lg leading-relaxed text-foreground/90">
                “{grave.epitaph}”
              </blockquote>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between font-pixel text-[8px] tracking-widest text-muted">
                <span>SOURNESS LEVEL</span>
                <span className="text-accent">{grave.sourness}/10</span>
              </div>
              <div className="mt-4 flex gap-1.5">
                {Array.from({ length: 10 }, (_, i) => (
                  <span
                    key={i}
                    className={`h-3 flex-1 rounded-sm ${
                      i < grave.sourness ? "bg-accent" : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="px-5 pb-10 text-center font-pixel text-[8px] tracking-[0.2em] text-muted/50">
        BURIED WITH LOVE · © 2026 SOURTOAST
      </footer>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="shrink-0 text-muted">{label}</span>
      <span className="text-right leading-relaxed text-foreground/80">{value}</span>
    </div>
  );
}
