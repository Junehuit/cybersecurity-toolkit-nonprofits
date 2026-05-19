"use client";

import { getOrCreateExternalId } from "@/lib/org-id";
import { useCallback, useEffect, useMemo, useState } from "react";

type Answer = { id: string; label: string; score: number; order: number };
type Question = { id: string; prompt: string; category: string; order: number; answers: Answer[] };

function bandForRatio(ratio: number): string {
  if (ratio < 0.35) return "Emerging";
  if (ratio < 0.65) return "Establishing";
  if (ratio < 0.85) return "Maturing";
  return "Resilient";
}

function guidanceForBand(band: string): string {
  switch (band) {
    case "Emerging":
      return "Focus on MFA for admins, password manager rollout, and proving a backup restore—cheap wins that reduce the biggest nonprofit risks.";
    case "Establishing":
      return "Tighten vendor visibility, rehearse incident comms, and schedule patches; you already have momentum—make it repeatable.";
    case "Maturing":
      return "Measure phishing reporting, cut integration sprawl, and document privileged access exports; you are ready for proportionate assurance work.";
    case "Resilient":
      return "Maintain testing cadence and board updates; invest in tabletop exercises and peer mentoring for smaller partners.";
    default:
      return "";
  }
}

export function AssessmentClient({ questions }: { questions: Question[] }) {
  const sorted = useMemo(
    () =>
      [...questions]
        .sort((a, b) => a.order - b.order)
        .map((q) => ({
          ...q,
          answers: [...q.answers].sort((a, b) => a.order - b.order),
        })),
    [questions]
  );

  const [selections, setSelections] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    const externalId = getOrCreateExternalId();
    void fetch("/api/org", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ externalId }),
    }).catch(() => {});
  }, []);

  const totals = useMemo(() => {
    let total = 0;
    let max = 0;
    for (const q of sorted) {
      const top = Math.max(...q.answers.map((a) => a.score));
      max += top;
      const choice = q.answers.find((a) => a.id === selections[q.id]);
      if (choice) total += choice.score;
    }
    const answered = Object.keys(selections).length;
    return { total, max, answered, ratio: max ? total / max : 0 };
  }, [sorted, selections]);

  const band = bandForRatio(totals.ratio);

  const onSelect = useCallback((questionId: string, answerId: string) => {
    setSelections((prev) => ({ ...prev, [questionId]: answerId }));
  }, []);

  const saveResult = useCallback(async () => {
    if (totals.answered < sorted.length) return;
    const externalId = getOrCreateExternalId();
    setSaved(null);
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          externalId,
          totalScore: totals.total,
          maxScore: totals.max,
          band,
        }),
      });
      if (!res.ok) throw new Error("bad");
      setSaved("Saved result for this browser ID.");
    } catch {
      setSaved("Could not save to server—scores above still reflect your selections.");
    }
  }, [band, sorted.length, totals.answered, totals.max, totals.total]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-2xl border border-surface-border bg-white p-6 shadow-sm lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-ink">Score snapshot</p>
          <p className="mt-2 text-3xl font-semibold text-ink">
            {totals.total}/{totals.max}
          </p>
          <p className="text-sm text-ink-muted">
            {totals.answered} of {sorted.length} questions answered · band:{" "}
            <span className="font-semibold text-accent">{band}</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{guidanceForBand(band)}</p>
        </div>
        <div className="rounded-xl bg-surface p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">How to use</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
            <li>Bring ED, finance, and whoever owns your Google/Microsoft tenant into the conversation.</li>
            <li>Be honest—understating maturity does not help funders; overstating creates fragile trust.</li>
            <li>Pick one gap from your lowest-scoring answers and schedule it for this quarter.</li>
          </ul>
          <button
            type="button"
            onClick={() => void saveResult()}
            disabled={totals.answered < sorted.length}
            className="mt-4 w-full rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save result to server
          </button>
          {saved ? <p className="mt-2 text-xs text-ink-muted">{saved}</p> : null}
        </div>
      </div>

      <div className="space-y-6">
        {sorted.map((q) => (
          <fieldset key={q.id} className="rounded-2xl border border-surface-border bg-white p-6 shadow-sm">
            <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-accent">{q.category}</legend>
            <p className="mt-2 text-lg font-semibold text-ink">{q.prompt}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {q.answers.map((a) => {
                const selected = selections[q.id] === a.id;
                return (
                  <label
                    key={a.id}
                    className={`flex cursor-pointer flex-col rounded-xl border p-4 transition ${
                      selected ? "border-accent bg-accent-soft" : "border-surface-border bg-surface/60 hover:border-accent/40"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        className="mt-1"
                        name={q.id}
                        checked={selected}
                        onChange={() => onSelect(q.id, a.id)}
                      />
                      <span className="text-sm font-medium text-ink">{a.label}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
