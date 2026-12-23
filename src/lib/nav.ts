/**
 * Single source of truth for navigation across TopNav, Mobile Drawer,
 * Footer, and Command Palette (⌘K).
 */
export type NavItem = {
  label: string;
  to: string;
  hint: string;
  section: "Primary" | "Archive";
};

export const NAV: NavItem[] = [
  // Primary — focused 6-destination customer journey.
  { label: "Home", to: "/", hint: "GTM Systems Engineering overview", section: "Primary" },
  { label: "Services", to: "/services", hint: "Five core GTM system offers", section: "Primary" },
  { label: "Process", to: "/process", hint: "How engagements run end-to-end", section: "Primary" },
  {
    label: "Work",
    to: "/work",
    hint: "Autonomous GTM Engine & engineering builds",
    section: "Primary",
  },
  { label: "About", to: "/about", hint: "Founder-led GTM engineering studio", section: "Primary" },
  {
    label: "Contact",
    to: "/contact",
    hint: "Start a conversation or request an audit",
    section: "Primary",
  },

  // Archive — legacy technical engineering & research documentation.
  {
    label: "Engineering Projects",
    to: "/projects",
    hint: "Systems dossiers and builds",
    section: "Archive",
  },
  {
    label: "Architecture ADRs",
    to: "/architecture",
    hint: "Design records and diagrams",
    section: "Archive",
  },
  {
    label: "Research Notes",
    to: "/research",
    hint: "Applied ML and dataset investigations",
    section: "Archive",
  },
  { label: "Journal", to: "/journal", hint: "Chronological engineering logs", section: "Archive" },
  {
    label: "Engineering Standards",
    to: "/engineering",
    hint: "Internal development handbook",
    section: "Archive",
  },
  {
    label: "Technology Matrix",
    to: "/technologies",
    hint: "Stack cross-index",
    section: "Archive",
  },
  {
    label: "Validation",
    to: "/benchmarks",
    hint: "Evaluation methodology records",
    section: "Archive",
  },
  { label: "API Reference", to: "/api", hint: "Internal interface specs", section: "Archive" },
  { label: "Knowledge Graph", to: "/graph", hint: "Entity relationship map", section: "Archive" },
  { label: "Search", to: "/search", hint: "Universal archive search", section: "Archive" },
];
