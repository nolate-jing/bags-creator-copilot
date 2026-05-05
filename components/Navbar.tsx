import Link from "next/link";

const navItems = [
  { href: "/create", label: "Create" },
  { href: "/fit-check", label: "Fit Check" },
  { href: "/launch-kit", label: "Launch Kit" },
  { href: "/fee-planner", label: "Fee Planner" },
  { href: "/learn", label: "Learn" },
  { href: "/export", label: "Export" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="container-page flex min-h-16 items-center justify-between gap-6">
        <Link href="/" className="text-base font-bold text-ink">
          Bags Creator Copilot
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/create"
          className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Start
        </Link>
      </nav>
    </header>
  );
}
