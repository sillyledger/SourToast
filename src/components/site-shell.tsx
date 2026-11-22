import Link from "next/link";

const NAV = [
  { key: "graveyard", label: "Graveyard", href: "/" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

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
          <span className="h-3 w-3 rounded-[2px] bg-foreground" />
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

      <div className="flex items-center justify-between px-6 py-6 lg:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-foreground" />
          <span className="font-mono text-[11px] tracking-[0.14em]">SOURTOAST</span>
        </Link>
        <span className="font-mono text-[10px] text-muted">2026</span>
      </div>

      <main className="px-6 pb-24 pt-2 lg:ml-[260px] lg:px-12 lg:pt-9 xl:px-16">
        <div className="flex justify-end">
          <a
            href="https://github.com/sillyledger"
            className="font-mono text-[10px] text-muted transition-colors hover:text-foreground"
          >
            GitHub ↗
          </a>
        </div>
        {children}
      </main>
    </div>
  );
}
