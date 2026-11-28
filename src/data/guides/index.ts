import { GUIDES_BATCH_1 } from "@/data/guides/batch-1";
import { GUIDES_BATCH_2 } from "@/data/guides/batch-2";
import type { GuideCategory, LegalGuide } from "@/data/guides/types";

export type {
  GuideCategory,
  GuideFaq,
  GuideSection,
  GuideStep,
  GuideTimelineItem,
  LandmarkCase,
  LegalGuide,
  StatuteMapping,
} from "@/data/guides/types";

export const LEGAL_GUIDES: LegalGuide[] = [
  ...GUIDES_BATCH_1,
  ...GUIDES_BATCH_2,
];

export const GUIDE_CATEGORIES: GuideCategory[] = [
  "Criminal Law",
  "Banking & Finance",
  "Property Law",
  "Family Law",
  "Consumer Law",
  "Labour & Employment",
  "Civil & Recovery",
];

export function getGuideBySlug(slug: string): LegalGuide | undefined {
  return LEGAL_GUIDES.find((guide) => guide.slug === slug);
}

export function getRelatedGuides(slugs: string[]): LegalGuide[] {
  return slugs
    .map((slug) => getGuideBySlug(slug))
    .filter((guide): guide is LegalGuide => Boolean(guide));
}
