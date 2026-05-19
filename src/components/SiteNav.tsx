import Link from "next/link";

const links = [
  { href: "/checklist", label: "Checklist" },
  { href: "/assessment", label: "Assessment" },
  { href: "/resources", label: "Resources" },
  { href: "/incident", label: "Incident" },
  { href: "/due-diligence", label: "Due diligence" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
            NP
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink group-hover:text-accent">Nonprofit Security Toolkit</p>
            <p className="text-xs text-ink-muted">Baseline protections, sized right</p>
          </div>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-ink-muted transition hover:bg-surface hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/checklist"
          className="rounded-lg bg-ink px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-ink/90 md:hidden"
        >
          Start
        </Link>
      </div>
      <div className="border-t border-surface-border bg-surface/80 px-4 py-2 md:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full border border-surface-border bg-white px-3 py-1 text-xs font-medium text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
