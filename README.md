# Cybersecurity Toolkit for Nonprofits and Small Organizations

## Overview

A practical toolkit—documentation, templates, lightweight tooling, and playbooks—aimed at nonprofit and small organizations that lack dedicated security staff but still need credible baseline protections and incident readiness.

## Goals

- **Lower the barrier to sensible defaults.** Translate common frameworks (identity, patching, backups, email security) into small-team actions.
- **Reduce incident chaos.** Provide checklists for suspected compromise, comms drafts, and evidence preservation without requiring enterprise budgets.
- **Support grant and partnership conversations.** Supply language and evidence organizers that help nonprofits demonstrate due diligence proportionate to their risk.

## Intended audience

- Executive directors and operations leads responsible for IT without formal security titles
- Volunteer technical stewards managing Google Workspace, Microsoft 365, or modest on-prem setups
- Funders evaluating organizational cyber maturity at a proportionate level

## Scope (conceptual)

- Baseline inventories: assets, vendors, identities, MFA coverage, backups, and privileged access
- Policy templates scaled to nonprofit reality (acceptable use, device handling, vendor due diligence stubs)
- Optional scripts or packaged guidance for phishing resistance, DNS hygiene, and log visibility where feasible on free tiers

## Success criteria

- Organizations can adopt the toolkit incrementally across weeks—not as a waterfall project—with measurable improvements (for example MFA coverage, backup restores tested, phishing reporting enabled).

---

## Run locally

```bash
cd cybersecurity-toolkit-nonprofits
cp .env.example .env
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`. SQLite lives at `prisma/dev.db` (gitignored). Reference DDL is in `schema.sql`.

### Stack

- **Next.js 14** (App Router) + TypeScript + Tailwind
- **Prisma** + **SQLite** for portable data and synced checklist/assessment history
- Seeded content: checklists, resources (markdown), assessment, incident playbook, due diligence items

### Deploy notes

- Set `DATABASE_URL` if you move off the default SQLite file URL in `schema.prisma`.
- For anonymous org IDs, the app uses `localStorage` key `nonprofit-cyber-org-id`; clear storage to reset progress.
