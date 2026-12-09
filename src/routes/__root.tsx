import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/lib/theme";
import { CommandPaletteProvider } from "@/components/shell/command-palette";
import { TopNav } from "@/components/shell/top-nav";
import { SiteFooter } from "@/components/shell/site-footer";
import { BRAND } from "@/lib/gtm-data";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <span className="text-overline text-signal">404 · Route Not Found</span>
        <h1 className="mt-3 text-heading-xl text-text-1">Page not found</h1>
        <p className="mt-3 text-body-s text-text-2">
          The page you are looking for does not exist or has moved within the new VÆRØX GTM
          structure.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-sm bg-signal px-4 py-2 text-button text-signal-ink transition-micro hover:bg-signal-hover"
          >
            Go home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center rounded-sm hairline px-4 py-2 text-button text-text-1 transition-micro hover:bg-surface"
          >
            Explore services
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-heading-l text-foreground">This page didn&apos;t load</h1>
        <p className="mt-2 text-body-s text-text-2">
          Something unexpected occurred while rendering this view. Try refreshing or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-sm bg-signal px-4 py-2 text-button text-signal-ink transition-micro hover:bg-signal-hover cursor-pointer"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-sm hairline bg-background px-4 py-2 text-button text-foreground transition-micro hover:bg-surface"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: BRAND.name,
  url: BRAND.domain,
  email: BRAND.email,
  description:
    "VÆRØX is a founder-led GTM Systems Engineering studio building account intelligence, signal-led prospecting, human-reviewed outbound, and CRM/RevOps workflows for Seed–Series A AI, DevTools, and B2B SaaS teams.",
  sameAs: [BRAND.linkedin, BRAND.githubOrg],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "color-scheme", content: "dark light" },
      { title: "VÆRØX — GTM Systems Engineering Studio" },
      {
        name: "description",
        content:
          "VÆRØX is a founder-led GTM Systems Engineering studio. We build account intelligence, signal-led prospecting, human-reviewed outbound, and CRM workflows for Seed–Series A AI, DevTools, and B2B SaaS teams.",
      },
      { property: "og:site_name", content: "VÆRØX" },
      { property: "og:title", content: "VÆRØX — GTM Systems Engineering Studio" },
      {
        property: "og:description",
        content:
          "Your revenue motion deserves better infrastructure. Account intelligence, personalized outbound, and CRM automation built to own.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BRAND.domain },
      { property: "og:image", content: `${BRAND.domain}/vaerox-mark.png` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "VÆRØX — GTM Systems Engineering Studio" },
      {
        name: "twitter:description",
        content:
          "We build the systems behind prospecting, account intelligence, personalized outbound, and revenue operations.",
      },
      { name: "twitter:image", content: `${BRAND.domain}/vaerox-mark.png` },
      { name: "theme-color", content: "#0d0f12" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(ORG_SCHEMA),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const routerState = useRouterState();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <CommandPaletteProvider>
          <div className="min-h-dvh bg-canvas text-text-1 flex flex-col">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2 focus:bg-signal focus:text-signal-ink focus:text-button focus:rounded-sm"
            >
              Skip to content
            </a>
            <div className="sticky top-0 z-40">
              <TopNav />
            </div>
            <main
              id="main-content"
              key={routerState.location.pathname}
              className="flex-1 animate-page-in"
            >
              <Outlet />
            </main>
            <SiteFooter />
          </div>
        </CommandPaletteProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
