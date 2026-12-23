import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

/**
 * What We Build — Five core GTM Systems Engineering offers.
 */
export function ServicesPreview() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-[720px]">
          <span className="text-overline text-signal">§03 · What We Build</span>
          <h2 className="mt-3 text-heading-xl text-text-1">
            Five focused GTM systems engagements.
          </h2>
          <p className="mt-3 text-body-m text-text-2">
            Every engagement targets a concrete layer of your revenue infrastructure—from initial
            workflow diagnosis to ongoing technical execution.
          </p>
        </div>

        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-button text-text-1 hover:text-signal transition-micro shrink-0"
        >
          <span>Compare all 5 offers</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line-1 hairline">
        {SERVICES.map((s, idx) => {
          const isEntry = idx === 0;
          return (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className={`group bg-canvas p-6 flex flex-col justify-between hover:bg-surface transition-ui ${
                isEntry ? "lg:col-span-2 bg-surface/40" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-metadata text-signal">{s.code}</span>
                    {isEntry && (
                      <span className="px-2 py-0.5 rounded-sm bg-signal-dim border border-signal-border text-[10px] font-mono uppercase tracking-wider text-signal">
                        Recommended starting point
                      </span>
                    )}
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-text-3 group-hover:text-signal group-hover:translate-x-1 transition-ui"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 text-heading-m text-text-1 group-hover:text-signal transition-micro">
                  {s.name}
                </h3>
                <p className="mt-1.5 text-body-s font-medium text-text-2">{s.tagline}</p>
                <p className="mt-3 text-body-s text-text-3">{s.overview}</p>
              </div>

              <div className="mt-6 pt-4 hairline-t">
                <div className="flex flex-wrap gap-1.5">
                  {s.capabilities.slice(0, isEntry ? 4 : 3).map((cap) => (
                    <span
                      key={cap}
                      className="px-2 py-1 rounded-sm hairline bg-surface/60 text-caption text-text-2"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-caption font-mono text-text-3 group-hover:text-text-1">
                  <span>Inspect deliverables & scope</span>
                  <span>→</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
