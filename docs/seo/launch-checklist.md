# SEO launch checklist

- [ ] Point domain DNS to the host; confirm apex (`findmylawyer.in`) resolves over HTTPS
- [ ] Confirm www → non-www 301 (configured in `next.config.ts`); HTTP → HTTPS handled by the host
- [ ] Set Google Search Console verification (`SITE.verification.google`) and verify the property
- [ ] Set Bing Webmaster verification (`SITE.verification.bing`) and verify the property
- [ ] Submit `https://findmylawyer.in/sitemap.xml` in Search Console and Bing
- [ ] Set `NEXT_PUBLIC_GA4_ID` / Plausible domain; confirm tags fire only when IDs are set
- [ ] Run [Rich Results Test](https://search.google.com/test/rich-results) on key templates
- [ ] Run PageSpeed Insights (mobile) on the homepage and key landing URLs
- [ ] If serving a physical location: claim/optimize Google Business Profile
- [ ] Spot-check canonical tags and HTTPS on production (no staging indexation)
