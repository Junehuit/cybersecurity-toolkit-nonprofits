"use client";

import { getOrCreateExternalId, ORG_STORAGE_KEY } from "@/lib/org-id";
import { useCallback, useEffect, useMemo, useState } from "react";

type Item = { id: string; title: string; description: string; rationale: string | null; order: number };
type Category = { id: string; name: string; slug: string; order: number; items: Item[] };

export function ChecklistClient({ categories }: { categories: Category[] }) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const totals = useMemo(() => {
    const all = categories.flatMap((c) => c.items);
    return { done: completed.size, all: all.length };
  }, [categories, completed]);

  useEffect(() => {
    const externalId = getOrCreateExternalId();
    void (async () => {
      try {
        await fetch("/api/org", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ externalId }),
        });
        const res = await fetch(`/api/checklist?externalId=${encodeURIComponent(externalId)}`);
        if (res.ok) {
          const data = (await res.json()) as { completedIds?: string[] };
          setCompleted(new Set(data.completedIds ?? []));
        }
      } catch {
        setSyncError("Working offline—checkboxes will update locally but may not sync.");
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  const toggle = useCallback(
    async (itemId: string) => {
      const externalId =
        typeof window !== "undefined" ? window.localStorage.getItem(ORG_STORAGE_KEY) ?? getOrCreateExternalId() : "";
      const next = new Set(completed);
      const willComplete = !next.has(itemId);
      if (willComplete) next.add(itemId);
      else next.delete(itemId);
      setCompleted(next);
      setBusyId(itemId);
      setSyncError(null);
      try {
        const res = await fetch("/api/checklist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ externalId, itemId, completed: willComplete }),
        });
        if (!res.ok) throw new Error("Save failed");
      } catch {
        setSyncError("Could not reach server—your toggles still show here, but may not sync.");
      } finally {
        setBusyId(null);
      }
    },
    [completed]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-surface-border bg-white p-4 shadow-sm">
        <div>
          <p className="text-sm font-semibold text-ink">Progress</p>
          <p className="text-sm text-ink-muted">
            {!hydrated ? "Loading your saved tasks…" : `${totals.done} of ${totals.all} tasks marked for this browser.`}
          </p>
        </div>
        <div className="h-2 flex-1 min-w-[120px] rounded-full bg-surface">
          <div
            className="h-2 rounded-full bg-accent transition-all"
            style={{ width: `${totals.all ? Math.round((totals.done / totals.all) * 100) : 0}%` }}
          />
        </div>
      </div>
      {syncError ? (
        <p className="rounded-lg border border-warn/40 bg-warn-soft px-4 py-3 text-sm text-warn" role="status">
          {syncError}
        </p>
      ) : null}

      <div className="space-y-10">
        {categories.map((cat) => (
          <section key={cat.id} className="rounded-2xl border border-surface-border bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">Category</p>
                <h2 className="text-2xl font-semibold text-ink">{cat.name}</h2>
              </div>
            </div>
            <ul className="mt-6 space-y-4">
              {cat.items.map((item) => {
                const isDone = completed.has(item.id);
                return (
                  <li
                    key={item.id}
                    className={`rounded-xl border p-4 transition ${
                      isDone ? "border-ok/40 bg-ok-soft/40" : "border-surface-border bg-surface/60"
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2">
                        <p className="font-semibold text-ink">{item.title}</p>
                        <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
                        {item.rationale ? (
                          <p className="text-sm leading-relaxed text-ink/80">
                            <span className="font-semibold text-ink">Why it matters: </span>
                            {item.rationale}
                          </p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => void toggle(item.id)}
                        disabled={busyId === item.id}
                        className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                          isDone
                            ? "border border-ok bg-white text-ok"
                            : "bg-ink text-white hover:bg-ink/90"
                        } disabled:opacity-60`}
                      >
                        {busyId === item.id ? "Saving…" : isDone ? "Mark not done" : "Mark done"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
