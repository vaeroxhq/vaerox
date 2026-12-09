import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ENGAGEMENT_STEPS } from "@/lib/gtm-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function ProcessPreview() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-[700px]">
          <span className="text-overline text-signal">§07 · Engagement Process</span>
          <h2 className="mt-3 text-heading-xl text-text-1">
            Structured from diagnosis through team handover.
          </h2>
          <p className="mt-3 text-body-m text-text-2">
            No black boxes or surprise retainers. Every engagement follows four clear phases so you
            know what is being built and how your team will operate it.
          </p>
        </div>

        <Link
          to="/process"
          className="inline-flex items-center gap-2 text-button text-text-1 hover:text-signal transition-micro shrink-0"
        >
          <span>See the 9-step delivery process</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-1 hairline">
        {ENGAGEMENT_STEPS.map((item) => (
          <div key={item.step} className="bg-canvas p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-heading-m text-signal">{item.step}</span>
                <span className="h-2 w-2 rotate-45 border border-line-3" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-heading-s text-text-1">{item.title}</h3>
              <p className="mt-2 text-body-s text-text-2">{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
