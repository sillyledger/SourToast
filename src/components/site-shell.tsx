import Link from "next/link";
import { AngryToast } from "./angry-toast";
import { ArrowUpRight } from "./arrow-up-right";
import { MobileNav } from "./mobile-nav";
import { NAV } from "@/lib/nav";

export function SiteShell({
  active,
  children,
}: {
  active: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 z-10 hidden h-full w-[260px] flex-col px-8 py-10 lg:flex">
        <Link href="/" className="flex items-center gap-3">
          <AngryToast className="h-7 w-7" />
          <span className="font-mono text-[11px] tracking-[0.14em] text-foreground">
            SOURTOAST
          </span>
        </Link>

        <nav className="mt-16 flex flex-col gap-3">
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`font-mono text-[13px] tracking-wide transition-colors hover:text-foreground ${
                active === item.key ? "text-foreground" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="relative lg:hidden">
        <div className="flex items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center gap-2.5">
            <AngryToast className="h-6 w-6" />
            <span className="font-mono text-[11px] tracking-[0.14em]">
              SOURTOAST
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-muted">2026</span>
            <MobileNav active={active} />
          </div>
        </div>
      </div>

      <main className="px-6 pb-24 pt-2 lg:ml-[260px] lg:px-12 lg:pt-9 xl:px-16">
        <div className="flex justify-end">
          <a
            href="https://github.com/sillyledger"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] text-muted transition-colors hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="ml-1 inline-block h-2.5 w-2.5" />
          </a>
        </div>
        {children}
      </main>
    </div>
  );
}
