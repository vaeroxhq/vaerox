import { useState } from "react";
import { ShieldAlert, ArrowRight, Check } from "lucide-react";
import { GTM_PIPELINE_STAGES } from "@/lib/gtm-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

/**
 * Interactive 8-Stage GTM System Workflow:
 * DISCOVER → QUALIFY → RESEARCH → ENRICH → PERSONALIZE → APPROVE → EXECUTE → LEARN
 */
export function GtmPipelineDiagram() {
  const ref = useScrollReveal<HTMLElement>();
  const [activeId, setActiveId] = useState<string>("discover");
  const activeStage = GTM_PIPELINE_STAGES.find((s) => s.id === activeId) ?? GTM_PIPELINE_STAGES[0];

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="max-w-[760px] mb-10">
        <span className="text-overline text-signal">§04 · How The System Works</span>
        <h2 className="mt-3 text-heading-xl text-text-1">
          Eight deterministic stages from raw signal to CRM learning.
        </h2>
        <p className="mt-3 text-body-m text-text-2">
          Select any stage to inspect its inputs, automated processing, provenance guardrails, and
          handoff output. Human review sits explicitly between drafting and execution.
        </p>
      </div>

      {/* Visual SVG Flow Header (Desktop) */}
      <div className="hidden lg:block mb-4 px-2" aria-hidden="true">
        <svg viewBox="0 0 1120 34" className="w-full h-8 text-line-2" fill="none">
          <line x1="60" y1="17" x2="1060" y2="17" stroke="currentColor" strokeWidth="1" />
          {GTM_PIPELINE_STAGES.map((stage, i) => {
            const cx = 60 + i * 142.85;
            const isSelected = stage.id === activeStage.id;
            const isGate = stage.id === "approve";
            return (
              <g key={stage.id}>
                <circle
                  cx={cx}
                  cy="17"
                  r={isSelected ? 7 : 5}
                  fill={isSelected ? "var(--accent-signal)" : "var(--bg-canvas)"}
                  stroke={isGate || isSelected ? "var(--accent-signal)" : "var(--line-3)"}
                  strokeWidth="1.5"
                />
                {i < GTM_PIPELINE_STAGES.length - 1 && (
                  <path
                    d={`M ${cx + 68} 13 L ${cx + 74} 17 L ${cx + 68} 21`}
                    stroke="var(--line-3)"
                    strokeWidth="1.2"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Stage Selector Grid — responsive from mobile 2-col to desktop 8-col */}
      <div
        role="tablist"
        aria-label="GTM pipeline stages"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-px bg-line-1 hairline"
      >
        {GTM_PIPELINE_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          const isGate = stage.id === "approve";
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(stage.id)}
              className={`text-left px-3.5 py-3.5 transition-micro cursor-pointer relative ${
                isSelected
                  ? "bg-raised text-text-1"
                  : "bg-canvas text-text-3 hover:bg-surface hover:text-text-1"
              }`}
            >
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-signal"
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-text-3">{stage.index}</span>
                {isGate && (
                  <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-sm bg-signal-dim text-signal border border-signal-border">
                    Gate
                  </span>
                )}
              </div>
              <div
                className={`mt-1.5 font-mono text-xs font-medium tracking-wider ${
                  isSelected ? "text-signal" : "text-text-1"
                }`}
              >
                {stage.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Panel */}
      <div
        role="tabpanel"
        aria-label={activeStage.label}
        className="mt-px hairline bg-surface/40 p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 hairline-b">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-metadata text-signal">
                STAGE {activeStage.index} / 08
              </span>
              {activeStage.id === "approve" && (
                <span className="text-overline px-2 py-0.5 rounded-sm bg-signal-dim border border-signal-border text-signal">
                  Mandatory Human Control
                </span>
              )}
            </div>
            <h3 className="mt-2 text-heading-l text-text-1">{activeStage.label}</h3>
            <p className="mt-1.5 text-body-m text-text-2">{activeStage.summary}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {GTM_PIPELINE_STAGES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Jump to stage ${s.index}: ${s.label}`}
                onClick={() => setActiveId(s.id)}
                className={`h-2 transition-all rounded-full cursor-pointer ${
                  s.id === activeStage.id ? "w-6 bg-signal" : "w-2 bg-line-2 hover:bg-line-3"
                }`}
              />
            ))}
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StageCell title="Input" body={activeStage.input} />
          <StageCell title="System Action" body={activeStage.action} />
          <StageCell title="Safety & Provenance" body={activeStage.guardrail} highlight />
          <StageCell title="Output" body={activeStage.output} isOutput />
        </dl>
      </div>
    </section>
  );
}

function StageCell({
  title,
  body,
  highlight = false,
  isOutput = false,
}: {
  title: string;
  body: string;
  highlight?: boolean;
  isOutput?: boolean;
}) {
  return (
    <div
      className={`p-4 hairline rounded-sm ${
        highlight ? "bg-signal-dim border-signal-border" : "bg-canvas"
      }`}
    >
      <dt className="flex items-center gap-1.5 text-overline text-text-3">
        {highlight && <ShieldAlert className="w-3.5 h-3.5 text-signal" aria-hidden="true" />}
        {isOutput && <Check className="w-3.5 h-3.5 text-signal" aria-hidden="true" />}
        {!highlight && !isOutput && (
          <ArrowRight className="w-3.5 h-3.5 text-text-3" aria-hidden="true" />
        )}
        <span className={highlight ? "text-signal" : ""}>{title}</span>
      </dt>
      <dd className="mt-2 text-body-s text-text-1">{body}</dd>
    </div>
  );
}
