import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Layers,
} from "lucide-react";
import { AUTONOMOUS_GTM_ENGINE, BRAND } from "@/lib/gtm-data";
import { PROJECTS } from "@/lib/projects-data";
import { PageHeader, SectionShell } from "@/components/section/section-bits";
import { Breadcrumbs } from "@/components/doc/breadcrumbs";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work & Public Prototype — Autonomous GTM Engine | VÆRØX" },
      {
        name: "description",
        content:
          "Technical breakdown of VÆRØX's public GTM prototype (Autonomous GTM Engine), LeadPulse, and related engineering builds—documenting architecture, stack, working parts, and limitations.",
      },
      { property: "og:title", content: "Work — VÆRØX" },
      {
        property: "og:description",
        content:
          "Public GTM engineering prototype and verifiable systems work built in Python, LangGraph, and TypeScript.",
      },
      { property: "og:url", content: `${BRAND.domain}/work` },
    ],
    links: [{ rel: "canonical", href: `${BRAND.domain}/work` }],
  }),
  component: WorkPage,
});

function WorkPage() {
  const gtmRelevantProjects = PROJECTS.filter((p) => p.slug === "leadpulse" || p.slug === "axiom");
  const archiveProjects = PROJECTS.filter((p) => p.slug !== "leadpulse" && p.slug !== "axiom");

  return (
    <SectionShell>
      <Breadcrumbs items={[{ label: "VÆRØX", to: "/" }, { label: "Work" }]} />

      <PageHeader
        section="§ · Work & Public Lab"
        title="Verifiable engineering, built in public."
        summary="VÆRØX does not publish fabricated client case studies or invented pipeline numbers. Instead, inspect our public GTM engineering repository, prototype architectures, and honest maturity notes below."
        meta={[
          { label: "Flagship Repo", value: "autonomous-gtm-engine" },
          { label: "Stage", value: "Public Prototype" },
          { label: "Core Stack", value: "Python · LangGraph" },
          { label: "Source", value: "github.com/vidorc" },
        ]}
      />

      {/* Primary Feature: Autonomous GTM Engine */}
      <section id="autonomous-gtm-engine" className="scroll-mt-24 mb-16">
        <div className="hairline bg-surface/40">
          {/* Header Banner */}
          <div className="p-6 md:p-8 hairline-b flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-signal-dim border border-signal-border text-overline text-signal">
                <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{AUTONOMOUS_GTM_ENGINE.stage}</span>
              </div>
              <h2 className="mt-3 text-heading-xl text-text-1">{AUTONOMOUS_GTM_ENGINE.name}</h2>
              <p className="mt-1.5 text-body-m text-text-2">{AUTONOMOUS_GTM_ENGINE.subtitle}</p>
              <p className="mt-4 max-w-2xl text-body-s text-text-2">
                Source walkthrough · In ai_copilot/2_ai_copilot.py, the graph passes homepage text
                to a founder search and then a drafting step. Try this exercise with synthetic data.
                Give a reviewer a draft naming a founder and a page with no named team. Hold the
                draft until the identity is verified. This is a proposed human check. The graph
                itself ends after writing.
              </p>
            </div>

            <a
              href={AUTONOMOUS_GTM_ENGINE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro shrink-0"
            >
              <span>View Repository on GitHub</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Overview + Why Built */}
          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 hairline-b bg-canvas">
            <div>
              <h3 className="text-overline text-signal mb-2">What It Does</h3>
              <p className="text-body-s text-text-2 leading-relaxed">
                {AUTONOMOUS_GTM_ENGINE.summary}
              </p>
            </div>
            <div>
              <h3 className="text-overline text-signal mb-2">Why It Was Built</h3>
              <p className="text-body-s text-text-2 leading-relaxed">
                {AUTONOMOUS_GTM_ENGINE.whyBuilt}
              </p>
            </div>
          </div>

          {/* Architecture Flow SVG */}
          <div className="p-6 md:p-8 hairline-b bg-surface/20">
            <div className="flex items-center gap-2 text-overline text-text-3 mb-4">
              <GitBranch className="w-4 h-4 text-signal" aria-hidden="true" />
              <span>Repository Architecture (Inspected From Source)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-line-1 hairline">
              {AUTONOMOUS_GTM_ENGINE.modules.map((mod, idx) => (
                <div key={mod.dir} className="bg-canvas p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-metadata text-signal">
                        0{idx + 1} · {mod.dir}
                      </span>
                    </div>
                    <h4 className="mt-2 text-heading-s text-text-1">{mod.role}</h4>
                    <p className="mt-2 text-caption text-text-2 leading-relaxed">{mod.detail}</p>
                  </div>

                  <div className="mt-4 pt-3 hairline-t">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-text-3 mb-1.5">
                      Verified files
                    </div>
                    <ul className="space-y-1">
                      {mod.files.map((f) => (
                        <li key={f} className="font-mono text-[11px] text-text-2 truncate">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="p-6 md:p-8 hairline-b bg-canvas">
            <h3 className="text-overline text-text-3 mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {AUTONOMOUS_GTM_ENGINE.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-sm hairline bg-surface/60 font-mono text-caption text-text-1"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Honest Maturity Breakdown: Working / Prototype / Research / Planned */}
          <div className="p-6 md:p-8 hairline-b bg-canvas">
            <h3 className="text-overline text-signal mb-4">
              Implementation Maturity Matrix (Verified Against Repo)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-1 hairline">
              <MaturityCard
                title="Working Implementation"
                badge="VERIFIED IN CODE"
                items={AUTONOMOUS_GTM_ENGINE.maturity.working}
                tone="signal"
              />
              <MaturityCard
                title="Prototype"
                badge="EXPERIMENTAL"
                items={AUTONOMOUS_GTM_ENGINE.maturity.prototype}
                tone="warning"
              />
              <MaturityCard
                title="Research"
                badge="ACTIVE EVALUATION"
                items={AUTONOMOUS_GTM_ENGINE.maturity.research}
                tone="info"
              />
              <MaturityCard
                title="Planned Functionality"
                badge="NEXT PHASE"
                items={AUTONOMOUS_GTM_ENGINE.maturity.planned}
                tone="muted"
              />
            </div>
          </div>

          {/* Current Limitations & Client Translation */}
          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 bg-canvas">
            <div>
              <div className="flex items-center gap-2 text-overline text-warning mb-3">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                <span>Current Limitations</span>
              </div>
              <ul className="space-y-2.5">
                {AUTONOMOUS_GTM_ENGINE.limitations.map((lim) => (
                  <li key={lim} className="flex items-start gap-2.5 text-body-s text-text-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-warning shrink-0" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 text-overline text-signal mb-3">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>How This Translates to Client Systems</span>
              </div>
              <ul className="space-y-2.5">
                {AUTONOMOUS_GTM_ENGINE.clientLessons.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-2.5 text-body-s text-text-2">
                    <CheckCircle2
                      className="w-4 h-4 text-signal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant GTM & Orchestration Dossiers from VÆRØX Corpus */}
      <section className="mb-16">
        <div className="mb-6">
          <span className="text-overline text-signal">Related Studio Prototypes</span>
          <h2 className="mt-2 text-heading-l text-text-1">
            Supporting revenue & workflow prototypes.
          </h2>
          <p className="mt-2 text-body-s text-text-2 max-w-[68ch]">
            Selected systems from the VÆRØX engineering catalogue that directly support GTM scoring,
            human-reviewed drafting, and durable workflow execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-1 hairline">
          {gtmRelevantProjects.map((proj) => (
            <Link
              key={proj.slug}
              to="/projects/$slug"
              params={{ slug: proj.slug }}
              className="group bg-canvas p-6 hover:bg-surface transition-ui flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-metadata text-signal">{proj.stage}</span>
                  <ArrowRight
                    className="w-4 h-4 text-text-3 group-hover:text-signal group-hover:translate-x-1 transition-ui"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 text-heading-m text-text-1">{proj.name}</h3>
                <p className="mt-2 text-body-s text-text-2">{proj.description}</p>
                <p className="mt-3 text-caption text-text-3">{proj.outcome}</p>
              </div>

              <div className="mt-6 pt-4 hairline-t flex flex-wrap gap-1.5">
                {proj.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-sm hairline bg-surface/60 font-mono text-caption text-text-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Secondary Engineering Archive */}
      <section className="hairline bg-surface/30 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 hairline-b">
          <div>
            <div className="flex items-center gap-2 text-overline text-text-3">
              <Layers className="w-4 h-4 text-signal" aria-hidden="true" />
              <span>Secondary Engineering Archive</span>
            </div>
            <h2 className="mt-2 text-heading-m text-text-1">
              Broader AI & software engineering builds.
            </h2>
            <p className="mt-1.5 text-body-s text-text-2 max-w-[64ch]">
              Prior VÆRØX engineering builds outside the GTM domain remain documented in the
              technical archive for visitors inspecting our broader Python, data, and AI engineering
              depth.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm hairline bg-canvas hover:bg-raised text-button text-text-1 transition-micro shrink-0"
          >
            <span>Open full archive</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {archiveProjects.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="hairline bg-canvas p-4 hover:bg-surface transition-micro block"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-caption font-medium text-text-1">{p.name}</span>
                <span className="font-mono text-[10px] uppercase text-text-3">{p.stage}</span>
              </div>
              <p className="mt-1.5 text-caption text-text-3 line-clamp-2">{p.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </SectionShell>
  );
}

function MaturityCard({
  title,
  badge,
  items,
  tone,
}: {
  title: string;
  badge: string;
  items: readonly string[];
  tone: "signal" | "warning" | "info" | "muted";
}) {
  const toneCls =
    tone === "signal"
      ? "text-signal"
      : tone === "warning"
        ? "text-warning"
        : tone === "info"
          ? "text-info"
          : "text-text-3";

  return (
    <div className="bg-canvas p-5">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h4 className="text-heading-s text-text-1">{title}</h4>
        <span className={`font-mono text-[10px] tracking-wider uppercase ${toneCls}`}>{badge}</span>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-caption text-text-2">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-line-3 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
