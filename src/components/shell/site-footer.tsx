import { Link } from "@tanstack/react-router";
import { VaeroxMark } from "@/components/brand/vaerox-mark";
import { SERVICES } from "@/lib/services-data";
import { BRAND } from "@/lib/gtm-data";

/**
 * Site footer — structured around GTM Services, Studio navigation,
 * Technical Archive (retaining valuable legacy docs cleanly), and Connect.
 */
export function SiteFooter() {
  const studioLinks = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Process", to: "/process" },
    { label: "Work", to: "/work" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  const archiveLinks = [
    { label: "Engineering Projects", to: "/projects" },
    { label: "Architecture ADRs", to: "/architecture" },
    { label: "Research Notes", to: "/research" },
    { label: "Engineering Journal", to: "/journal" },
    { label: "Engineering Standards", to: "/engineering" },
    { label: "Technology Matrix", to: "/technologies" },
  ];

  type ConnectItem =
    { label: string; href: string; to?: never } | { label: string; to: "/search"; href?: never };

  const connectLinks: ConnectItem[] = [
    { label: BRAND.email, href: `mailto:${BRAND.email}` },
    { label: "LinkedIn", href: BRAND.linkedin },
    { label: "GitHub Organization", href: BRAND.githubOrg },
    { label: "Autonomous GTM Engine", href: BRAND.prototypeRepo },
    { label: "Universal Search", to: "/search" },
  ];

  return (
    <footer aria-label="Site navigation and studio metadata" className="mt-24 hairline-t bg-canvas">
      <div className="w-shell mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-1 hairline">
          {/* Column 1: GTM Services */}
          <div className="bg-canvas p-6">
            <h3 className="text-overline text-text-3 mb-4">GTM Services</h3>
            <ul className="space-y-3">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: svc.slug }}
                    className="text-body-s text-text-2 hover:text-text-1 transition-micro block"
                  >
                    <span className="font-mono text-metadata text-text-3 mr-2">{svc.code}</span>
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Studio */}
          <div className="bg-canvas p-6">
            <h3 className="text-overline text-text-3 mb-4">Studio</h3>
            <ul className="space-y-3">
              {studioLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-body-s text-text-2 hover:text-text-1 transition-micro"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Technical Archive */}
          <div className="bg-canvas p-6">
            <h3 className="text-overline text-text-3 mb-4">Technical Archive</h3>
            <ul className="space-y-3">
              {archiveLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-body-s text-text-2 hover:text-text-1 transition-micro"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="bg-canvas p-6">
            <h3 className="text-overline text-text-3 mb-4">Connect</h3>
            <ul className="space-y-3">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  {"to" in item && item.to ? (
                    <Link
                      to={item.to}
                      className="text-body-s text-text-2 hover:text-text-1 transition-micro"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="text-body-s text-text-2 hover:text-text-1 transition-micro break-all"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Studio Metadata Strip */}
        <div className="mt-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-1 hairline">
          <FootCell label="Studio" value="VÆRØX · Founder-Led" />
          <FootCell label="Positioning" value="GTM Systems Engineering" />
          <FootCell label="Primary ICP" value="Seed–Series A B2B" />
          <FootCell label="Contact" value={BRAND.email} />
        </div>

        {/* Bottom Legal & Brand Row */}
        <div className="pt-6 mt-6 hairline-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-caption text-text-3">
            © {new Date().getFullYear()} VÆRØX · Independent GTM Systems Engineering Studio ·{" "}
            <span className="font-mono">vaerox.dev</span>
          </p>
          <div className="flex items-center gap-3">
            <span className="text-metadata text-text-3">
              Built with human review & source provenance
            </span>
            <VaeroxMark size={16} className="opacity-70" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FootCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-canvas px-4 py-3 flex items-baseline justify-between gap-4">
      <span className="text-overline text-text-3">{label}</span>
      <span className="text-label text-text-2 tabular truncate">{value}</span>
    </div>
  );
}
