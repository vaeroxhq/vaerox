import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, FlaskConical, Terminal } from "lucide-react";
import { AUTONOMOUS_GTM_ENGINE } from "@/lib/gtm-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

/**
 * Featured Work — Autonomous GTM Engine (Public Prototype / Lab Project).
 */
export function FeaturedWork() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-[740px]">
          <span className="text-overline text-signal">§06 · Featured Work</span>
          <h2 className="mt-3 text-heading-xl text-text-1">{AUTONOMOUS_GTM_ENGINE.name}</h2>
          <p className="mt-2 text-body-l text-text-2">{AUTONOMOUS_GTM_ENGINE.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={AUTONOMOUS_GTM_ENGINE.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm hairline-strong bg-surface/60 text-button text-text-1 hover:bg-raised transition-micro"
          >
            <span>Inspect GitHub Repo</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm text-button text-signal hover:underline"
          >
            <span>Full Technical Breakdown</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="hairline bg-surface/30">
        {/* Status Banner */}
        <div className="px-6 py-4 hairline-b bg-surface/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-4 h-4 text-signal" aria-hidden="true" />
            <span className="text-overline text-signal">{AUTONOMOUS_GTM_ENGINE.stage}</span>
          </div>
          <span className="font-mono text-caption text-text-3">
            github.com/vidorc/autonomous-gtm-engine
          </span>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8">
          <div>
            <p className="text-body-m text-text-2">{AUTONOMOUS_GTM_ENGINE.summary}</p>

            {/* 4 Verified Modules */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-line-1 hairline">
              {AUTONOMOUS_GTM_ENGINE.modules.map((mod) => (
                <div key={mod.dir} className="bg-canvas p-4">
                  <div className="font-mono text-caption text-signal">{mod.dir}</div>
                  <h3 className="mt-1 text-heading-s text-text-1">{mod.role}</h3>
                  <p className="mt-2 text-caption text-text-2 leading-relaxed">{mod.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Stack & Honest Scope */}
          <div className="flex flex-col justify-between gap-6 hairline bg-canvas p-6">
            <div>
              <div className="flex items-center gap-2 text-overline text-text-3">
                <Terminal className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
                <span>Verified Stack</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {AUTONOMOUS_GTM_ENGINE.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-sm hairline bg-surface/60 font-mono text-caption text-text-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-5 hairline-t">
                <div className="text-overline text-text-3 mb-2">
                  Prototype vs. Client Production
                </div>
                <p className="text-body-s text-text-2">
                  Built as an open local Python/Streamlit research lab—not a finished multi-tenant
                  SaaS product. Production client systems replace flat CSVs and prototype heuristics
                  with transactional storage, verified contact waterfalls, CRM webhooks, and strict
                  suppression controls.
                </p>
              </div>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center justify-between px-4 py-3 hairline bg-surface/60 hover:bg-raised text-button text-text-1 transition-micro"
            >
              <span>Read architecture, limitations & maturity status</span>
              <ArrowRight className="w-4 h-4 text-signal" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
