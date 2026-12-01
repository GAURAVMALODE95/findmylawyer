import { SITE } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

type Thing = Record<string, unknown>;

export function organizationSchema(overrides: Thing = {}): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    ...(SITE.email ? { email: SITE.email } : {}),
    ...overrides,
  };
}

export function websiteSchema(overrides: Thing = {}): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: SITE.language,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    // SearchAction placeholder — enable when site search exists:
    // potentialAction: {
    //   "@type": "SearchAction",
    //   target: {
    //     "@type": "EntryPoint",
    //     urlTemplate: `${SITE.url}/search?q={search_term_string}`,
    //   },
    //   "query-input": "required name=search_term_string",
    // },
    ...overrides,
  };
}

export function localBusinessSchema(overrides: Thing = {}): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    url: SITE.url,
    ...(SITE.email ? { email: SITE.email } : {}),
    ...overrides,
  };
}

export function legalServiceSchema(overrides: Thing = {}): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE.name,
    url: SITE.url,
    ...(SITE.email ? { email: SITE.email } : {}),
    ...overrides,
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbListSchema(items: BreadcrumbItem[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export type FaqItem = {
  question: string;
  answer: string;
};

export function faqPageSchema(faqs: FaqItem[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export type ArticleSchemaInput = {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  image?: string;
};

export function articleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  authorName,
  image,
}: ArticleSchemaInput): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: authorName
      ? { "@type": "Person", name: authorName }
      : { "@type": "Organization", name: SITE.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    ...(image ? { image: absoluteUrl(image) } : {}),
  };
}

export type PersonSchemaInput = {
  name: string;
  path?: string;
  jobTitle?: string;
  description?: string;
  image?: string;
};

export function personSchema({
  name,
  path,
  jobTitle,
  description,
  image,
}: PersonSchemaInput): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    ...(path ? { url: absoluteUrl(path) } : {}),
    ...(jobTitle ? { jobTitle } : {}),
    ...(description ? { description } : {}),
    ...(image ? { image: absoluteUrl(image) } : {}),
  };
}

export type VideoObjectSchemaInput = {
  name: string;
  description: string;
  path: string;
  embedUrl: string;
  contentUrl: string;
  thumbnailUrl: string;
  uploadDate: string;
  publisherName: string;
  publisherUrl?: string;
};

export function videoObjectSchema({
  name,
  description,
  path,
  embedUrl,
  contentUrl,
  thumbnailUrl,
  uploadDate,
  publisherName,
  publisherUrl,
}: VideoObjectSchemaInput): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    url: absoluteUrl(path),
    embedUrl,
    contentUrl,
    thumbnailUrl,
    uploadDate,
    publication: {
      "@type": "BroadcastEvent",
      isLiveBroadcast: true,
      name,
      startDate: uploadDate,
    },
    publisher: {
      "@type": "Organization",
      name: publisherName,
      ...(publisherUrl ? { url: publisherUrl } : {}),
    },
  };
}

export type ServiceSchemaInput = {
  name: string;
  description: string;
  path?: string;
  providerName?: string;
};

export function serviceSchema({
  name,
  description,
  path,
  providerName = SITE.name,
}: ServiceSchemaInput): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    ...(path ? { url: absoluteUrl(path) } : {}),
    provider: {
      "@type": "Organization",
      name: providerName,
      url: SITE.url,
    },
  };
}
