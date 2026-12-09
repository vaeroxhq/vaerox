import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, GitBranch } from "lucide-react";
import { BRAND } from "@/lib/gtm-data";

const SCHEMATIC_LAYERS = [
  {
    id: "signals",
    step: "01",
    label: "Signal Ingestion",
    spec: "Python collectors · RSS · Hiring feeds · ICP rules",
    detail:
      "Detects hiring intent, launch activity, and technical stack fit from verified public sources before any enrichment runs.",
    fields: [
      { k: "Source", v: "YC OSS / HN Hiring / Funding RSS" },
      { k: "Filter", v: "Seed–Series A · DevTools & B2B SaaS" },
      { k: "Check", v: "Domain MX & CRM suppression" },
    ],
  },
  {
    id: "intel",
    step: "02",
    label: "Account Intelligence",
    spec: "Source-cited research · Waterfall enrichment",
    detail:
      "Builds structured account briefs with URLs attached, maps decision-makers, and tags every field with provenance.",
    fields: [
      { k: "Output", v: "1-page account brief + buyer roles" },
      { k: "Provenance", v: "URL + timestamp per extracted claim" },
      { k: "Hygiene", v: "Deduplicated prior to outreach queue" },
    ],
  },
  {
    id: "review",
    step: "03",
    label: "Human Review Gate",
    spec: "AI-prepared draft · Explicit human approval",
    detail:
      "LLMs synthesize research into concise draft candidates; founders or AEs approve, edit, or reject before anything sends.",
    fields: [
      { k: "Policy", v: "Zero unreviewed autonomous sends" },
      { k: "Controls", v: "Opt-out check · Daily pacing cap" },
      { k: "Channels", v: "Email & LinkedIn prep queues" },
    ],
  },
  {
    id: "crm",
    step: "04",
    label: "CRM & RevOps Sync",
    spec: "HubSpot · Attio · Pipedrive · Webhooks",
    detail:
      "Logs approved touches, classifies replies, creates follow-up tasks, and preserves manual notes via field ownership rules.",
    fields: [
      { k: "Sync", v: "Idempotent API & webhook handlers" },
      { k: "Routing", v: "Reply intent → stage & task creation" },
      { k: "Ownership", v: "Code & schemas in your workspace" },
    ],
  },
] as const;

export function Hero() {
  const [activeLayer, setActiveLayer] = useState<string>("signals");
  const current = SCHEMATIC_LAYERS.find((l) => l.id === activeLayer) ?? SCHEMATIC_LAYERS[0];

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-10 items-start">
        {/* Left: Core positioning & conversion CTAs */}
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm hairline bg-surface/70 mb-8 animate-hero-logo">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            <span className="text-overline text-text-2">VÆRØX / GTM SYSTEMS ENGINEERING</span>
          </div>

          <h1 className="text-display-xl text-text-1 text-balance animate-hero-heading">
            Turn scattered prospecting into a GTM system your team owns.
          </h1>

          <p className="mt-6 max-w-[640px] text-body-l text-text-2 animate-hero-description">
            We build account intelligence, signal-led prospecting, human-reviewed outbound and CRM
            workflows for Seed–Series A AI, DevTools and B2B SaaS teams.
          </p>

          <p className="mt-4 font-mono text-caption text-text-3 animate-hero-description">
            {BRAND.tagline}
          </p>

          {/* CTA Hierarchy */}
          <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 animate-hero-buttons">
            <Link
              to="/contact"
              search={{ offer: "gtm-systems-audit" }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
            >
              <span>Start with a GTM audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm hairline-strong bg-surface/70 text-text-1 hover:bg-raised text-button transition-micro"
            >
              <span>Explore what we build</span>
            </Link>

            <Link
              to="/work"
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2.5 text-button text-text-2 hover:text-signal transition-micro"
            >
              <span>View our GTM engineering prototype</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Interactive GTM Architecture Schematic */}
        <div className="hairline bg-surface/60 rounded-sm overflow-hidden animate-hero-description">
          <div className="px-4 py-3 hairline-b bg-surface flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <GitBranch className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
              <span className="text-overline text-text-2">Reference GTM Architecture</span>
            </div>
            <span className="text-metadata text-text-3">Illustrative Blueprint</span>
          </div>

          {/* 4-Layer Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-px bg-line-1 hairline-b">
            {SCHEMATIC_LAYERS.map((layer) => {
              const isSelected = layer.id === current.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayer(layer.id)}
                  className={`text-left px-3.5 py-3 transition-micro cursor-pointer ${
                    isSelected
                      ? "bg-raised text-text-1"
                      : "bg-canvas text-text-3 hover:bg-surface hover:text-text-2"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-signal">{layer.step}</span>
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    )}
                  </div>
                  <div className="mt-1 text-caption font-medium text-text-1 truncate">
                    {layer.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Layer Inspection */}
          <div className="p-5 bg-canvas">
            <div className="flex items-center justify-between gap-3">
              <span className="text-overline text-signal shrink-0 whitespace-nowrap">
                Layer {current.step}
              </span>
              <span className="text-caption font-mono text-text-3 truncate text-right">
                {current.spec}
              </span>
            </div>

            <h2 className="mt-2 text-heading-s text-text-1">{current.label}</h2>
            <p className="mt-2 text-body-s text-text-2">{current.detail}</p>

            <dl className="mt-4 hairline bg-surface/50 divide-y divide-line-1">
              {current.fields.map((f) => (
                <div
                  key={f.k}
                  className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                >
                  <dt className="text-overline text-text-3 shrink-0">{f.k}</dt>
                  <dd className="text-caption font-mono text-text-1 sm:text-right">{f.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 pt-3 hairline-t flex items-center justify-between gap-3 text-caption text-text-3">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
                Provenance & human approval built in
              </span>
              <span className="inline-flex items-center gap-1 text-text-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
                Owned in your stack
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Studio Positioning Strip */}
      <dl className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-1 hairline">
        <SummaryCell label="Primary ICP" value="Seed–Series A AI, DevTools & SaaS" />
        <SummaryCell label="Core Stack" value="Python · Clay · HubSpot · Attio" />
        <SummaryCell label="Outbound Policy" value="Human-Reviewed & Signal-Led" />
        <SummaryCell label="Delivery Model" value="Founder-Led · Direct Handover" />
      </dl>
    </section>
  );
}

function SummaryCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-canvas px-4 py-4">
      <dt className="text-overline text-text-3">{label}</dt>
      <dd className="mt-1.5 text-body-s font-medium text-text-1">{value}</dd>
    </div>
  );
}
