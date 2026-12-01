import type { MetadataRoute } from "next";
import { LEGAL_GUIDES } from "@/data/guides";
import { LOK_SABHA_LIVE } from "@/data/live";
import { absoluteUrl } from "@/lib/seo";

export type SitemapEntry = MetadataRoute.Sitemap[number];

/**
 * Single source for sitemap URLs.
 * Future content sources (pages, posts, profiles, etc.) plug in here.
 */
export function getSitemapEntries(): SitemapEntry[] {
  const guideEntries: SitemapEntry[] = LEGAL_GUIDES.map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}`),
    lastModified: new Date(guide.lastUpdated),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/guides"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: absoluteUrl(LOK_SABHA_LIVE.path),
      lastModified: new Date(LOK_SABHA_LIVE.sittingDate),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...guideEntries,
  ];
}
