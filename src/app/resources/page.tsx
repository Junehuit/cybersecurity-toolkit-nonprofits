import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Resource library",
};

export default async function ResourcesPage() {
  const resources = await prisma.resource.findMany({ orderBy: { order: "asc" } });

  const grouped = resources.reduce<Record<string, typeof resources>>((acc, r) => {
    acc[r.category] = acc[r.category] ? [...acc[r.category], r] : [r];
    return acc;
  }, {});

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Templates &amp; briefs</p>
        <h1 className="text-4xl font-semibold text-ink">Resource library</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
          Copy, adapt, and localize placeholders in brackets. Have counsel review anything binding—this is a pragmatic
          starting point, not legal advice.
        </p>
      </div>

      <div className="space-y-8">
        {Object.entries(grouped).map(([category, items]) => (
          <section key={category} className="space-y-4">
            <h2 className="text-xl font-semibold text-ink">{category}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((item) => (
                <Link
                  key={item.id}
                  href={`/resources/${item.slug}`}
                  className="rounded-2xl border border-surface-border bg-white p-5 shadow-sm transition hover:border-accent/50"
                >
                  <p className="text-lg font-semibold text-ink">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.excerpt}</p>
                  <p className="mt-3 text-sm font-semibold text-accent">Read</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
