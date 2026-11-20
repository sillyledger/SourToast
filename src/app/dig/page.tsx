import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { DigForm } from "@/components/dig-form";

export const metadata: Metadata = {
  title: "Dig a Grave — SourToast",
  description: "Bury a project that went sour.",
};

export default function DigPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-pixel text-[9px] tracking-[0.25em] text-accent">
          NEW BURIAL
        </p>
        <h1 className="mt-5 font-pixel text-2xl leading-[1.6] text-foreground sm:text-4xl">
          DIG A GRAVE
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
          Fill in the details of your latest failure. This is a mockup — nothing
          actually gets buried. Yet.
        </p>
        <DigForm />
      </main>
      <footer className="px-5 pb-10 text-center font-pixel text-[8px] tracking-[0.2em] text-muted/50">
        BURIED WITH LOVE · © 2026 SOURTOAST
      </footer>
    </div>
  );
}
