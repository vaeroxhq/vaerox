/**
 * Detailed page content for each of the 5 core GTM Systems Engineering services.
 */

export type ServiceExtras = {
  problemsSolved: string[];
  idealClients: string[];
  deliverables: string[];
  safetyAndHandover: string[];
  typicalScope: string;
  faqs: { q: string; a: string }[];
};

const EXTRAS: Record<string, ServiceExtras> = {
  "gtm-systems-audit": {
    problemsSolved: [
      "Your team is paying for multiple prospecting and outbound tools that still require manual CSV exports.",
      "Founders or early AEs spend hours every week researching accounts that turn out to be poor ICP fits.",
      "CRM stages, contact records, and outbound activity are out of sync, making pipeline review guesswork.",
      "You want to introduce AI research or automation without creating spam or unmaintainable scripts.",
    ],
    idealClients: [
      "Seed and Series A founders running founder-led sales who know their current workflow is leaking hours.",
      "Small B2B SaaS, AI, or DevTools GTM teams preparing to scale outbound beyond ad-hoc spreadsheets.",
      "Head of Growth or RevOps leads inheriting fragmented enrichment tables, sequencers, and CRM rules.",
    ],
    deliverables: [
      "Written diagnostic of your current ICP criteria, data sources, outbound motion, and CRM state.",
      "Tool-stack and data-quality assessment highlighting redundant spend, missing provenance, and sync gaps.",
      "Prioritised implementation roadmap separating quick fixes from foundational infrastructure builds.",
      "Proposed target system architecture diagram covering data flow, review gates, and CRM ownership.",
    ],
    safetyAndHandover: [
      "Clear inventory of existing suppression lists, opt-out handling, and sender domain hygiene risks.",
      "Vendor-neutral recommendations — we tell you what to keep, what to simplify, and what to cut.",
      "Full architectural brief owned by your team whether you build internally or engage VÆRØX for implementation.",
    ],
    typicalScope:
      "Fixed-scope diagnostic engagement. Scoped to your current tool count, ICP complexity, and CRM footprint.",
    faqs: [
      {
        q: "Do we need to migrate off Clay, Apollo, or our CRM before an audit?",
        a: "No. The audit inspects what you already run. The goal is to diagnose bottlenecks in your actual workflow before adding or replacing tools.",
      },
      {
        q: "What do we walk away with if we implement the roadmap ourselves?",
        a: "A complete written diagnostic, workflow diagrams, data-model recommendations, and a sequenced build plan your own engineers or RevOps team can execute directly.",
      },
      {
        q: "How does an audit turn into an implementation build?",
        a: "If you want VÆRØX to build the recommended workflows, the audit architecture becomes the exact blueprint for a fixed-scope implementation or fractional engagement.",
      },
    ],
  },
  "account-intelligence-enrichment": {
    problemsSolved: [
      "Generic lead lists pulled from directories contain irrelevant companies, wrong roles, and stale domains.",
      "Reps waste time manually opening company websites, job boards, and LinkedIn to qualify each prospect.",
      "Enrichment pipelines overwrite clean data or lack source links, leaving teams unsure where a fact came from.",
      "Bounce rates rise because emails are guessed or unverified prior to outreach.",
    ],
    idealClients: [
      "AI, DevTools, and B2B SaaS teams selling to specific technical or operational buyer personas.",
      "Founder-led sales teams that prefer 50 deeply researched target accounts over 5,000 unverified contacts.",
      "Agencies and RevOps consultants needing reliable Python or Clay enrichment pipelines for client accounts.",
    ],
    deliverables: [
      "Automated account discovery pipelines anchored to verifiable buying signals (hiring, product, funding, stack).",
      "Structured company and decision-maker research briefs with source URLs attached to each claim.",
      "Multi-source enrichment waterfall with domain/MX checks, email verification, and deduplication.",
      "Explicit confidence scoring and provenance fields synced cleanly into your target table or CRM.",
    ],
    safetyAndHandover: [
      "Every enriched field carries source provenance and timestamp metadata so teams can verify claims.",
      "Deduplication and suppression checks prevent re-targeting existing customers, active opportunities, or opt-outs.",
      "Respects provider rate limits and platform terms — no deceptive scraping or unsupported bypasses.",
    ],
    typicalScope: "Fixed-scope pipeline build or part of a broader GTM architecture engagement.",
    faqs: [
      {
        q: "Can this plug into Clay or run as standalone Python pipelines?",
        a: "Both. We build in Clay where its table and waterfall UX makes sense for your team, and write custom Python services where deterministic parsing, lower API overhead, or deeper research logic is needed.",
      },
      {
        q: "How do you prevent LLM hallucinations in company research?",
        a: "Research prompts are restricted to fetched source text (websites, job posts, RSS/API records) and required to store the source URL and extracted evidence alongside any summary.",
      },
      {
        q: "What happens if an email cannot be verified cleanly?",
        a: "Unverified or low-confidence records are flagged and held out of email execution queues rather than guessed blindly.",
      },
    ],
  },
  "outbound-systems-personalization": {
    problemsSolved: [
      "Cold outreach reads like obvious AI mail-merge templates with superficial first-line compliments.",
      "Fully automated sending blasts unreviewed copy that hurts brand credibility and inbox placement.",
      "Follow-ups slip through the cracks and replies are scattered across inboxes without clear classification.",
      "Teams struggle to tell which signals or message angles actually generate meaningful conversations.",
    ],
    idealClients: [
      "Technical founders and early GTM leaders who care deeply about reputation in a tight ICP market.",
      "B2B startups wanting AI to do the research and first-draft prep while humans keep final sign-off.",
      "Teams transitioning from manual one-off outreach to a repeatable, reviewable outbound system.",
    ],
    deliverables: [
      "Signal-to-draft pipeline connecting account intelligence directly to structured messaging rubrics.",
      "Human-in-the-loop review interface or queue where team members approve, edit, or reject drafts before send.",
      "Email and LinkedIn workflow preparation with strict per-day pacing, suppression checks, and opt-out handling.",
      "Reply classification, follow-up task routing, and campaign tracking tied back to your CRM.",
    ],
    safetyAndHandover: [
      "No autonomous cold-blast marketing: human approval gates are built into critical outbound steps.",
      "Deliverability-aware architecture covering SPF/DKIM/DMARC verification checklists, rate limits, and bounce handling.",
      "Built to align with relevant provider terms and applicable privacy and commercial email regulations.",
    ],
    typicalScope:
      "Fixed-scope outbound system build, often paired with Account Intelligence and CRM integration.",
    faqs: [
      {
        q: "Does VÆRØX send emails automatically without anyone reading them?",
        a: "No. Our default architecture uses AI to gather context and draft candidates, while a person reviews and approves target accounts and messaging before sending.",
      },
      {
        q: "Which outbound tools do you integrate with?",
        a: "We work with Smartlead, Instantly, HubSpot, Attio, or custom SMTP/review queues depending on your stack and volume.",
      },
      {
        q: "Can you guarantee reply rates or booked meetings?",
        a: "No honest engineering partner can guarantee prospect behaviour. We guarantee clean architecture, verified targeting logic, inspectable drafts, and reliable tracking so you can iterate on real signal.",
      },
    ],
  },
  "crm-revops-automation": {
    problemsSolved: [
      "Leads, enrichment notes, and outbound replies sit in separate tools instead of the CRM.",
      "Duplicate company and contact records break attribution and confuse reps during follow-up.",
      "Manual data entry causes CRM pipelines to go stale within weeks.",
      "Leadership lacks a clear, trustworthy view of pipeline movement and outbound performance.",
    ],
    idealClients: [
      "Seed–Series A startups using HubSpot, Attio, or Pipedrive that need clean technical plumbing.",
      "RevOps leads and founders tired of fragile no-code zaps failing silently without logs or retries.",
      "Growth consultancies needing reliable webhook and API middleware for client CRM environments.",
    ],
    deliverables: [
      "Bi-directional integrations between enrichment/outbound tools and HubSpot, Attio, or Pipedrive.",
      "Deterministic lead routing, duplicate detection rules, and automated task creation for follow-ups.",
      "Reply classification and status syncing with full audit logs and failure handling.",
      "Clean operational reporting views backed by consistent CRM stage and source definitions.",
    ],
    safetyAndHandover: [
      "Idempotent webhook and API handlers so retries never create duplicate records or double-tasks.",
      "Field-level ownership rules so automated enrichment never overwrites manual AE/founder notes.",
      "Complete schema documentation and runbooks handed over in your team's repository.",
    ],
    typicalScope: "Fixed-scope integration build or ongoing fractional maintenance.",
    faqs: [
      {
        q: "Which CRMs do you support?",
        a: "HubSpot, Attio, and Pipedrive are primary targets, along with custom PostgreSQL or internal operational databases.",
      },
      {
        q: "Do we need to replace our CRM to work with VÆRØX?",
        a: "No. Unless your current CRM actively blocks your workflow, we integrate with and clean up the system your team already operates.",
      },
      {
        q: "How do you prevent automation from overwriting manual rep edits?",
        a: "We define explicit field-ownership rules and provenance timestamps so automated syncs only populate empty or automation-owned fields.",
      },
    ],
  },
  "fractional-gtm-engineering": {
    problemsSolved: [
      "You need senior technical GTM execution every week, but hiring a full-time GTM engineer isn't justified yet.",
      "Existing Clay tables, Python scrapers, and CRM webhooks break quietly when APIs or ICP rules change.",
      "Product positioning evolves faster than static outbound playbooks can keep up.",
      "You want continuous system improvements without managing multiple freelancers.",
    ],
    idealClients: [
      "Seed and Series A companies with an active outbound/GTM motion that needs steady technical iteration.",
      "Technical founders who want an engineering peer owning GTM data, outbound tooling, and RevOps plumbing.",
      "Boutique B2B growth or outbound agencies seeking an embedded technical implementation partner.",
    ],
    deliverables: [
      "Ongoing development of new signal sources, enrichment workflows, and AI research pipelines.",
      "Continuous maintenance and monitoring of CRM syncs, webhooks, and outbound infrastructure.",
      "Iteration on scoring models, drafting rubrics, and reporting based on live campaign feedback.",
      "Up-to-date technical documentation, version-controlled code, and clean team handover at any point.",
    ],
    safetyAndHandover: [
      "Everything is built inside your repositories, cloud accounts, and tool workspaces — zero vendor lock-in.",
      "Weekly written summaries of changes shipped, issues resolved, and next technical priorities.",
      "Clean exit and handover documentation built in from day one.",
    ],
    typicalScope:
      "Ongoing monthly retainer scoped to an agreed weekly engineering capacity and backlog.",
    faqs: [
      {
        q: "How is Fractional GTM Engineering different from a marketing agency?",
        a: "Agencies typically sell managed copywriting or lead lists inside their own black-box tools. VÆRØX acts as your technical operator — engineering data pipelines, integrations, and workflows inside systems you own.",
      },
      {
        q: "Do we own all code and workflows created during a retainer?",
        a: "Yes. All Python services, prompts, schemas, and configurations live in your repositories and accounts.",
      },
      {
        q: "Can we start with a GTM Systems Audit before moving to fractional support?",
        a: "Yes — starting with a GTM Systems Audit is the cleanest way to establish priorities before committing to ongoing engineering.",
      },
    ],
  },
};

export function getServiceExtras(slug: string): ServiceExtras {
  return (
    EXTRAS[slug] ?? {
      problemsSolved: ["Fragmented prospecting tools and manual account research workflows."],
      idealClients: ["Seed–Series A AI, DevTools, and B2B SaaS teams."],
      deliverables: ["Documented GTM workflows integrated into your existing stack."],
      safetyAndHandover: ["Source provenance, human approval gates, and full team ownership."],
      typicalScope: "Scoped around your current workflow and stack.",
      faqs: [],
    }
  );
}
