import type { Metadata } from "next";
import { CopyBlock } from "@/components/CopyBlock";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Incident response playbook",
};

export default async function IncidentPage() {
  const sections = await prisma.playbookSection.findMany({
    orderBy: { order: "asc" },
    include: { steps: { orderBy: { order: "asc" } } },
  });

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">When things go wrong</p>
        <h1 className="text-4xl font-semibold text-ink">Incident response playbook</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
          Use this as a pacing guide, not a substitute for counsel or your cyber insurer. Slow down, designate a lead,
          and document decisions with timestamps.
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.id} className="rounded-2xl border border-surface-border bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-ink">{section.title}</h2>
            <ol className="mt-6 space-y-6">
              {section.steps.map((step, idx) => (
                <li key={step.id} className="rounded-xl border border-surface-border bg-surface/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Step {idx + 1}: {step.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.detail}</p>
                  {step.template ? (
                    <div className="mt-3 rounded-lg border border-dashed border-accent/40 bg-white p-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Template</p>
                      <pre className="mt-2 whitespace-pre-wrap text-sm text-ink">{step.template}</pre>
                      <CopyBlock text={step.template} label="Copy template" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
