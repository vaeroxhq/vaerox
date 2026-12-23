import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/hero";
import { FaqSection } from "@/components/home/faq-section";
import { CtaBlock } from "@/components/home/cta-block";
import { BRAND } from "@/lib/gtm-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "VÆRØX — GTM Systems Engineering Studio | Account Intelligence, Outbound & RevOps",
      },
      {
        name: "description",
        content:
          "VÆRØX is a founder-led GTM Systems Engineering studio. We build account intelligence, signal-led prospecting, human-reviewed outbound, and CRM workflows for Seed–Series A AI, DevTools, and B2B SaaS teams.",
      },
      {
        property: "og:title",
        content: "VÆRØX — GTM Systems Engineering Studio",
      },
      {
        property: "og:description",
        content:
          "Turn scattered prospecting into a GTM system your team owns. Account intelligence, personalized outbound, and CRM automation for early-stage B2B teams.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BRAND.domain },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "VÆRØX — GTM Systems Engineering Studio" },
      {
        name: "twitter:description",
        content:
          "Your revenue motion deserves better infrastructure. Account intelligence, outbound systems, and RevOps automation.",
      },
      {
        name: "keywords",
        content:
          "GTM engineering studio, GTM engineering services, GTM automation for startups, B2B outbound systems, account intelligence and enrichment, AI-powered prospect research, CRM automation for startups, RevOps automation, fractional GTM engineer",
      },
    ],
    links: [{ rel: "canonical", href: BRAND.domain }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="vx-home w-shell mx-auto px-4 sm:px-6 lg:px-8">
      <Hero />
      <FaqSection />
      <CtaBlock />
    </div>
  );
}
