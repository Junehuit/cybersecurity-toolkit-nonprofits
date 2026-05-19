import type { Metadata } from "next";
import { ChecklistClient } from "@/components/ChecklistClient";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Interactive checklist",
};

export default async function ChecklistPage() {
  const categories = await prisma.checklistCategory.findMany({
    orderBy: { order: "asc" },
    include: { items: { orderBy: { order: "asc" } } },
  });

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Operational roadmap</p>
        <h1 className="text-4xl font-semibold text-ink">Do-now cybersecurity checklist</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
          Tasks are ordered from identity through vendors. Chip away weekly—perfection is not the goal; durable habits
          are. Your browser stores an anonymous ID so progress can sync to the local database when the server is
          available.
        </p>
      </div>
      <ChecklistClient categories={categories} />
    </div>
  );
}
