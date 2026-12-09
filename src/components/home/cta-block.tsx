import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { BRAND } from "@/lib/gtm-data";

/**
 * CtaBlock — Final homepage conversion band.
 */
export function CtaBlock() {
  return (
    <section className="py-12 md:py-16">
      <div className="hairline bg-surface/50 p-8 md:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-[680px]">
          <span className="text-overline text-signal">§09 · Next Step</span>
          <h2 className="mt-3 text-heading-xl text-text-1 text-balance">
            Build a better system for finding your next customers.
          </h2>
          <p className="mt-4 text-body-m text-text-2">
            Show us how your prospecting process works today. We&apos;ll help identify where better
            data, automation and engineering can make a difference.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
          >
            <span>Start a conversation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href={`mailto:${BRAND.email}?subject=${encodeURIComponent("GTM Systems Enquiry — VÆRØX")}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm hairline bg-canvas hover:bg-raised text-button text-text-1 transition-micro"
          >
            <Mail className="w-4 h-4 text-signal" aria-hidden="true" />
            <span>{BRAND.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
