import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { HOME_FAQS } from "@/lib/gtm-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function FaqSection() {
  const ref = useScrollReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
        <div>
          <span className="text-overline text-signal">§08 · FAQ</span>
          <h2 className="mt-3 text-heading-xl text-text-1">Practical answers before we talk.</h2>
          <p className="mt-3 text-body-m text-text-2">
            Straightforward details on how VÆRØX works with your stack, why we keep humans in the
            outbound loop, and how ownership works after delivery.
          </p>
        </div>

        <dl className="hairline bg-canvas divide-y divide-line-1">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="bg-canvas">
                <dt>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-surface/50 transition-micro cursor-pointer"
                  >
                    <span className="text-heading-s text-text-1">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-text-3 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-signal" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </dt>
                {isOpen && (
                  <dd className="px-5 pb-5 text-body-s text-text-2 leading-relaxed">{faq.a}</dd>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
