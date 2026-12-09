/**
 * Services registry — Five Core GTM Systems Engineering Offers.
 *
 * Every offer is tailored for Seed–Series A AI, DevTools, and B2B SaaS teams
 * (and growth/outbound partners needing technical implementation).
 */

export type Service = {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  ctaLabel: string;
  overview: string;
  approach: string;
  capabilities: string[];
  technologies: string[];
  relatedProjects: string[];
  relatedResearch: string[];
  relatedAdrs: string[];
  examples: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "gtm-systems-audit",
    code: "GTM-01",
    name: "GTM Systems Audit",
    tagline: "Find the bottleneck before adding another tool or sequence.",
    ctaLabel: "Request a GTM audit",
    overview:
      "A practical technical and operational review of your current go-to-market workflow — covering ICP definition, account selection, research depth, outbound architecture, CRM hygiene, lead routing, and reporting.",
    approach:
      "Most early-stage teams do not have a tool shortage; they have disconnected tools, noisy lists, and manual workarounds. Before writing automation or buying new software, we trace how an account currently moves from discovery to reply to CRM stage, document where signal or context is lost, and produce a concrete implementation roadmap.",
    capabilities: [
      "ICP and account-selection criteria assessment",
      "End-to-end prospecting and outbound workflow review",
      "Tool-stack audit (Clay, Apollo, sequencers, CRM, scrapers)",
      "Data quality, enrichment coverage, and deduplication audit",
      "Outbound process, deliverability, and review-gate evaluation",
      "Prioritised implementation roadmap with clear sequencing",
      "Suggested target technical architecture and ownership plan",
    ],
    technologies: [
      "Python",
      "Clay",
      "Apollo",
      "HubSpot",
      "Attio",
      "Pipedrive",
      "Smartlead",
      "Instantly",
    ],
    relatedProjects: ["leadpulse", "axiom"],
    relatedResearch: [],
    relatedAdrs: [],
    examples: [
      "Identifying why enrichment credits and SDR hours are spent on poor-fit accounts",
      "Mapping disconnected spreadsheets, webhook gaps, and stale CRM stage updates",
      "Delivering a clean build sequence your engineering or GTM team can execute",
    ],
  },
  {
    slug: "account-intelligence-enrichment",
    code: "GTM-02",
    name: "Account Intelligence and Enrichment",
    tagline: "Build smaller, better-targeted lists with context attached.",
    ctaLabel: "Scope account intelligence",
    overview:
      "Signal-led account discovery, automated company research, decision-maker mapping, and multi-source enrichment pipelines — built around fit, provenance, and confidence rather than raw contact volume.",
    approach:
      "Large unverified contact exports burn domain reputation and waste founder time. We engineer Python and enrichment workflows that combine public hiring, product, or funding signals with structured website research, contact verification, deduplication, and explicit source tracking so every account arrives with context attached.",
    capabilities: [
      "ICP-based account identification and filtering rules",
      "Automated company research briefs from public sources",
      "Buying-signal discovery (hiring, launches, funding, tech stack)",
      "Decision-maker and contact-role mapping",
      "Multi-source data enrichment and waterfall logic",
      "Email syntax, MX, and contact verification checks",
      "Domain and contact deduplication before outreach",
      "Source provenance tracking and confidence indicators",
    ],
    technologies: [
      "Python",
      "Clay",
      "Apollo",
      "DuckDB",
      "PostgreSQL",
      "LangGraph",
      "BeautifulSoup",
    ],
    relatedProjects: ["leadpulse"],
    relatedResearch: [],
    relatedAdrs: [],
    examples: [
      "Monitoring public hiring feeds and startup directories for technical ICP triggers",
      "Generating structured 1-page account briefs before a founder writes a first touch",
      "Attaching source URLs and confidence flags to every enriched contact field",
    ],
  },
  {
    slug: "outbound-systems-personalization",
    code: "GTM-03",
    name: "Outbound Systems and Personalization",
    tagline: "Make every outreach message worth reading.",
    ctaLabel: "Design an outbound system",
    overview:
      "Signal-to-draft outbound systems that turn verified account research into human-reviewed email and LinkedIn workflows — designed with deliverability guardrails, suppression rules, and explicit approval gates.",
    approach:
      "AI is useful for synthesizing research and preparing structured drafts; it should not fire unreviewed messages at prospects on autopilot. We separate research and drafting from sending: drafts are grounded in verified account evidence, checked against suppression and opt-out rules, and queued for human approval before execution.",
    capabilities: [
      "Signal-led prospect discovery and trigger routing",
      "Company and contact research tied to message variables",
      "Grounded, personalized email drafting with strict rubrics",
      "LinkedIn workflow preparation and review queues",
      "Human-in-the-loop message review and edit interfaces",
      "Reply classification and follow-up state management",
      "Campaign performance and reply-quality tracking",
      "Deliverability-aware architecture (auth checks, rate limits, suppression)",
    ],
    technologies: [
      "Python",
      "LangGraph",
      "OpenAI",
      "Anthropic",
      "Ollama",
      "Smartlead",
      "Instantly",
      "React",
    ],
    relatedProjects: ["leadpulse"],
    relatedResearch: [],
    relatedAdrs: [],
    examples: [
      "Human approval portal where founders edit or reject AI-prepared drafts in seconds",
      "Strict separation between research agents, drafting rubrics, and sending queues",
      "Deduplication and suppression checks across email and LinkedIn touchpoints",
    ],
  },
  {
    slug: "crm-revops-automation",
    code: "GTM-04",
    name: "CRM and Revenue Operations Automation",
    tagline: "Keep your account context, replies and next steps connected.",
    ctaLabel: "Fix your CRM workflows",
    overview:
      "Reliable integrations, data hygiene, lead routing, and workflow automation across HubSpot, Attio, Pipedrive, and custom databases — built to fit the tools your team already uses.",
    approach:
      "Revenue teams lose momentum when context stays trapped in outbound sequencers, enrichment tables, or personal inboxes. We wire webhooks, APIs, and Python workers around your existing CRM so enriched account notes, reply classifications, deduplication rules, and follow-up tasks stay synchronized and auditable.",
    capabilities: [
      "HubSpot, Attio, and Pipedrive API & webhook integrations",
      "Automated lead routing and ownership assignment",
      "Continuous CRM enrichment with field-level provenance",
      "Cross-source duplicate detection and merge rules",
      "Reply classification and automated stage/task creation",
      "Suppression list and opt-out synchronization",
      "Operational pipeline and funnel health reporting",
      "Custom Python middleware and error-recoverable sync jobs",
    ],
    technologies: [
      "Python",
      "TypeScript",
      "HubSpot",
      "Attio",
      "Pipedrive",
      "PostgreSQL",
      "FastAPI",
      "Webhooks",
    ],
    relatedProjects: ["axiom", "leadpulse"],
    relatedResearch: [],
    relatedAdrs: [],
    examples: [
      "Syncing positive outbound replies directly into Attio or HubSpot with full research context",
      "Creating founder follow-up tasks automatically when replies or signals arrive",
      "Eliminating manual CSV exports between prospecting tables and CRM pipelines",
    ],
  },
  {
    slug: "fractional-gtm-engineering",
    code: "GTM-05",
    name: "Fractional GTM Engineering",
    tagline: "An ongoing technical operator for the systems behind your revenue motion.",
    ctaLabel: "Discuss fractional support",
    overview:
      "Embedded, ongoing engineering support to build, maintain, and iterate on your prospecting, enrichment, outbound, and CRM systems — without hiring a full-time GTM engineering team prematurely.",
    approach:
      "GTM systems degrade when experiments, ICP criteria, and APIs evolve while nobody owns the plumbing. As a fractional GTM engineering partner, VÆRØX ships new signal pipelines, maintains integrations, refines research prompts and scoring rules based on real replies, and keeps everything documented in your own repositories.",
    capabilities: [
      "Ongoing GTM workflow design and Python/API development",
      "Data pipeline maintenance and enrichment waterfall tuning",
      "CRM, outbound sequencer, and webhook integrations",
      "Custom AI research and classification workflow iteration",
      "Pipeline monitoring, error handling, and deliverability hygiene",
      "Reporting improvements and funnel diagnostics",
      "Technical documentation and team enablement",
      "Continuous iteration grounded in live operational feedback",
    ],
    technologies: [
      "Python",
      "TypeScript",
      "Clay",
      "HubSpot",
      "Attio",
      "PostgreSQL",
      "LangGraph",
      "Docker",
    ],
    relatedProjects: ["leadpulse", "axiom"],
    relatedResearch: [],
    relatedAdrs: [],
    examples: [
      "Adding new buying-signal scrapers and ICP filters as product positioning evolves",
      "Refining LLM research and drafting rubrics from actual founder edits and replies",
      "Keeping CRM sync, suppression logic, and documentation clean week over week",
    ],
  },
];

/**
 * Legacy service slugs from the prior broad software-studio catalog.
 * Redirected cleanly rather than leaving dead links or stale copy.
 */
export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  "ai-agents": "outbound-systems-personalization",
  "workflow-automation": "crm-revops-automation",
  "mcp-development": "crm-revops-automation",
  "llm-applications": "outbound-systems-personalization",
  "rag-systems": "account-intelligence-enrichment",
  "backend-platforms": "crm-revops-automation",
  "internal-tools": "crm-revops-automation",
  "computer-vision": "/services",
  "financial-ai": "/services",
  "data-engineering": "account-intelligence-enrichment",
  "custom-software": "fractional-gtm-engineering",
  "saas-product": "/services",
  "full-stack-web": "/services",
  dashboards: "crm-revops-automation",
  frontend: "/services",
  chatbots: "outbound-systems-personalization",
  "ml-systems": "account-intelligence-enrichment",
  "cloud-infra": "/services",
  devops: "/services",
  "business-automation": "crm-revops-automation",
};

export function findService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
