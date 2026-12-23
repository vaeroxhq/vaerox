import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { SERVICES, LEGACY_SERVICE_REDIRECTS, findService, type Service } from "@/lib/services-data";
import { getServiceExtras } from "@/lib/service-extras";
import { BRAND } from "@/lib/gtm-data";
import { PageHeader, SectionShell } from "@/components/section/section-bits";
import { Breadcrumbs } from "@/components/doc/breadcrumbs";

const checks: Record<string, string> = {
  "gtm-systems-audit":
    "Share a redacted export and routing rules. Trace one missed handoff together. Accept the audit when each finding has evidence, an owner and a repeatable check. Repairs are scoped separately.",
  "account-intelligence-enrichment":
    "Bring target criteria and exclusions. Replay a duplicate and a missing source. Expect one account, a dated evidence link for each claim and unresolved fields marked unknown. A valid domain cannot verify a mailbox.",
  "outbound-systems-personalization":
    "Supply approved messaging and suppression rules. Test an excluded domain and an unsupported claim. The first must be blocked and the second held for review. Draft approval cannot guarantee delivery.",
  "crm-revops-automation":
    "Provide a field map and sandbox records. Replay one event twice and simulate a failed write. Expect one update, preserved ownership and a recoverable error. Historical cleanup needs separate rules.",
  "fractional-gtm-engineering":
    "Share the backlog, owners and access boundaries. Agree on one release per trial scope. A teammate should be able to run and roll back the change from the handover notes. Support hours are agreed separately.",
};
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }): Service => {
    const legacyTarget = LEGACY_SERVICE_REDIRECTS[params.slug];
    if (legacyTarget) {
      if (legacyTarget.startsWith("/")) {
        throw redirect({ statusCode: 301, to: legacyTarget as "/services" });
      }
      throw redirect({ statusCode: 301, to: "/services/$slug", params: { slug: legacyTarget } });
    }
    const svc = findService(params.slug);
    if (!svc) throw notFound();
    return svc;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.slug === "fractional-gtm-engineering" ? "Fractional GTM Engineer for SaaS Teams" : loaderData.slug === "crm-revops-automation" ? "CRM & RevOps Automation for Startups" : loaderData.name} — VÆRØX`,
          },
          { name: "description", content: loaderData.overview },
          { property: "og:title", content: `${loaderData.name} — VÆRØX` },
          { property: "og:description", content: loaderData.tagline },
          { property: "og:url", content: `${BRAND.domain}/services/${loaderData.slug}` },
        ]
      : [],
    links: loaderData
      ? [{ rel: "canonical", href: `${BRAND.domain}/services/${loaderData.slug}` }]
      : [],
  }),
  notFoundComponent: () => (
    <SectionShell>
      <div className="pt-20">
        <div className="text-overline text-signal">404</div>
        <h1 className="mt-2 text-heading-xl text-text-1">Service not found</h1>
        <p className="mt-2 text-body-s text-text-2">
          That service identifier does not match one of VÆRØX&apos;s five core GTM offerings.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-signal text-signal-ink text-button"
        >
          View all 5 GTM services →
        </Link>
      </div>
    </SectionShell>
  ),
  component: ServiceDetail,
});

function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-overline text-signal mb-3">{heading}</h2>
      {children}
    </section>
  );
}

function NumberedList({ items, prefix }: { items: string[]; prefix: string }) {
  return (
    <ul className="hairline bg-canvas divide-y divide-line-1">
      {items.map((it, i) => (
        <li key={it} className="px-4 py-3.5 grid grid-cols-[48px_1fr] gap-3 items-start">
          <span className="text-metadata text-text-3 pt-0.5">
            {prefix}-{String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-body-s text-text-2">{it}</span>
        </li>
      ))}
    </ul>
  );
}

function ServiceDetail() {
  const s = Route.useLoaderData() as Service;
  const ex = getServiceExtras(s.slug);
  const currentIdx = SERVICES.findIndex((x) => x.slug === s.slug);

  return (
    <SectionShell>
      <Breadcrumbs
        items={[
          { label: "VÆRØX", to: "/" },
          { label: "Services", to: "/services" },
          { label: s.name },
        ]}
      />

      <PageHeader
        section={`§ · Services / ${s.code}`}
        title={s.name}
        summary={s.overview}
        meta={[
          { label: "Offer Code", value: s.code },
          { label: "Focus", value: s.tagline.split(".").at(0) ?? s.tagline },
          {
            label: "Capabilities",
            value: `${s.capabilities.length.toString().padStart(2, "0")} items`,
          },
          { label: "Contact", value: BRAND.email },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-px bg-line-1 hairline">
        <div className="bg-canvas p-6 md:p-8 space-y-10">
          <Block heading="How VÆRØX Approaches This">
            <p className="text-body-m text-text-1 max-w-[660px]">{s.approach}</p>
          </Block>

          <Block heading="Core Capabilities">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line-1 hairline">
              {s.capabilities.map((cap) => (
                <li key={cap} className="bg-canvas px-4 py-3.5 flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-signal shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-body-s text-text-1">{cap}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block heading="Problems This Solves">
            <NumberedList items={ex.problemsSolved} prefix="PS" />
          </Block>

          <Block heading="Who This Is Built For">
            <NumberedList items={ex.idealClients} prefix="IC" />
          </Block>

          <Block heading="Pilot inputs and acceptance checks">
            <p className="text-body-s text-text-2">{checks[s.slug]}</p>
            <a className="text-signal underline" href="/journal">
              Explore implementation guides
            </a>
          </Block>
          <Block heading="Concrete Deliverables">
            <NumberedList items={ex.deliverables} prefix="DL" />
          </Block>

          <Block heading="Safety, Provenance & Handover">
            <div className="hairline bg-signal-dim border-signal-border p-5 space-y-3">
              <div className="flex items-center gap-2 text-overline text-signal">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Engineering Guardrails</span>
              </div>
              <ul className="space-y-2">
                {ex.safetyAndHandover.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-body-s text-text-1">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-signal shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Block>

          <Block heading="Example Workflows">
            <ul className="hairline bg-canvas divide-y divide-line-1">
              {s.examples.map((exi) => (
                <li key={exi} className="px-4 py-3.5 text-body-s text-text-2">
                  {exi}
                </li>
              ))}
            </ul>
          </Block>

          {ex.faqs.length > 0 && (
            <Block heading="Service Questions">
              <dl className="hairline bg-canvas divide-y divide-line-1">
                {ex.faqs.map((f) => (
                  <div
                    key={f.q}
                    className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 px-4 py-4"
                  >
                    <dt className="text-body-s font-medium text-text-1">{f.q}</dt>
                    <dd className="text-body-s text-text-2">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}
        </div>

        {/* Right Sidebar CTA & Stack */}
        <aside className="bg-surface/40 p-6 space-y-8">
          <div className="hairline bg-canvas p-5">
            <div className="text-overline text-signal">Start Here</div>
            <h3 className="mt-2 text-heading-s text-text-1">{s.ctaLabel}</h3>
            <p className="mt-2 text-caption text-text-2">
              Share your current stack and where prospecting or RevOps is slowing down.
            </p>
            <Link
              to="/contact"
              search={{ offer: s.slug }}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
            >
              <span>{s.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <div className="text-overline text-text-3">Engagement Scope</div>
            <p className="mt-2 text-body-s text-text-2">{ex.typicalScope}</p>
          </div>

          <div className="hairline-t pt-6">
            <div className="text-overline text-text-3">Compatible Stack</div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {s.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-sm hairline bg-canvas font-mono text-caption text-text-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hairline-t pt-6 space-y-2.5">
            <div className="text-overline text-text-3">Related Pages</div>
            <Link
              to="/process"
              className="block text-body-s text-text-2 hover:text-signal transition-micro"
            >
              How engagements run →
            </Link>
            <Link
              to="/work"
              className="block text-body-s text-text-2 hover:text-signal transition-micro"
            >
              Inspect Autonomous GTM Engine →
            </Link>
            <a
              href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`${s.code}: ${s.name}`)}`}
              className="block font-mono text-caption text-text-2 hover:text-text-1"
            >
              {BRAND.email} →
            </a>
          </div>
        </aside>
      </div>

      {/* Prev / Next Services Strip */}
      <div className="hairline-t mt-14 pt-8 flex flex-wrap items-center justify-between gap-4">
        <Link to="/services" className="text-button text-text-2 hover:text-text-1 transition-micro">
          ← All 5 GTM services
        </Link>
        <div className="flex items-center gap-4">
          {currentIdx > 0 && (
            <Link
              to="/services/$slug"
              params={{ slug: SERVICES[currentIdx - 1].slug }}
              className="text-caption font-mono text-text-2 hover:text-signal"
            >
              ← {SERVICES[currentIdx - 1].code}
            </Link>
          )}
          <span className="text-metadata text-text-3">
            {currentIdx + 1} / {SERVICES.length}
          </span>
          {currentIdx < SERVICES.length - 1 && (
            <Link
              to="/services/$slug"
              params={{ slug: SERVICES[currentIdx + 1].slug }}
              className="text-caption font-mono text-text-2 hover:text-signal"
            >
              {SERVICES[currentIdx + 1].code} →
            </Link>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
