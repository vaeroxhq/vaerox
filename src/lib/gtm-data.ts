/**
 * Canonical GTM Systems Engineering data for VÆRØX.
 * Grounded in the studio's positioning and verified public repository code.
 */

export const BRAND = {
  name: "VÆRØX",
  domain: "https://vaerox.dev",
  email: "vaeroxhq@gmail.com",
  linkedin: "https://www.linkedin.com/company/vaerox",
  githubOrg: "https://github.com/vaeroxhq",
  websiteRepo: "https://github.com/vaeroxhq/vaerox",
  personalGithub: "https://github.com/vidorc",
  prototypeRepo: "https://github.com/vidorc/autonomous-gtm-engine",
  tagline: "Your revenue motion deserves better infrastructure.",
  supportingTagline:
    "We build the systems behind prospecting, account intelligence, personalized outbound and revenue operations.",
} as const;

export type ProblemItem = {
  code: string;
  title: string;
  pain: string;
  systemShift: string;
  symptoms: string[];
};

export const HOME_PROBLEMS: ProblemItem[] = [
  {
    code: "01",
    title: "Finding the right accounts",
    pain: "Prospecting starts with noisy exports and ends with hours of manual filtering.",
    systemShift: "Signal-led account selection anchored to hiring, product, and ICP rules.",
    symptoms: [
      "Prospect lists packed with poor-fit companies",
      "No consistent way to track buying signals",
    ],
  },
  {
    code: "02",
    title: "Researching companies and decision-makers",
    pain: "Founders and early AEs burn their sharpest hours reading websites and job posts by hand.",
    systemShift: "Structured AI-assisted research briefs with source URLs attached.",
    symptoms: [
      "Inconsistent lead enrichment across tools",
      "Key context buried across tabs and spreadsheets",
    ],
  },
  {
    code: "03",
    title: "Creating relevant outreach",
    pain: "Generic sequences get ignored, while unreviewed AI outreach puts brand trust at risk.",
    systemShift: "Grounded, context-rich drafts routed through a fast human approval gate.",
    symptoms: [
      "Template personalization that reads like automation",
      "No systematic rubric for draft quality",
    ],
  },
  {
    code: "04",
    title: "Keeping CRM and follow-ups organised",
    pain: "Disconnected tools leave the CRM outdated and outbound results impossible to diagnose.",
    systemShift: "Idempotent CRM sync, deduplication, reply routing, and clear task ownership.",
    symptoms: [
      "Missed follow-ups and stale pipeline stages",
      "Sales workflows held together by CSVs and manual copy-paste",
    ],
  },
];

export type PipelineStage = {
  index: string;
  id: string;
  label: string;
  summary: string;
  input: string;
  action: string;
  guardrail: string;
  output: string;
};

export const GTM_PIPELINE_STAGES: PipelineStage[] = [
  {
    index: "01",
    id: "discover",
    label: "DISCOVER",
    summary: "Capture target accounts from live public signals and curated ICP sources.",
    input: "ICP criteria, hiring boards, launch feeds, funding RSS, directories",
    action: "Ingest candidate companies via Python collectors & APIs",
    guardrail: "Suppress existing customers, opt-outs & active CRM deals",
    output: "Deduplicated candidate account queue",
  },
  {
    index: "02",
    id: "qualify",
    label: "QUALIFY",
    summary: "Filter aggressively for fit and timing before spending enrichment credits.",
    input: "Candidate domain, description, stage, team size, hiring text",
    action: "Apply deterministic rules + transparent fit scoring",
    guardrail: "Every score exposes the exact signals that produced it",
    output: "Prioritised ICP-qualified target list",
  },
  {
    index: "03",
    id: "research",
    label: "RESEARCH",
    summary: "Gather verifiable context on what the company builds and why timing matters.",
    input: "Company domain, product pages, open roles, technical docs",
    action: "Extract structured company context via targeted scraping & LLM synthesis",
    guardrail: "Store source URLs alongside every extracted claim",
    output: "Structured account research brief",
  },
  {
    index: "04",
    id: "enrich",
    label: "ENRICH",
    summary: "Map decision-makers and verify contact paths across multi-source waterfalls.",
    input: "Qualified account + target buyer persona (Founder, CTO, Growth, RevOps)",
    action: "Run contact waterfall, DNS/MX validation & email verification",
    guardrail: "Drop unverified guesses; tag confidence & source provenance",
    output: "Verified contact record with provenance",
  },
  {
    index: "05",
    id: "personalize",
    label: "PERSONALIZE",
    summary: "Draft concise, specific outreach grounded in verified account facts.",
    input: "Account brief + buyer role + messaging rubric",
    action: "Generate tailored email and LinkedIn draft candidates",
    guardrail: "Enforce brevity, factual grounding & zero fabricated claims",
    output: "Review-ready outreach draft",
  },
  {
    index: "06",
    id: "approve",
    label: "APPROVE",
    summary: "Keep humans in control of targeting, tone, and final sign-off.",
    input: "Account context, signal evidence, and draft candidate",
    action: "Present side-by-side in a fast review queue (Approve / Edit / Reject)",
    guardrail: "Hard gate: nothing executes without explicit human approval",
    output: "Approved outreach payload",
  },
  {
    index: "07",
    id: "execute",
    label: "EXECUTE",
    summary: "Dispatch approved touches safely with pacing, deduplication, and CRM logging.",
    input: "Approved outreach payload + active suppression state",
    action: "Sync to sequencer / CRM and execute within daily rate limits",
    guardrail: "Verify domain auth, bounce rules & opt-out status prior to send",
    output: "Logged outbound touchpoint",
  },
  {
    index: "08",
    id: "learn",
    label: "LEARN",
    summary: "Classify replies, sync CRM next steps, and tighten scoring and rubrics.",
    input: "Inbound replies, founder edits, bounce logs, CRM stage progression",
    action: "Classify reply intent, create follow-up tasks & update scoring weights",
    guardrail: "Auditable execution log tied to real pipeline outcomes",
    output: "Sharper targeting & higher-signal next cycle",
  },
];

export type Differentiator = {
  code: string;
  title: string;
  body: string;
};

export const WHY_VAEROX_GTM: Differentiator[] = [
  {
    code: "01",
    title: "Technical implementation, not just advice",
    body: "We write the Python pipelines, enrichment waterfalls, webhook handlers, and CRM syncs ourselves — rather than handing you a slide deck of tool recommendations.",
  },
  {
    code: "02",
    title: "Fit and context before lead volume",
    body: "Smaller, accurately researched account lists outperform bloated exports. Qualification and signal verification happen before any outreach draft is written.",
  },
  {
    code: "03",
    title: "Research and enrichment with source provenance",
    body: "Every company fact, buying signal, and enriched field keeps its source URL, timestamp, and confidence indicator so your team never flies blind.",
  },
  {
    code: "04",
    title: "Human approval for important outbound actions",
    body: "AI prepares the research and structured drafts. Your team reviews and approves targeting and messaging before anything leaves your domain.",
  },
  {
    code: "05",
    title: "Integration with your existing stack",
    body: "We wire around HubSpot, Attio, Pipedrive, Clay, Apollo, Smartlead, or Instantly where practical instead of forcing unnecessary platform migrations.",
  },
  {
    code: "06",
    title: "Documented and maintainable workflows",
    body: "Schemas, field-ownership rules, retry logic, and runbooks ship alongside the code so workflows remain inspectable when requirements evolve.",
  },
  {
    code: "07",
    title: "Clear ownership and handover",
    body: "Everything lives in your repositories, cloud environment, and tool workspaces. You own the system cleanly with zero black-box agency lock-in.",
  },
];

export const SAFETY_CONTROLS: string[] = [
  "Data source provenance & timestamps",
  "Confidence indicators before outreach",
  "Cross-source deduplication rules",
  "Suppression lists & opt-out management",
  "Sender authentication (SPF/DKIM/DMARC) checks",
  "Deliverability monitoring & bounce handling",
  "Mandatory human review gates",
  "Rate limits & auditable execution logs",
];

export const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Diagnose",
    summary:
      "Understand your existing GTM workflow, ICP criteria, tools, data bottlenecks, and where founder or rep time is being lost.",
  },
  {
    step: "02",
    title: "Blueprint",
    summary:
      "Design the target workflow, CRM data model, enrichment sources, review gates, and prioritised implementation milestones.",
  },
  {
    step: "03",
    title: "Build",
    summary:
      "Implement the Python pipelines, AI research workflows, outbound integrations, and CRM syncs — tested against real account data.",
  },
  {
    step: "04",
    title: "Handover & Improve",
    summary:
      "Document every workflow, train your team to run and own the system, and iterate based on real outbound feedback and replies.",
  },
];

export const PROCESS_PHASES = [
  {
    code: "P-01",
    title: "Initial conversation",
    detail:
      "A focused call or written exchange about your product, current ICP, how prospecting works today, and what is breaking.",
  },
  {
    code: "P-02",
    title: "GTM workflow diagnosis",
    detail:
      "We inspect your existing tools, enrichment tables, outbound sequences, CRM fields, and manual handoffs to find where signal or time is lost.",
  },
  {
    code: "P-03",
    title: "Opportunity identification",
    detail:
      "Separate real engineering bottlenecks from surface noise — identifying which fixes will save hours or improve targeting immediately.",
  },
  {
    code: "P-04",
    title: "Proposed system architecture",
    detail:
      "A clear technical blueprint covering data sources, enrichment waterfalls, AI research prompts, human approval gates, and CRM sync rules.",
  },
  {
    code: "P-05",
    title: "Scope and milestones",
    detail:
      "Transparent scoping around the actual problem — structured as a fixed-scope project for defined builds or an ongoing monthly arrangement for continuous GTM engineering.",
  },
  {
    code: "P-06",
    title: "Implementation",
    detail:
      "Building inside your stack and repositories: Python scripts, Clay/Apollo logic, LLM research flows, webhook glue, and CRM integrations.",
  },
  {
    code: "P-07",
    title: "Testing and review",
    detail:
      "Validating enrichment accuracy, deduplication, suppression logic, rate limits, and draft quality on real accounts with your team before live execution.",
  },
  {
    code: "P-08",
    title: "Documentation and handover",
    detail:
      "Architecture notes, field mappings, runbooks, and team walkthroughs so your internal team understands and owns every workflow.",
  },
  {
    code: "P-09",
    title: "Ongoing optimisation (where agreed)",
    detail:
      "Iterative tuning of buying signals, scoring weights, prompt rubrics, and CRM automation as your ICP and product motion evolve.",
  },
];

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "What exactly is GTM engineering?",
    a: "GTM engineering applies software engineering and data-pipeline discipline to go-to-market workflows. Instead of manually copying leads between tools or blasting generic sequences, you build repeatable systems for signal discovery, account research, enrichment with provenance, human-reviewed outreach, and clean CRM synchronization.",
  },
  {
    q: "Who is VÆRØX best suited for?",
    a: "Seed and Series A startups — especially AI, DevTools, and B2B SaaS companies with founder-led sales or lean GTM teams. We also partner with boutique outbound agencies and RevOps consultants who need custom Python pipelines or reliable technical implementation.",
  },
  {
    q: "Do we need to replace Clay or Apollo?",
    a: "Not unless they are creating unnecessary cost or friction. We regularly integrate with Clay, Apollo, Smartlead, and Instantly, and layer custom Python workflows alongside them where standard tables or native integrations fall short.",
  },
  {
    q: "Can you work with our existing CRM?",
    a: "Yes. We design around HubSpot, Attio, Pipedrive, or custom PostgreSQL backends, enforcing strict field-ownership, deduplication, and reply-routing rules so automated workflows keep your CRM clean without overwriting human notes.",
  },
  {
    q: "Do you build custom AI research workflows?",
    a: "Yes. We build multi-step research pipelines (including Python and LangGraph workflows) that inspect company websites, hiring signals, and public announcements to generate structured account briefs with source URLs attached.",
  },
  {
    q: "Is everything fully automated?",
    a: "No — intentionally. Research, enrichment, deduplication, and CRM logging should be automated; targeting decisions and final outreach approval should stay human-reviewed. We build explicit approval gates so AI prepares better work without sending unvetted emails on autopilot.",
  },
  {
    q: "Can our team own the implementation?",
    a: "Yes. Everything is built inside your repositories, cloud accounts, and tool workspaces, accompanied by schema documentation and runbooks. Handover and ownership are built into how every project is scoped.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes, through Fractional GTM Engineering for teams that want an ongoing technical operator to add new signal sources, maintain integrations, and iterate based on real campaign feedback.",
  },
  {
    q: "How do engagements begin?",
    a: "Most engagements begin with a conversation about your current workflow or a fixed-scope GTM Systems Audit. Once we see where the real bottlenecks sit, we propose a clear architecture and scope.",
  },
];

/**
 * Verified breakdown of github.com/vidorc/autonomous-gtm-engine
 * Every file path, library, and capability below was verified by inspecting the repository.
 */
export const AUTONOMOUS_GTM_ENGINE = {
  name: "Autonomous GTM Engine",
  subtitle: "An experimental GTM engineering system built in public.",
  repoUrl: "https://github.com/vidorc/autonomous-gtm-engine",
  stage: "Public Prototype / Lab Project",
  summary:
    "A self-hosted Python and Streamlit GTM experimentation repository built to test signal-led prospect discovery, local LLM website research, outreach drafting, and human-gated review workflows without SaaS subscription lock-in.",
  whyBuilt:
    "Built as an open engineering sandbox to test how far Python scrapers, DNS/MX checks, local Llama models via Ollama, and lightweight review UIs can replace fragmented SaaS prospecting tools — and to surface exactly where heuristics break compared to production client pipelines.",
  stack: [
    "Python 3.14",
    "LangGraph",
    "LangChain",
    "Ollama (Llama 3.2)",
    "BeautifulSoup4",
    "DuckDuckGo Search (ddgs)",
    "dnspython",
    "Pandas",
    "Streamlit",
    "smtplib",
  ],
  modules: [
    {
      dir: "scrapers/",
      role: "Signal Ingestion & Domain Verification",
      files: [
        "1_lead_harvester.py",
        "scrapers/peak_harvester.py",
        "scrapers/6_funding_signals.py",
        "scrapers/daily_gtm_intel_fixed.py",
      ],
      detail:
        "Pulls early-stage company and hiring signals from Hacker News ('Who is hiring?' via Algolia API), Y Combinator OSS company JSON feeds, RemoteOK, Freehire, and funding RSS feeds (Crunchbase News, EU-Startups, Tech.eu), alongside dnspython MX record checks and domain deduplication.",
    },
    {
      dir: "ai_copilot/",
      role: "LangGraph Research & Drafting Pipeline",
      files: ["ai_copilot/2_ai_copilot.py"],
      detail:
        "A 3-node LangGraph StateGraph (scrape → find_founder → write_email): fetches company homepage paragraph text with BeautifulSoup4, runs a DuckDuckGo Search query for founder LinkedIn titles, and invokes a local Ollama llama3.2:1b model to draft concise outreach.",
    },
    {
      dir: "crm/",
      role: "Streamlit Review & Safety Portals",
      files: ["crm/fixed_portal.py", "crm/4_crm_dashboard.py", "crm/linkedin_safety_portal.py"],
      detail:
        "Interactive Streamlit dashboards for filtering leads by source, inspecting company context, opening LinkedIn founder searches, editing AI-drafted pitches, tracking sent vs. pending CSV status, and enforcing a 10/day human-approved LinkedIn connection gate.",
    },
    {
      dir: "outreach/",
      role: "Controlled Execution & Deduplication",
      files: ["3_smtp_blaster.py", "5_master_engine.sh", "outreach/7_sniper_engine.py"],
      detail:
        "Python SMTP execution scripts reading credentials from local environment files, checking sent_history.csv to prevent duplicate sends, and spacing deliveries with randomized delays.",
    },
  ],
  maturity: {
    working: [
      "Multi-source public signal collection from HN Algolia, YC OSS JSON feeds, RemoteOK, Freehire, and startup funding RSS feeds.",
      "DNS MX domain verification (dnspython) and CSV/JSON deduplication across runs.",
      "3-node LangGraph workflow running locally with BeautifulSoup4 scraping, DuckDuckGo search, and Ollama (llama3.2:1b).",
      "Streamlit review dashboards for inspecting leads, editing pitches, and gating LinkedIn connection actions with daily caps.",
    ],
    prototype: [
      "Shell orchestration (5_master_engine.sh) chaining scraping and SMTP scripts.",
      "Rule-based GTM scoring (0–100 heuristic on YC batch recency, AI/DevTools keywords, team size, and HN hiring intent in daily_gtm_intel_fixed.py).",
      "LinkedIn Safety Portal wrapping local linkedin-cli commands behind explicit per-lead approval buttons.",
    ],
    research: [
      "Evaluating local small-model (llama3.2:1b) drafting quality and latency versus hosted frontier models.",
      "Measuring signal-to-noise ratios across public hiring threads and funding RSS feeds.",
    ],
    planned: [
      "Replacing flat CSV storage with a relational database (PostgreSQL / SQLite) and unified lead state machine.",
      "Structured reply classification and CRM webhook sync (HubSpot, Attio, Pipedrive).",
      "Automated bounce webhook ingestion and global suppression list enforcement.",
    ],
  },
  limitations: [
    "Stores pipeline state primarily in flat CSV and JSON files rather than a transactional database.",
    "Some collector scripts rely on fallback email pattern heuristics (e.g., founder@domain) rather than verified contact enrichment APIs — a pattern deliberately avoided in client production builds.",
    "HTML/RSS parsing and DuckDuckGo founder lookups depend on public markup and search formatting, which can be brittle without retry queues.",
    "Built as a single-operator local research lab, not a multi-tenant commercial product.",
  ],
  clientLessons: [
    "Why client GTM systems separate signal ingestion, verified contact enrichment, and human approval into distinct, auditable stages.",
    "Why flat CSV scripts break quickly for teams — informing VÆRØX's CRM-synced PostgreSQL/Attio/HubSpot data models.",
    "Why local or hosted LLMs should draft from grounded source text behind a human review queue rather than sending autonomously.",
  ],
} as const;
