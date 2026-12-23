import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileCode2, Layers } from "lucide-react";
import { BRAND, PROCESS_PHASES } from "@/lib/gtm-data";
import { PageHeader, SectionShell } from "@/components/section/section-bits";
import { Breadcrumbs } from "@/components/doc/breadcrumbs";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — How We Engineer GTM Systems | VÆRØX" },
      {
        name: "description",
        content:
          "How working with VÆRØX runs from initial conversation and GTM workflow diagnosis through architecture, implementation, testing, documentation, and team handover.",
      },
      { property: "og:title", content: "Process — VÆRØX" },
      {
        property: "og:description",
        content:
          "Transparent, engineering-led GTM delivery: Diagnose, Blueprint, Build, and Handover.",
      },
      { property: "og:url", content: `${BRAND.domain}/process` },
    ],
    links: [{ rel: "canonical", href: `${BRAND.domain}/process` }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <SectionShell>
      <Breadcrumbs items={[{ label: "VÆRØX", to: "/" }, { label: "Process" }]} />

      <PageHeader
        section="§ · Process"
        title="How working with VÆRØX runs."
        summary="Every engagement is scoped around the actual workflow bottleneck—never a cookie-cutter agency package. You see the diagnosis, approve the architecture, inspect the implementation in your own stack, and receive documented systems your team owns."
        meta={[
          { label: "Phases", value: "09 Delivery Steps" },
          { label: "Scoping", value: "Problem-First" },
          { label: "Structures", value: "Fixed Scope / Monthly" },
          { label: "Ownership", value: "Client Repositories" },
        ]}
      />

      {/* Engagement Models */}
      <section className="mb-14">
        <div className="text-overline text-signal mb-4">Commercial Structure</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-1 hairline">
          <div className="bg-canvas p-6 md:p-8">
            <div className="flex items-center gap-2 text-overline text-text-3">
              <FileCode2 className="w-4 h-4 text-signal" aria-hidden="true" />
              <span>Model 01</span>
            </div>
            <h2 className="mt-3 text-heading-m text-text-1">Fixed-Scope Projects</h2>
            <p className="mt-2 text-body-s text-text-2">
              Best for GTM Systems Audits, building a defined account-intelligence pipeline,
              implementing a human-reviewed outbound workflow, or wiring CRM integrations around
              explicit milestones.
            </p>
            <ul className="mt-5 pt-4 hairline-t space-y-2 text-body-s text-text-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                <span>Clear written scope and deliverables agreed before build starts</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                <span>Built directly inside your cloud, CRM, and Git repositories</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                <span>Includes documentation, runbooks, and team walkthrough</span>
              </li>
            </ul>
          </div>

          <div className="bg-canvas p-6 md:p-8">
            <div className="flex items-center gap-2 text-overline text-text-3">
              <Layers className="w-4 h-4 text-signal" aria-hidden="true" />
              <span>Model 02</span>
            </div>
            <h2 className="mt-3 text-heading-m text-text-1">Ongoing Monthly Arrangements</h2>
            <p className="mt-2 text-body-s text-text-2">
              Used for Fractional GTM Engineering where your signal sources, enrichment waterfalls,
              research prompts, and CRM automation need steady engineering iteration alongside an
              active revenue motion.
            </p>
            <ul className="mt-5 pt-4 hairline-t space-y-2 text-body-s text-text-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                <span>Dedicated technical operator maintaining and extending live pipelines</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                <span>Continuous rubric and scoring adjustments based on real replies</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                <span>No long lock-in; documentation stays current every week</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9-Step Delivery Sequence */}
      <section className="mb-14">
        <div className="mb-6">
          <span className="text-overline text-signal">End-to-End Sequence</span>
          <h2 className="mt-2 text-heading-l text-text-1">
            Nine steps from first conversation to clean handover.
          </h2>
        </div>

        <ol className="hairline bg-canvas divide-y divide-line-1">
          {PROCESS_PHASES.map((phase) => (
            <li
              key={phase.code}
              className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-[120px_240px_1fr] gap-3 md:gap-6 items-baseline hover:bg-surface/40 transition-micro"
            >
              <span className="font-mono text-metadata text-signal">{phase.code}</span>
              <h3 className="text-heading-s text-text-1">{phase.title}</h3>
              <p className="text-body-s text-text-2">{phase.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA Banner */}
      <div className="hairline bg-surface/50 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-overline text-signal">First Step</span>
          <h2 className="mt-2 text-heading-m text-text-1">
            Start with an honest look at your current GTM workflow.
          </h2>
          <p className="mt-1.5 text-body-s text-text-2 max-w-[60ch]">
            Tell us what tools you run today and where manual work or bad data is slowing your team
            down.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/contact"
            search={{ offer: "gtm-systems-audit" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
          >
            <span>Request a GTM audit</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-sm hairline bg-canvas hover:bg-raised text-button text-text-1 transition-micro"
          >
            <span>Explore services</span>
          </Link>
        </div>
      </div>
    </SectionShell>
  );
}
