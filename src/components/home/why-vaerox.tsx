import { ShieldCheck } from "lucide-react";
import { WHY_VAEROX_GTM, SAFETY_CONTROLS } from "@/lib/gtm-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

/**
 * Why VÆRØX + GTM Automation Safety & Deliverability controls.
 */
export function WhyVaerox() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="max-w-[740px] mb-10">
        <span className="text-overline text-signal">§05 · Why VÆRØX</span>
        <h2 className="mt-3 text-heading-xl text-text-1">
          Built like software infrastructure, not an outbound agency campaign.
        </h2>
        <p className="mt-3 text-body-m text-text-2">
          We treat prospecting, enrichment, outbound, and CRM sync as engineering systems with clear
          data contracts, human oversight, and full team ownership.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line-1 hairline">
        {WHY_VAEROX_GTM.map((item) => (
          <article key={item.code} className="bg-canvas p-6 flex flex-col justify-between">
            <div>
              <span className="font-mono text-metadata text-signal">{item.code}</span>
              <h3 className="mt-3 text-heading-s text-text-1">{item.title}</h3>
              <p className="mt-2 text-body-s text-text-2">{item.body}</p>
            </div>
          </article>
        ))}

        {/* Responsible Outbound & Deliverability Block spanning remaining grid cells on lg */}
        <article className="bg-surface/60 p-6 md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-overline text-signal">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>GTM Automation Safety & Deliverability</span>
            </div>
            <h3 className="mt-3 text-heading-s text-text-1">
              Responsible execution protects domain reputation and buyer trust.
            </h3>
            <p className="mt-2 text-body-s text-text-2">
              Every system is designed to follow provider terms and applicable privacy and
              commercial messaging laws—never bulk spam or brittle API bypasses.
            </p>
          </div>

          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 hairline-t">
            {SAFETY_CONTROLS.map((ctrl) => (
              <li key={ctrl} className="flex items-center gap-2 text-caption text-text-1">
                <span className="h-1.5 w-1.5 rounded-full bg-signal shrink-0" aria-hidden="true" />
                <span>{ctrl}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
