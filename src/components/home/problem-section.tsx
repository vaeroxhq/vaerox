import { AlertCircle, ArrowRight } from "lucide-react";
import { HOME_PROBLEMS } from "@/lib/gtm-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function ProblemSection() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="max-w-[780px] mb-10">
        <span className="text-overline text-signal">§02 · The Problem</span>
        <h2 className="mt-3 text-heading-xl text-text-1 text-balance">
          Your team shouldn&apos;t spend its best hours stitching together prospecting tools.
        </h2>
        <p className="mt-4 text-body-m text-text-2">
          Early-stage revenue teams rarely lack tools—they lack connected infrastructure. Manual
          research, stale CRM records, and generic outreach quietly stall pipeline before a founder
          even sees the real bottleneck.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-1 hairline">
        {HOME_PROBLEMS.map((item) => (
          <article
            key={item.code}
            className="bg-canvas p-6 flex flex-col justify-between gap-6 hover:bg-surface/40 transition-ui"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-metadata text-text-3">PROBLEM · {item.code}</span>
                <AlertCircle className="w-4 h-4 text-text-3" aria-hidden="true" />
              </div>

              <h3 className="mt-3 text-heading-m text-text-1">{item.title}</h3>
              <p className="mt-2 text-body-s text-text-2">{item.pain}</p>

              <ul className="mt-4 space-y-1.5">
                {item.symptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2 text-caption text-text-3">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-line-3 shrink-0" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 hairline-t">
              <div className="text-overline text-signal mb-1.5 flex items-center gap-1.5">
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                Engineered shift
              </div>
              <p className="text-body-s text-text-1">{item.systemShift}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
