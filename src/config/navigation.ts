export type NavItem = {
  label: string;
  href: string;
};

/**
 * Primary navigation links pointing to live routes and portal sections.
 */
export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Lok Sabha Live", href: "/lok-sabha-live" },
  { label: "Search Laws", href: "/#search" },
  { label: "Judgments", href: "/#judgments" },
  { label: "Indian Acts", href: "/#bare-acts" },
  { label: "Find Lawyers", href: "/#advocates" },
  { label: "Legal Guides", href: "/guides" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Legal Guides", href: "/guides" },
  { label: "Bare Acts Library", href: "/#bare-acts" },
  { label: "High Courts Directory", href: "/#jurisdictions" },
  { label: "Recent Judgments", href: "/#judgments" },
  { label: "Free Legal Aid (NALSA)", href: "/#legal-aid" },
  { label: "Advocate Directory", href: "/#advocates" },
  { label: "Site Map", href: "/sitemap.xml" },
];

export const LANGUAGES = [
  { code: "en", label: "English", active: true },
  { code: "hi", label: "हिंदी", active: false },
  { code: "mr", label: "मराठी", active: false },
] as const;
