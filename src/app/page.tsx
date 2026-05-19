import Link from "next/link";

const highlights = [
  {
    title: "Baseline inventory & MFA",
    body: "Prioritized tasks for identity, email, devices, backups, and vendors—written for teams wearing many hats.",
  },
  {
    title: "Incident calm",
    body: "First-hour containment ideas, identity recovery, and comms scaffolding so chaos does not become the plan.",
  },
  {
    title: "Funder conversations",
    body: "Evidence tips and language that demonstrate proportionate diligence without enterprise theatre.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.15fr,0.85fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Nonprofit &amp; small-org scale
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            A cybersecurity toolkit that respects your constraints.
          </h1>
          <p className="text-lg leading-relaxed text-ink-muted">
            Sensible defaults, printable playbooks, and honest language for teams without dedicated security staff.
            Adopt it in weeks—improve MFA coverage, backups you have actually restored, and vendor visibility.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/checklist"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent/90"
            >
              Open interactive checklist
            </Link>
            <Link
              href="/assessment"
              className="inline-flex items-center justify-center rounded-lg border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:border-accent/40"
            >
              Run maturity self-check
            </Link>
          </div>
          <p className="text-sm text-ink-muted">
            Progress can sync to the local database from this browser using an anonymous ID stored in local storage.
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-muted">What you get</h2>
          <ul className="mt-4 space-y-4">
            {highlights.map((h) => (
              <li key={h.title} className="rounded-xl bg-surface p-4">
                <p className="font-semibold text-ink">{h.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{h.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Link
          href="/resources"
          className="group rounded-2xl border border-surface-border bg-white p-6 shadow-sm transition hover:border-accent/50"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Library</p>
          <h3 className="mt-3 text-xl font-semibold text-ink group-hover:text-accent">Policies &amp; briefs</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Starter acceptable use, vendor screens, DNS guidance, and board-ready language.
          </p>
        </Link>
        <Link
          href="/incident"
          className="group rounded-2xl border border-surface-border bg-white p-6 shadow-sm transition hover:border-accent/50"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Playbook</p>
          <h3 className="mt-3 text-xl font-semibold text-ink group-hover:text-accent">Incident response</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            First-hour steps, identity recovery, and copy-ready holding statements.
          </p>
        </Link>
        <Link
          href="/due-diligence"
          className="group rounded-2xl border border-surface-border bg-white p-6 shadow-sm transition hover:border-accent/50"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Evidence</p>
          <h3 className="mt-3 text-xl font-semibold text-ink group-hover:text-accent">Due diligence packet</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Organizers for grants and partnerships with proportionate proof, not checkbox fatigue.
          </p>
        </Link>
      </section>
    </div>
  );
}
