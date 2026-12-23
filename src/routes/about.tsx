import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BRAND } from "@/lib/gtm-data";
import { PageHeader, SectionShell } from "@/components/section/section-bits";
import { Breadcrumbs } from "@/components/doc/breadcrumbs";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Founder-Led GTM Systems Engineering | VÆRØX" },
      {
        name: "description",
        content:
          "VÆRØX is an independent, founder-led GTM Systems Engineering studio. Revenue workflows should be engineered with the same care as software systems.",
      },
      { property: "og:title", content: "About — VÆRØX" },
      {
        property: "og:description",
        content:
          "Independent, founder-led GTM Systems Engineering studio focused on practical implementation, clear ownership, and human oversight.",
      },
      { property: "og:url", content: `${BRAND.domain}/about` },
    ],
    links: [{ rel: "canonical", href: `${BRAND.domain}/about` }],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    code: "01",
    title: "Practical implementation",
    body: "Advice without execution leaves teams stuck with the same spreadsheets. We write the pipelines, enrichment rules, webhook integrations, and review queues directly in your environment.",
  },
  {
    code: "02",
    title: "Clear ownership",
    body: "You should never rent your own revenue workflow from an agency. Code, prompts, schemas, and configurations belong inside your repositories and CRM workspaces.",
  },
  {
    code: "03",
    title: "Technical depth",
    body: "We combine GTM workflow judgment with Python engineering, APIs, structured data modeling, and LLM evaluation—bridging the gap between growth teams and software engineering.",
  },
  {
    code: "04",
    title: "Evidence-driven decisions",
    body: "Every enriched field carries source provenance and confidence indicators. Scoring models expose the signals behind a ranking so founders can inspect and challenge them.",
  },
  {
    code: "05",
    title: "Human oversight",
    body: "AI should collect, structure, and draft—not send unreviewed outbound to your sharpest target market. Critical outbound actions stay behind explicit human approval gates.",
  },
  {
    code: "06",
    title: "Long-term maintainability",
    body: "Idempotent syncs, field-ownership boundaries, error handling, and concise documentation ensure workflows continue working cleanly as your team and stack grow.",
  },
];

function AboutPage() {
  return (
    <SectionShell>
      <Breadcrumbs items={[{ label: "VÆRØX", to: "/" }, { label: "About" }]} />

      <PageHeader
        section="§ · About VÆRØX"
        title="Revenue workflows should be engineered with the same care as software systems."
        summary="VÆRØX is an independent, founder-led GTM Systems Engineering studio. We partner with Seed–Series A AI, DevTools, and B2B SaaS teams to turn fragmented prospecting into maintainable, human-reviewed revenue infrastructure."
        meta={[
          { label: "Structure", value: "Founder-Led Studio" },
          { label: "Discipline", value: "GTM Systems Engineering" },
          { label: "Primary ICP", value: "Seed–Series A B2B" },
          { label: "Email", value: BRAND.email },
        ]}
      />

      {/* Positioning Narrative */}
      <section className="mb-14 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-px bg-line-1 hairline">
        <div className="bg-canvas p-6 md:p-8 space-y-5">
          <h2 className="text-overline text-signal">Why VÆRØX Exists</h2>
          <p className="text-body-m text-text-1">
            Early-stage B2B companies often treat product engineering with strict rigor—version
            control, data schemas, tests, observability—while their go-to-market motion runs on
            disconnected CSV exports, stale CRM fields, and unverified outreach sequences.
          </p>
          <p className="text-body-m text-text-2">
            Most founders face an awkward choice: either spend engineering sprints wiring outbound
            tools internally, or hire an agency that sends generic copy from an opaque stack you
            cannot inspect or keep.
          </p>
          <p className="text-body-m text-text-2">
            VÆRØX sits between those two options as a lean, technical implementation partner. We
            understand how small B2B sales teams actually operate—and how to build reliable Python,
            enrichment, AI research, and CRM plumbing underneath them.
          </p>
        </div>

        <aside className="bg-surface/40 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="text-overline text-text-3 mb-3">Studio Profile</div>
            <dl className="divide-y divide-line-1 hairline bg-canvas">
              <div className="px-4 py-3 flex justify-between gap-3">
                <dt className="text-overline text-text-3">Model</dt>
                <dd className="text-caption font-mono text-text-1">Independent · Solo-Led</dd>
              </div>
              <div className="px-4 py-3 flex justify-between gap-3">
                <dt className="text-overline text-text-3">Domain</dt>
                <dd className="text-caption font-mono text-text-1">vaerox.dev</dd>
              </div>
              <div className="px-4 py-3 flex justify-between gap-3">
                <dt className="text-overline text-text-3">Public Lab</dt>
                <dd className="text-caption font-mono text-text-1">autonomous-gtm-engine</dd>
              </div>
              <div className="px-4 py-3 flex justify-between gap-3">
                <dt className="text-overline text-text-3">Direct</dt>
                <dd className="text-caption font-mono text-text-1">{BRAND.email}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-2.5">
            <a
              href={BRAND.prototypeRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 hairline bg-canvas hover:bg-raised text-caption font-mono text-text-1 transition-micro"
            >
              <span>Public GTM Prototype</span>
              <ExternalLink className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
            </a>
            <a
              href={BRAND.githubOrg}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 hairline bg-canvas hover:bg-raised text-caption font-mono text-text-1 transition-micro"
            >
              <span>GitHub Organization</span>
              <ExternalLink className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
            </a>
            <a
              href={BRAND.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 hairline bg-canvas hover:bg-raised text-caption font-mono text-text-1 transition-micro"
            >
              <span>LinkedIn Company Page</span>
              <ExternalLink className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </section>

      {/* Operating Philosophy */}
      <section className="mb-14">
        <div className="mb-6">
          <span className="text-overline text-signal">Operating Philosophy</span>
          <h2 className="mt-2 text-heading-l text-text-1">Six principles behind every build.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line-1 hairline">
          {PRINCIPLES.map((p) => (
            <article key={p.code} className="bg-canvas p-6">
              <span className="font-mono text-metadata text-signal">{p.code}</span>
              <h3 className="mt-3 text-heading-s text-text-1">{p.title}</h3>
              <p className="mt-2 text-body-s text-text-2">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Secondary Archive Notice + Next Step */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-1 hairline">
        <div className="bg-canvas p-6 md:p-8 flex flex-col justify-between gap-4">
          <div>
            <span className="text-overline text-text-3">Technical Archive</span>
            <h3 className="mt-2 text-heading-m text-text-1">
              Explore engineering notes, ADRs, and prior builds.
            </h3>
            <p className="mt-2 text-body-s text-text-2">
              Alongside our focused GTM Systems practice, VÆRØX maintains a public technical archive
              of architecture decision records, applied ML experiments, and system dossiers.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-button text-text-1 hover:text-signal transition-micro"
          >
            <span>Browse Technical Archive</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="bg-surface/40 p-6 md:p-8 flex flex-col justify-between gap-4">
          <div>
            <span className="text-overline text-signal">Work Together</span>
            <h3 className="mt-2 text-heading-m text-text-1">
              Ready to diagnose your GTM infrastructure?
            </h3>
            <p className="mt-2 text-body-s text-text-2">
              Walk us through how prospecting, account research, and CRM updates run today.
            </p>
          </div>
          <Link
            to="/contact"
            search={{ offer: "gtm-systems-audit" }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro w-fit"
          >
            <span>Start with a GTM audit</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </SectionShell>
  );
}
