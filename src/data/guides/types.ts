export type GuideCategory =
  | "Criminal Law"
  | "Banking & Finance"
  | "Property Law"
  | "Family Law"
  | "Consumer Law"
  | "Labour & Employment"
  | "Civil & Recovery"
  | "Constitutional Law"
  | "Everyday Law";

export type StatuteMapping = {
  subject: string;
  currentProvision: string;
  formerProvision?: string;
  note: string;
};

export type GuideTimelineItem = {
  stage: string;
  limit: string;
  detail: string;
};

export type GuideStep = {
  title: string;
  description: string;
};

export type LandmarkCase = {
  name: string;
  citation: string;
  principle: string;
};

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type LegalGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  category: GuideCategory;
  primaryStatutes: string[];
  lastUpdated: string;
  readingMinutes: number;
  directAnswer: string;
  statuteMappings: StatuteMapping[];
  keyTimelines: GuideTimelineItem[];
  steps: GuideStep[];
  documents: string[];
  landmarkCases: LandmarkCase[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  relatedSlugs: string[];
};
