export function SiteFooter() {
  return (
    <footer className="border-t border-surface-border bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-ink-muted sm:px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>
          This toolkit offers education, not legal advice. Adapt controls to your jurisdiction, insurance, and counsel.
        </p>
        <p className="font-mono text-xs text-ink/60">SQLite + Prisma · Next.js · Deploy anywhere</p>
      </div>
    </footer>
  );
}
