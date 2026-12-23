import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, Sun, Moon, ArrowUpRight } from "lucide-react";
import { VaeroxLockup } from "@/components/brand/vaerox-mark";
import { NAV } from "@/lib/nav";
import { useCommandPalette } from "./command-palette";
import { useTheme } from "@/lib/theme";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/**
 * Top navigation — focused 6-item primary bar, keyboard search trigger,
 * theme toggle, primary CTA, and an accessible mobile drawer.
 */
export function TopNav() {
  const { open } = useCommandPalette();
  const { theme, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const primary = NAV.filter((n) => n.section === "Primary");

  return (
    <header className="hairline-b bg-canvas/95 backdrop-blur-md">
      <div className="w-shell mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left — Brand lockup */}
        <Link
          to="/"
          className="shrink-0 animate-logo-hover hover:opacity-85 active:opacity-60"
          aria-label="VÆRØX — Home"
        >
          <VaeroxLockup markSize={24} />
        </Link>

        {/* Center — Primary navigation (desktop) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center h-full">
          <ul className="flex items-center h-full gap-1">
            {primary.map((item) => (
              <li key={item.to} className="h-full relative">
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="relative h-full px-3.5 flex items-center text-nav text-text-3 transition-micro hover:text-text-1 group"
                  activeProps={{
                    className:
                      "relative h-full px-3.5 flex items-center text-nav text-text-1 before:content-[''] before:absolute before:bottom-0 before:left-3.5 before:right-3.5 before:h-[2px] before:bg-signal",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right — Search, theme, CTA, mobile drawer */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={open}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 px-2.5 py-1.5 text-nav text-text-3 hover:text-text-1 hairline rounded-sm bg-surface/50 hover:bg-surface transition-micro cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline text-[10px] font-mono text-text-3 hairline px-1.5 py-[1px] rounded-[2px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-nav text-text-3 hover:text-text-1 hairline rounded-sm bg-surface/50 hover:bg-surface transition-micro cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

          <Link
            to="/contact"
            search={{ offer: "gtm-systems-audit" }}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
          >
            <span>Start Audit</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          {/* Mobile Drawer Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 hairline rounded-sm bg-surface/60 text-text-1 hover:bg-surface cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-canvas border-l border-line-1 w-[88vw] max-w-sm flex flex-col justify-between p-6"
            >
              <div>
                <SheetHeader className="text-left pb-5 hairline-b">
                  <SheetTitle className="flex items-center justify-between">
                    <VaeroxLockup markSize={20} />
                  </SheetTitle>
                </SheetHeader>

                <nav aria-label="Mobile navigation" className="mt-6">
                  <div className="text-overline text-text-3 mb-3">Navigation</div>
                  <ul className="divide-y divide-line-1 hairline">
                    {primary.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          activeOptions={{ exact: item.to === "/" }}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between px-4 py-3.5 text-body-m text-text-2 hover:text-text-1 hover:bg-surface transition-micro"
                          activeProps={{
                            className:
                              "flex items-center justify-between px-4 py-3.5 text-body-m text-text-1 bg-surface border-l-2 border-l-signal",
                          }}
                        >
                          <span className="font-medium">{item.label}</span>
                          <span className="text-overline text-text-3">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-6 space-y-3">
                  <Link
                    to="/contact"
                    search={{ offer: "gtm-systems-audit" }}
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
                  >
                    <span>Start with a GTM audit</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      open();
                    }}
                    className="w-full inline-flex items-center justify-between px-4 py-3 rounded-sm hairline bg-surface/50 text-nav text-text-2 hover:text-text-1 cursor-pointer"
                  >
                    <span>Search site & archive</span>
                    <span className="text-metadata text-text-3">⌘K</span>
                  </button>
                </div>
              </div>

              <div className="pt-5 hairline-t flex items-center justify-between text-caption text-text-3">
                <span>vaeroxhq@gmail.com</span>
                <span>GTM Systems Studio</span>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
