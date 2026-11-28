# FindMyLawyer (`findmylawyer.in`)

SEO-first Indian legal information platform built with Next.js App Router, TypeScript (strict), and Tailwind CSS v4.

## Stack

- **Framework:** Next.js 16 (App Router, Server Components by default)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with semantic CSS variables
- **Icons:** `lucide-react`
- **Fonts:** `Inter` and `Source Serif 4` via `next/font/google`
- **Linting:** ESLint (`eslint-config-next`)

## Architecture

```text
src/
  app/
    layout.tsx            # Global shell, fonts, Metadata API, JSON-LD, analytics
    page.tsx              # Minimal Phase 1 homepage
    loading.tsx           # Accessible loading boundary
    error.tsx             # Accessible error boundary
    not-found.tsx         # Styled 404 with noindex metadata
    globals.css           # Tailwind v4 + legal-tech semantic tokens
    robots.ts             # Environment-aware robots policy
    sitemap.ts            # Dynamic sitemap from sitemap-data.ts
    manifest.ts           # Web app manifest
    opengraph-image.tsx   # Generated OG image
    icon.tsx              # Generated favicon
    apple-icon.tsx        # Generated Apple touch icon
  components/
    layout/               # Header, Footer, MobileNavigation, Container
    ui/                   # Button, SectionHeading
    seo/                  # JsonLd
  config/
    site.ts               # Single source of truth for site metadata & env flags
    navigation.ts         # Header and footer navigation items
  lib/
    seo.ts                # buildMetadata() & absoluteUrl()
    schema.ts             # Typed JSON-LD builders
    sitemap-data.ts       # Central sitemap URL registry
    redirects.ts          # 301/302 redirect registry for next.config.ts
    utils.ts              # Shared helpers (cn)
  proxy.ts                # Sets X-Robots-Tag: noindex on private routes
scripts/
  seo-check.mjs           # Automated check for HTML/SEO/sitemap/robots
docs/seo/
  launch-checklist.md     # Production SEO launch checklist
```

## Getting Started

Requires **Node.js ≥ 20.9**.

```bash
cp .env.example .env.local
npm install
npm run dev
```

## Scripts

```bash
npm run dev         # Start development server
npm run build       # Production build
npm run start       # Start production server (required for seo:check)
npm run lint        # Run ESLint
npm run seo:check   # Verify sitemap, robots, canonical, H1, OG, and JSON-LD
```

## Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Public site origin (no trailing slash), defaults to `https://findmylawyer.in`
- `NEXT_PUBLIC_GA4_ID` — Optional Google Analytics 4 measurement ID
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` — Optional Plausible Analytics domain

## SEO Conventions

- Export page metadata via `buildMetadata()` from `@/lib/seo`.
- Register all new indexable routes in `getSitemapEntries()` in `src/lib/sitemap-data.ts`.
- Register changed URLs as permanent redirects in `src/lib/redirects.ts`.
- Non-production environments automatically output `noindex` and disallow crawling in `robots.ts`.
