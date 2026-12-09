import { createFileRoute } from "@tanstack/react-router";
import { BlueprintOverlay } from "@/components/home/blueprint-overlay";
import { Hero } from "@/components/home/hero";
import { ProblemSection } from "@/components/home/problem-section";
import { ServicesPreview } from "@/components/home/services-preview";
import { GtmPipelineDiagram } from "@/components/home/gtm-pipeline-diagram";
import { WhyVaerox } from "@/components/home/why-vaerox";
import { FeaturedWork } from "@/components/home/featured-work";
import { ProcessPreview } from "@/components/home/process-preview";
import { FaqSection } from "@/components/home/faq-section";
import { CtaBlock } from "@/components/home/cta-block";
import { SectionRule } from "@/components/home/primitives";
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
    <div className="bg-canvas text-text-1 relative overflow-hidden">
      <BlueprintOverlay />
      <div className="relative w-shell mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Hero />

        <SectionRule label="§02 · The Problem" />
        <ProblemSection />

        <SectionRule label="§03 · What We Build" />
        <ServicesPreview />

        <SectionRule label="§04 · System Workflow" />
        <GtmPipelineDiagram />

        <SectionRule label="§05 · Why VÆRØX" />
        <WhyVaerox />

        <SectionRule label="§06 · Featured Work" />
        <FeaturedWork />

        <SectionRule label="§07 · Process" />
        <ProcessPreview />

        <SectionRule label="§08 · FAQ" />
        <FaqSection />

        <SectionRule label="§09 · Contact" />
        <CtaBlock />
      </div>
    </div>
  );
}
