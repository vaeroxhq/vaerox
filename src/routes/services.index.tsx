import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { BRAND } from "@/lib/gtm-data";
import { PageHeader, SectionShell } from "@/components/section/section-bits";
import { Breadcrumbs } from "@/components/doc/breadcrumbs";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "GTM Engineering Services — VÆRØX" },
      {
        name: "description",
        content:
          "Five focused GTM Systems Engineering offers: GTM Systems Audit, Account Intelligence & Enrichment, Outbound Systems & Personalization, CRM & RevOps Automation, and Fractional GTM Engineering.",
      },
      { property: "og:title", content: "GTM Engineering Services — VÆRØX" },
      {
        property: "og:description",
        content:
          "Technical implementation for prospecting, account research, human-reviewed outbound, and CRM workflows.",
      },
      { property: "og:url", content: `${BRAND.domain}/services` },
    ],
    links: [{ rel: "canonical", href: `${BRAND.domain}/services` }],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <SectionShell>
      <Breadcrumbs items={[{ label: "VÆRØX", to: "/" }, { label: "Services" }]} />
      <PageHeader
        section="§ · GTM Services"
        title="Five core systems we engineer."
        summary="VÆRØX replaces fragmented prospecting scripts and manual spreadsheets with maintainable GTM infrastructure built inside your existing stack. Start with a diagnostic audit or scope a specific pipeline build."
        meta={[
          { label: "Core Offers", value: "05 GTM Systems" },
          { label: "Primary ICP", value: "Seed–Series A B2B" },
          { label: "Engagement", value: "Fixed Scope / Fractional" },
          { label: "Contact", value: BRAND.email },
        ]}
      />

      <div className="space-y-4">
        {SERVICES.map((s, idx) => (
          <article
            key={s.slug}
            className="hairline bg-canvas hover:bg-surface/40 transition-ui p-6 md:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-metadata text-signal">{s.code}</span>
                  {idx === 0 && (
                    <span className="px-2 py-0.5 rounded-sm bg-signal-dim border border-signal-border text-[10px] font-mono uppercase tracking-wider text-signal">
                      Recommended Entry Point
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-heading-l text-text-1">{s.name}</h2>
                <p className="mt-1.5 text-body-m font-medium text-text-2">{s.tagline}</p>
                <p className="mt-4 text-body-s text-text-2 max-w-[65ch]">{s.overview}</p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
                  >
                    <span>Explore {s.code}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    search={{ offer: s.slug }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm hairline bg-surface/60 hover:bg-raised text-button text-text-1 transition-micro"
                  >
                    <span>{s.ctaLabel}</span>
                  </Link>
                </div>
              </div>

              <div className="hairline bg-surface/40 p-5">
                <div className="text-overline text-text-3 mb-3">Core Capabilities</div>
                <ul className="space-y-2">
                  {s.capabilities.slice(0, 6).map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-body-s text-text-2">
                      <Check className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 hairline-t">
                  <div className="text-overline text-text-3 mb-2">Typical Stack</div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-sm hairline bg-canvas font-mono text-caption text-text-2"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Guidance Strip */}
      <div className="mt-12 hairline bg-surface/50 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="text-overline text-signal">Not sure where to start?</div>
          <h3 className="mt-2 text-heading-m text-text-1">
            Most teams begin with GTM-01: GTM Systems Audit.
          </h3>
          <p className="mt-1.5 text-body-s text-text-2 max-w-[60ch]">
            We map your current prospecting, enrichment, outbound, and CRM flow before recommending
            new tools or code.
          </p>
        </div>
        <Link
          to="/contact"
          search={{ offer: "gtm-systems-audit" }}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro shrink-0"
        >
          <span>Request a GTM audit</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </SectionShell>
  );
}
