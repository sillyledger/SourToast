"use client";

import { useState } from "react";
import { PixelToast } from "./pixel-toast";

const CAUSES = [
  "Ran out of steam",
  "Nobody cared",
  "Bug from hell",
  "Competitor ate my lunch",
  "The idea was dumb",
  "Other (still embarrassing)",
];

const inputClass =
  "mt-2 w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent/60";

export function DigForm() {
  const [name, setName] = useState("My Failed Project");
  const [pitch, setPitch] = useState("A brilliant idea that didn't make it.");
  const [died, setDied] = useState("Nov 2026");
  const [cause, setCause] = useState(CAUSES[0]);
  const [sourness, setSourness] = useState(7);
  const [buried, setBuried] = useState(false);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_340px]">
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          setBuried(true);
        }}
      >
        <label className="block">
          <span className="font-pixel text-[8px] tracking-widest text-muted">
            PROJECT NAME
          </span>
          <input
            className={inputClass}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Toastly"
          />
        </label>

        <label className="block">
          <span className="font-pixel text-[8px] tracking-widest text-muted">
            ONE-LINE PITCH
          </span>
          <input
            className={inputClass}
            value={pitch}
            onChange={(event) => setPitch(event.target.value)}
            placeholder="Uber, but for bread"
          />
        </label>

        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="font-pixel text-[8px] tracking-widest text-muted">
              DATE OF DEATH
            </span>
            <input
              className={inputClass}
              value={died}
              onChange={(event) => setDied(event.target.value)}
              placeholder="Nov 2026"
            />
          </label>

          <label className="block">
            <span className="font-pixel text-[8px] tracking-widest text-muted">
              CAUSE OF DEATH
            </span>
            <select
              className={inputClass}
              value={cause}
              onChange={(event) => setCause(event.target.value)}
            >
              {CAUSES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <span className="font-pixel text-[8px] tracking-widest text-muted">
            HOW IT WENT SOUR
          </span>
          <textarea
            className={`${inputClass} min-h-28 resize-y`}
            defaultValue="One Tuesday it just stopped making sense..."
          />
        </label>

        <label className="block">
          <span className="flex items-center justify-between font-pixel text-[8px] tracking-widest text-muted">
            <span>SOURNESS LEVEL</span>
            <span className="text-accent">{sourness}/10</span>
          </span>
          <input
            type="range"
            min={1}
            max={10}
            value={sourness}
            onChange={(event) => setSourness(Number(event.target.value))}
            className="mt-4 w-full accent-[#d9a066]"
          />
        </label>

        <button
          type="submit"
          className="rounded-full bg-accent px-7 py-3 font-pixel text-[9px] tracking-wider text-[#1a1208] transition-opacity hover:opacity-85"
        >
          BURY IT →
        </button>

        {buried && (
          <p className="font-pixel text-[8px] leading-relaxed text-accent">
            BURIED! (NOT REALLY — THIS IS A MOCKUP)
          </p>
        )}
      </form>

      <aside className="h-fit rounded-2xl border border-white/10 bg-[#0e0e0d] p-6 lg:sticky lg:top-8">
        <p className="font-pixel text-[8px] tracking-[0.2em] text-muted">
          LIVE PREVIEW
        </p>
        <div className="mt-6 flex flex-col items-center text-center">
          <span className="font-pixel text-[8px] tracking-[0.25em] text-muted">
            R.I.P.
          </span>
          <div className="mt-6 flex h-32 w-32 items-center justify-center rounded-t-full border-4 border-[#2a2119] bg-[#1a1510]">
            <PixelToast mood="sour" className="h-20 w-20" />
          </div>
          <h2 className="mt-6 font-pixel text-xs leading-relaxed text-foreground">
            {name || "UNTITLED"}
          </h2>
          <p className="mt-3 text-sm text-muted">{pitch}</p>
          <div className="mt-6 w-full space-y-2 border-t border-white/10 pt-5 font-pixel text-[8px] tracking-wider">
            <div className="flex justify-between gap-3">
              <span className="text-muted">DIED</span>
              <span className="text-foreground/80">{died}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted">CAUSE</span>
              <span className="text-right text-foreground/80">{cause}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted">SOUR</span>
              <span className="text-accent">{sourness}/10</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
