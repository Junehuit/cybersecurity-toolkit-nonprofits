import type { Metadata } from "next";
import { AssessmentClient } from "@/components/AssessmentClient";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Maturity self-check",
};

export default async function AssessmentPage() {
  const questions = await prisma.assessmentQuestion.findMany({
    orderBy: { order: "asc" },
    include: { answers: true },
  });

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Five honest questions</p>
        <h1 className="text-4xl font-semibold text-ink">Proportionate maturity snapshot</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
          This is not a certification—use it to start conversations with leadership and to pick the next increment
          of work. Saving stores a score row tied to your browser ID for continuity across sessions on this deployment.
        </p>
      </div>
      <AssessmentClient questions={questions} />
    </div>
  );
}
