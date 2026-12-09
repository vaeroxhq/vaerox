import { useEffect, useState, createContext, useContext, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { NAV } from "@/lib/nav";
import { SERVICES } from "@/lib/services-data";
import { BRAND } from "@/lib/gtm-data";
import { useTheme } from "@/lib/theme";
import { allEntities, KIND_LABEL, type Entity, type EntityKind } from "@/lib/graph";

type Ctx = { open: () => void };
const PaletteCtx = createContext<Ctx | null>(null);

export function useCommandPalette() {
  const ctx = useContext(PaletteCtx);
  if (!ctx) throw new Error("useCommandPalette must be used inside <CommandPaletteProvider>");
  return ctx;
}

const ARCHIVE_GROUP_ORDER: EntityKind[] = [
  "project",
  "adr",
  "research",
  "journal",
  "benchmark",
  "api",
  "handbook",
];

export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { toggle: toggleTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (to: string) => {
    setIsOpen(false);
    navigate({ to } as never);
  };

  const grouped = new Map<EntityKind, Entity[]>();
  for (const e of allEntities()) {
    if (!grouped.has(e.kind)) grouped.set(e.kind, []);
    grouped.get(e.kind)!.push(e);
  }

  return (
    <PaletteCtx.Provider value={{ open: () => setIsOpen(true) }}>
      {children}

      <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
        <CommandInput placeholder="Search VÆRØX — GTM services, process, Autonomous GTM Engine, archive…" />
        <CommandList className="max-h-[520px]">
          <CommandEmpty>
            <span className="text-overline text-text-3">No matching destinations</span>
          </CommandEmpty>

          <CommandGroup heading="Primary Navigation">
            {NAV.filter((n) => n.section === "Primary").map((n) => (
              <PaletteItem
                key={n.to}
                label={n.label}
                hint={n.hint}
                tag="PAGE"
                onSelect={() => go(n.to)}
              />
            ))}
          </CommandGroup>

          <CommandGroup heading="GTM Systems Services">
            {SERVICES.map((s) => (
              <PaletteItem
                key={s.slug}
                label={s.name}
                hint={s.tagline}
                tag={s.code}
                onSelect={() => go(`/services/${s.slug}`)}
              />
            ))}
          </CommandGroup>

          <CommandGroup heading="Featured GTM Work">
            <PaletteItem
              label="Autonomous GTM Engine"
              hint="Public Python + LangGraph + Streamlit GTM prototype"
              tag="LAB"
              onSelect={() => go("/work")}
            />
          </CommandGroup>

          <CommandGroup heading="Technical Archive">
            {NAV.filter((n) => n.section === "Archive").map((n) => (
              <PaletteItem
                key={n.to}
                label={n.label}
                hint={n.hint}
                tag="ARCHIVE"
                onSelect={() => go(n.to)}
              />
            ))}
          </CommandGroup>

          {ARCHIVE_GROUP_ORDER.filter((k) => grouped.has(k)).map((k) => (
            <CommandGroup key={k} heading={KIND_LABEL[k]}>
              {grouped.get(k)!.map((e) => (
                <PaletteItem
                  key={`${e.kind}:${e.id}`}
                  label={e.title}
                  hint={e.summary}
                  tag={e.kicker}
                  onSelect={() => go(e.href)}
                />
              ))}
            </CommandGroup>
          ))}

          <CommandGroup heading="Actions">
            <PaletteItem
              label="Start with a GTM audit"
              hint="Open contact brief pre-selected for GTM Systems Audit"
              tag="CTA"
              onSelect={() => go("/contact?offer=gtm-systems-audit")}
            />
            <PaletteItem
              label="Toggle color theme"
              hint="Switch between dark and light mode"
              tag="THEME"
              onSelect={() => {
                toggleTheme();
                setIsOpen(false);
              }}
            />
            <PaletteItem
              label={`Email ${BRAND.email}`}
              hint="Compose direct email to VÆRØX"
              tag="EMAIL"
              onSelect={() => {
                setIsOpen(false);
                window.location.href = `mailto:${BRAND.email}`;
              }}
            />
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </PaletteCtx.Provider>
  );
}

function PaletteItem({
  label,
  hint,
  tag,
  onSelect,
}: {
  label: string;
  hint: string;
  tag: string;
  onSelect: () => void;
}) {
  return (
    <CommandItem
      value={`${label} ${hint} ${tag}`}
      onSelect={onSelect}
      className="flex items-baseline justify-between gap-6"
    >
      <div className="min-w-0 flex items-baseline gap-3">
        <span className="text-metadata text-text-3 opacity-80 w-[72px] shrink-0">{tag}</span>
        <span className="font-display text-body-m font-medium text-text-1 truncate">{label}</span>
      </div>
      <span className="text-overline text-text-3 truncate max-w-[40%] hidden sm:inline">
        {hint}
      </span>
    </CommandItem>
  );
}
