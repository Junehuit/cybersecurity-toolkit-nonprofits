import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Grant & partner due diligence",
};

export default async function DueDiligencePage() {
  const items = await prisma.dueDiligenceItem.findMany({ orderBy: { order: "asc" } });
  const grouped = items.reduce<Record<string, typeof items>>((acc, item) => {
    acc[item.area] = acc[item.area] ? [...acc[item.area], item] : [item];
    return acc;
  }, {});

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Evidence you can collect</p>
        <h1 className="text-4xl font-semibold text-ink">Due diligence organizer</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
          Pair each item with an artifact (screenshots with sensitive fields removed, dated notes, board minutes). The
          point is to show seriousness—not to pretend you run a SOC.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {Object.entries(grouped).map(([area, rows]) => (
          <section key={area} className="rounded-2xl border border-surface-border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-ink">{area}</h2>
            <ul className="mt-4 space-y-4">
              {rows.map((row) => (
                <li key={row.id} className="rounded-xl bg-surface p-4">
                  <p className="font-semibold text-ink">{row.item}</p>
                  {row.evidenceTip ? (
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      <span className="font-semibold text-ink">Evidence tip: </span>
                      {row.evidenceTip}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
