import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.checklistCompletion.deleteMany();
  await prisma.assessmentResult.deleteMany();
  await prisma.organization.deleteMany();
  await prisma.assessmentAnswer.deleteMany();
  await prisma.assessmentQuestion.deleteMany();
  await prisma.checklistItem.deleteMany();
  await prisma.checklistCategory.deleteMany();
  await prisma.resource.deleteMany();
  await prisma.playbookStep.deleteMany();
  await prisma.playbookSection.deleteMany();
  await prisma.dueDiligenceItem.deleteMany();

  const categories = [
    {
      name: "Identity & access",
      slug: "identity-access",
      order: 0,
      items: [
        {
          title: "Require MFA for all administrator and email accounts",
          description:
            "Turn on multi-factor authentication for Google Workspace, Microsoft 365, donor CRM admins, and any account that can reset passwords or access finances.",
          rationale:
            "Credential theft is the most common entry point; MFA breaks most bulk phishing and password reuse attacks.",
          order: 0,
        },
        {
          title: "Separate shared mailboxes from individual identities",
          description:
            "Use named accounts (not info@ on five devices) for day-to-day work; use aliases and groups for shared inboxes where possible.",
          rationale:
            "Shared credentials hide who did what and complicate off-boarding when volunteers rotate.",
          order: 1,
        },
        {
          title: "Document who has privileged access",
          description:
            "List domain admins, billing owners, DNS/website hosts, and anyone with full export on your database.",
          rationale:
            "Attackers target these accounts first; inventory makes reviews and incident response faster.",
          order: 2,
        },
      ],
    },
    {
      name: "Email & phishing resistance",
      slug: "email-phishing",
      order: 1,
      items: [
        {
          title: "Enable anti-phishing features your provider ships",
          description:
            "Turn on spoof protection, suspicious link warnings, and attachment sandboxing in M365/Google.",
          rationale: "Most nonprofits live in email—defaults materially reduce successful phish.",
          order: 0,
        },
        {
          title: "Give staff a clear “report phish” path",
          description:
            "Publish one sentence in onboarding: use the built-in report button; escalate payment-change requests by phone.",
          rationale:
            "Fast reporting limits lateral movement when someone clicks something suspicious.",
          order: 1,
        },
        {
          title: "Tag external email banners (if available)",
          description:
            "Visual banners for messages from outside the organization reduce mis-clicks on fake exec messages.",
          rationale: "Low-cost nudge that helps busy teams slow down on risky mail.",
          order: 2,
        },
      ],
    },
    {
      name: "Devices & patching",
      slug: "devices-patching",
      order: 2,
      items: [
        {
          title: "Turn on automatic updates for OS and browsers",
          description:
            "Ensure all staff/volunteer laptops and tablets apply security updates within a week of release.",
          rationale: "Exploit kits routinely chain public bugs—patching closes free wins for attackers.",
          order: 0,
        },
        {
          title: "Full-disk encryption on portable machines",
          description:
            "Enable FileVault (Mac) or BitLocker (Windows) on any device that leaves the office or holds donor data.",
          rationale: "Lost hardware should not become a data breach report.",
          order: 1,
        },
        {
          title: "Screen lock after 5 minutes",
          description:
            "Require password, PIN, or biometrics to resume from sleep on shared or portable systems.",
          rationale: "Shoulder surfing and cafe theft are common; quick locks limit harm.",
          order: 2,
        },
      ],
    },
    {
      name: "Backups & recovery",
      slug: "backups-recovery",
      order: 3,
      items: [
        {
          title: "3-2-1 backups for critical systems",
          description:
            "Three copies, two media types, one off-site—at least for finance, CRM, and website source.",
          rationale: "Ransomware and host failures are survivable when restores are tested.",
          order: 0,
        },
        {
          title: "Test a restore quarterly",
          description:
            "Pick a non-production snapshot and prove you can recover files or a VM within your recovery target.",
            rationale: "Untested backups are often incomplete or misconfigured.",
          order: 1,
        },
        {
          title: "Protect backup admin credentials",
          description:
            "Use separate MFA-backed accounts for backup consoles; do not reuse workstation passwords.",
          rationale: "Attackers delete backups first when they have admin access.",
          order: 2,
        },
      ],
    },
    {
      name: "Vendors & data",
      slug: "vendors-data",
      order: 4,
      items: [
        {
          title: "Maintain a vendor register with data categories",
          description:
            "For each SaaS: what data it stores, who administers it, contract date, and breach notification contact.",
          rationale: "Funders and insurers increasingly ask for proportionate vendor visibility.",
          order: 0,
        },
        {
          title: "Minimum access for integrations",
          description:
            "Remove unused OAuth apps, Zapier flows, and API keys; rotate keys after staff transitions.",
          rationale: "Stale integrations are a frequent compromise path.",
          order: 1,
        },
        {
          title: "Data retention tied to mission need",
          description:
            "Align retention for donor PII, volunteer background checks, and program data with policy—and delete what you do not need.",
          rationale: "Less data lowers breach impact and privacy risk.",
          order: 2,
        },
      ],
    },
  ];

  for (const cat of categories) {
    const { items, ...catData } = cat;
    const created = await prisma.checklistCategory.create({ data: catData });
    await prisma.checklistItem.createMany({
      data: items.map((i) => ({ ...i, categoryId: created.id })),
    });
  }

  const resources = [
    {
      title: "Acceptable use — lightweight starter",
      slug: "acceptable-use-starter",
      category: "Policy templates",
      excerpt:
        "One-page expectations for staff and volunteers using organization email, devices, and donor-facing tools.",
      order: 0,
      body: `## Purpose
Set clear, proportionate expectations so people know how to protect organizational and donor information.

## Scope
Applies to anyone using organization accounts, devices paid for by the mission, or personal devices configured for work access.

## Core commitments
- Use strong, unique passwords and enable MFA where offered.
- Do not share login credentials; request access changes through [named role].
- Treat donor and beneficiary data as confidential—no exporting to personal storage without approval.
- Report suspected phishing or lost devices within 24 hours to [contact].

## Acceptable personal use
Incidental personal use of email is allowed if it does not introduce malware, illegal content, or reputational risk.

## Enforcement
Violations may lead to access suspension pending review. Proportionality matters—focus on coaching before discipline unless negligence is severe.`,
    },
    {
      title: "Vendor due diligence — five-question screen",
      slug: "vendor-due-diligence",
      category: "Policy templates",
      excerpt:
        "A proportionate questionnaire for SaaS tools that touch donor or program data.",
      order: 1,
      body: `## When to use
Before procuring or renewing tools that store personal data, payment details, or program outcomes.

## Questions
1. **Data location & subprocessors** — Where is primary hosting, and who are critical subprocessors?
2. **Encryption** — Is data encrypted in transit (TLS 1.2+) and at rest?
3. **Access controls** — Does the vendor support SSO or MFA for admin consoles?
4. **Availability & backup** — What SLA and backup/restore commitments exist?
5. **Incident notice** — How quickly will we be notified of a breach affecting our tenant?

## Evidence to collect
- Published security page or SOC 2/ISO summary if available
- Data Processing Agreement or equivalent privacy terms
- Admin contact for security events`,
    },
    {
      title: "Board-ready cyber summary (one paragraph)",
      slug: "board-summary",
      category: "Leadership & grants",
      excerpt:
        "Plain-language paragraph leadership can reuse in packets or funder updates.",
      order: 2,
      body: `## Draft language
"We protect mission and donor data with multi-factor authentication, encrypted laptops, cloud backups that we test, and documented access for administrators. We keep a simple vendor register, train staff to report phishing, and rehearse incident response so we can recover quickly while communicating transparently with stakeholders."`,
    },
    {
      title: "DNS hygiene quick wins",
      slug: "dns-hygiene",
      category: "Technical hygiene",
      excerpt:
        "SPF, DKIM, DMARC at a charity scale—what “good enough” looks like.",
      order: 3,
      body: `## Why it matters
Proper email authentication reduces impersonation of your domain and improves deliverability for fundraising campaigns.

## Steps
1. Publish **SPF** that lists only the services that send mail for you.
2. Enable **DKIM** signing with your email provider.
3. Start **DMARC** in \`p=none\` with aggregate reporting, review reports for two weeks, then move toward quarantine/reject when confident.

## Operational tip
Document who owns DNS (often scattered across registrars); keep a single runbook with registrar login and MFA.`,
    },
  ];

  await prisma.resource.createMany({ data: resources });

  const questions = [
    {
      prompt: "How consistently is MFA enforced for administrators and finance approvers?",
      category: "Identity",
      order: 0,
      answers: [
        { label: "Not deployed or only on some accounts", score: 0, order: 0 },
        { label: "Deployed but exceptions exist", score: 1, order: 1 },
        { label: "Enforced with rare, documented exceptions", score: 2, order: 2 },
        { label: "Enforced org-wide with monitoring for drift", score: 3, order: 3 },
      ],
    },
    {
      prompt: "When did you last restore from backup to verify it works?",
      category: "Resilience",
      order: 1,
      answers: [
        { label: "Never tested / unsure if backups exist", score: 0, order: 0 },
        { label: "Older than 12 months", score: 1, order: 1 },
        { label: "Within 12 months for some systems", score: 2, order: 2 },
        { label: "Quarterly tested with documented RTO/RPO", score: 3, order: 3 },
      ],
    },
    {
      prompt: "How are vendor accounts that touch donor data handled?",
      category: "Third parties",
      order: 2,
      answers: [
        { label: "No central list; access inherited informally", score: 0, order: 0 },
        { label: "Spreadsheet exists but not reviewed", score: 1, order: 1 },
        { label: "Reviewed annually with owners named", score: 2, order: 2 },
        { label: "Reviewed + minimum-privilege integrations + key rotation", score: 3, order: 3 },
      ],
    },
    {
      prompt: "What is the phishing reporting path for staff?",
      category: "Culture",
      order: 3,
      answers: [
        { label: "No guidance / ad hoc forwarding", score: 0, order: 0 },
        { label: "Documented but rarely reinforced", score: 1, order: 1 },
        { label: "Onboarding + periodic reminders", score: 2, order: 2 },
        { label: "Measured mock-phish or metrics on reporting", score: 3, order: 3 },
      ],
    },
    {
      prompt: "How quickly can you produce a list of privileged users during an incident?",
      category: "Readiness",
      order: 4,
      answers: [
        { label: "Would take days of manual digging", score: 0, order: 0 },
        { label: "Partial list within 24 hours", score: 1, order: 1 },
        { label: "Document exists; needs light refresh", score: 2, order: 2 },
        { label: "Exportable within an hour from SSO or runbooks", score: 3, order: 3 },
      ],
    },
  ];

  for (const q of questions) {
    const { answers, ...qdata } = q;
    await prisma.assessmentQuestion.create({
      data: {
        ...qdata,
        answers: { create: answers },
      },
    });
  }

  const playbook = [
    {
      title: "First hour — contain and observe",
      order: 0,
      steps: [
        {
          title: "Designate an incident lead",
          detail:
            "Pick one communicator (often ED/COO) and one technical point (volunteer IT or vendor). Avoid parallel conflicting instructions.",
          template:
            "We are triaging a suspected security incident. Please pause non-essential system changes until the technical lead confirms next steps.",
          order: 0,
        },
        {
          title: "Preserve evidence before rebooting",
          detail:
            "Screenshot suspicious emails, note approximate times, and avoid mass password resets until you understand scope; hasty resets can alert an attacker.",
          order: 1,
        },
        {
          title: "Isolate only if harmful activity is active",
          detail:
            "If ransomware or account takeover is in progress, disconnect affected hosts from the network and block suspect sign-ins via your IdP.",
          order: 2,
        },
      ],
    },
    {
      title: "Identity recovery",
      order: 1,
      steps: [
        {
          title: "Force sign-out and require password + MFA reset",
          detail:
            "For compromised accounts, revoke sessions, rotate passwords, and re-enroll MFA devices using out-of-band verification (phone call) for executives.",
          order: 0,
        },
        {
          title: "Review mailbox rules and forwarding",
          detail:
            "Attackers often hide rules that forward invoices or password resets. Remove unauthorized rules and check delegated access.",
          order: 1,
        },
      ],
    },
    {
      title: "Comms with stakeholders",
      order: 2,
      steps: [
        {
          title: "Internal holding message",
          detail:
            "Share facts you know, what staff should do (e.g., report phish), and that updates will follow on a fixed cadence.",
          template:
            "We detected unauthorized access to [system]. We have contained [action taken]. Please use official channels only; do not speculate publicly. Next update in [time].",
          order: 0,
        },
        {
          title: "Donor/beneficiary notice checklist",
          detail:
            "Consult counsel on notification timelines; prepare plain-language FAQs emphasizing support offerings if PII was affected.",
          order: 1,
        },
      ],
    },
  ];

  for (const section of playbook) {
    const { steps, ...sec } = section;
    await prisma.playbookSection.create({
      data: {
        ...sec,
        steps: { create: steps },
      },
    });
  }

  const diligence = [
    {
      area: "Governance",
      item: "Named security/data owner on org chart",
      evidenceTip: "Board minutes or job description excerpt",
      order: 0,
    },
    {
      area: "Governance",
      item: "Annual review of vendor register",
      evidenceTip: "Date-stamped export or meeting notes",
      order: 1,
    },
    {
      area: "Controls",
      item: "MFA coverage for admin consoles",
      evidenceTip: "IdP screenshot with sensitive fields redacted",
      order: 2,
    },
    {
      area: "Controls",
      item: "Backup test results within last year",
      evidenceTip: "Ticket or runbook entry with restore time",
      order: 3,
    },
    {
      area: "Culture",
      item: "Phishing reporting instructions in onboarding",
      evidenceTip: "Onboarding checklist link or PDF page number",
      order: 4,
    },
    {
      area: "Incident readiness",
      item: "Contact tree including registrar, DNS, hosting, IdP support",
      evidenceTip: "Encrypted doc location shared with leadership",
      order: 5,
    },
  ];

  await prisma.dueDiligenceItem.createMany({ data: diligence });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
