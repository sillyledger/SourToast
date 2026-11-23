"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/nav";

export function MobileNav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] text-muted"
      >
        <span
          className={`h-px w-5 bg-current transition-transform ${
            open ? "translate-y-[3px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-px w-5 bg-current transition-opacity ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`h-px w-5 bg-current transition-transform ${
            open ? "-translate-y-[3px] -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <nav className="absolute left-0 right-0 top-full z-30 border-b border-line bg-[#0a0a0a] px-6 py-5">
          <div className="flex flex-col gap-4">
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`font-mono text-[13px] tracking-wide transition-colors ${
                  active === item.key
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
