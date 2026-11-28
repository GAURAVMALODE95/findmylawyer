import type { MetadataRoute } from "next";
import { SITE, isProductionIndexable } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const host = new URL(SITE.url).host;

  if (!isProductionIndexable()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap: `${SITE.url}/sitemap.xml`,
      host,
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/", "/dashboard/", "/login/"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
    host,
  };
}
