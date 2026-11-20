import Link from "next/link";
import { PixelToast } from "./pixel-toast";

export function SiteNav() {
  return (
    <header className="relative z-20 w-full border-b border-white/10 bg-[#0a0a0b]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <PixelToast mood="fresh" className="h-7 w-7" />
          <span className="font-pixel text-[10px] tracking-[0.1em] text-foreground sm:text-xs">
            SOURTOAST
          </span>
        </Link>
        <nav className="flex items-center gap-5 sm:gap-8">
          <Link
            href="/graveyard"
            className="font-pixel text-[9px] tracking-wider text-muted transition-colors hover:text-accent sm:text-[10px]"
          >
            GRAVEYARD
          </Link>
          <Link
            href="/dig"
            className="font-pixel text-[9px] tracking-wider text-muted transition-colors hover:text-accent sm:text-[10px]"
          >
            DIG A GRAVE
          </Link>
        </nav>
      </div>
    </header>
  );
}
