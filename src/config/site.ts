export const SITE = {
  name: "FindMyLawyer",
  tagline: "Indian Legal Information Platform",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://findmylawyer.in",
  description:
    "Structured, plain-language Indian legal information covering legal guides, Indian laws, court resources, and legal aid.",
  locale: "en_IN",
  language: "en-IN",
  twitter: "",
  email: "",
  themeColor: "#142D4E",
  backgroundColor: "#FAFAF7",
  verification: {
    google: "G0eP3kT0epXDoig4oSjp1JIZOoVV282N1S4NV6APHjU",
    bing: "",
  },
  analytics: {
    ga4: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "",
  },
} as const;

/** True only for real production deploys (not preview/staging/local). */
export function isProductionIndexable(): boolean {
  if (process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === "production";
  }
  return process.env.NODE_ENV === "production";
}
