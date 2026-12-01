import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckSquare,
  Clock,
  Gavel,
  HelpCircle,
  ListChecks,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LokSabhaLiveNotice } from "@/components/live/LokSabhaLivePlayer";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/config/site";
import {
  LEGAL_GUIDES,
  getGuideBySlug,
  getRelatedGuides,
} from "@/data/guides";
import {
  articleSchema,
  breadcrumbListSchema,
  faqPageSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return LEGAL_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return buildMetadata({
      title: "Guide Not Found",
      description: "The requested legal guide could not be found.",
      path: `/guides/${slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
  });
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = getRelatedGuides(guide.relatedSlugs);
  const guidePath = `/guides/${guide.slug}`;

  return (
    <main className="w-full py-6 sm:py-8">
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "Legal Guides", path: "/guides" },
          { name: guide.shortTitle, path: guidePath },
        ])}
      />
      <JsonLd
        data={articleSchema({
          title: guide.title,
          description: guide.metaDescription,
          path: guidePath,
          datePublished: guide.lastUpdated,
          dateModified: guide.lastUpdated,
        })}
      />
      <JsonLd data={faqPageSchema(guide.faqs)} />

      <Container>
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs text-outline"
        >
          <Link href="/" className="text-navy hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/guides" className="text-navy hover:underline">
            Legal Guides
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-muted">{guide.shortTitle}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* MAIN ARTICLE COLUMN (70%) */}
          <article className="flex flex-col gap-6 lg:col-span-8">
            {guide.slug ===
            "delimitation-bill-india-2026-constitution-amendment" ? (
              <LokSabhaLiveNotice />
            ) : null}
            {/* Title & Direct Answer Header */}
            <header className="border border-border bg-surface p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-outline">
                <span className="rounded border border-border bg-navy-soft px-2 py-0.5 font-semibold text-navy">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Updated: {guide.lastUpdated}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {guide.readingMinutes} min read
                </span>
              </div>

              <h1 className="mt-3 font-serif text-2xl font-bold leading-tight text-navy sm:text-4xl">
                {guide.title}
              </h1>

              {/* Direct Answer Box (Featured Snippet / Quick Summary) */}
              <div className="mt-5 border-l-4 border-gold bg-navy-soft/70 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                  Quick Legal Summary
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {guide.directAnswer}
                </p>
              </div>
            </header>

            {/* Statutory Provisions & Old-vs-New Table */}
            <section
              id="statutes"
              aria-labelledby="statutes-heading"
              className="scroll-mt-20 border border-border bg-surface"
            >
              <div className="border-b border-border bg-navy-soft/80 px-4 py-2.5">
                <h2
                  id="statutes-heading"
                  className="flex items-center gap-2 font-serif text-lg font-semibold text-navy"
                >
                  <Scale
                    className="h-4 w-4 text-gold-dark"
                    aria-hidden="true"
                  />
                  Applicable Indian Statutes &amp; Section Mapping
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-border bg-bg font-mono text-[11px] uppercase tracking-wide text-muted">
                      <th className="px-4 py-2.5">Subject</th>
                      <th className="px-4 py-2.5">Current Provision</th>
                      <th className="px-4 py-2.5">Key Scope</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {guide.statuteMappings.map((row) => (
                      <tr key={row.subject} className="align-top">
                        <td className="px-4 py-3 font-semibold text-ink">
                          {row.subject}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-navy">
                          <span className="block font-semibold">
                            {row.currentProvision}
                          </span>
                          {row.formerProvision ? (
                            <span className="mt-0.5 block text-[11px] text-outline">
                              Formerly: {row.formerProvision}
                            </span>
                          ) : null}
                        </td>
                        <td className="px-4 py-3 text-muted">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Key Statutory Timelines */}
            <section
              id="timelines"
              aria-labelledby="timelines-heading"
              className="scroll-mt-20 border border-border bg-surface p-5"
            >
              <h2
                id="timelines-heading"
                className="flex items-center gap-2 border-b border-border/70 pb-2.5 font-serif text-lg font-semibold text-navy"
              >
                <Clock className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                Key Statutory Timelines &amp; Limitation Periods
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {guide.keyTimelines.map((item) => (
                  <div
                    key={item.stage}
                    className="border border-border bg-bg p-3.5"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-gold-dark">
                      {item.limit}
                    </p>
                    <h3 className="mt-1 font-serif text-base font-semibold text-navy">
                      {item.stage}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Step-by-Step Procedure */}
            <section
              id="procedure"
              aria-labelledby="procedure-heading"
              className="scroll-mt-20 border border-border bg-surface p-5"
            >
              <h2
                id="procedure-heading"
                className="flex items-center gap-2 border-b border-border/70 pb-2.5 font-serif text-lg font-semibold text-navy"
              >
                <ListChecks
                  className="h-4 w-4 text-gold-dark"
                  aria-hidden="true"
                />
                Step-by-Step Legal Procedure
              </h2>

              <ol className="mt-4 space-y-4">
                {guide.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex gap-3.5 border-b border-border/50 pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-navy font-mono text-xs font-bold text-gold">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-base font-semibold text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Deep-Dive Editorial Sections */}
            {guide.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-20 border border-border bg-surface p-5"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="font-serif text-lg font-semibold text-navy"
                >
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-muted">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            {/* Required Documents Checklist */}
            <section
              id="documents"
              aria-labelledby="documents-heading"
              className="scroll-mt-20 border border-border bg-surface p-5"
            >
              <h2
                id="documents-heading"
                className="flex items-center gap-2 border-b border-border/70 pb-2.5 font-serif text-lg font-semibold text-navy"
              >
                <CheckSquare
                  className="h-4 w-4 text-gold-dark"
                  aria-hidden="true"
                />
                Required Documents Checklist
              </h2>
              <ul className="mt-3 space-y-2 text-[13px] text-ink">
                {guide.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Landmark Supreme Court Precedents */}
            <section
              id="precedents"
              aria-labelledby="precedents-heading"
              className="scroll-mt-20 border border-border bg-surface p-5"
            >
              <h2
                id="precedents-heading"
                className="flex items-center gap-2 border-b border-border/70 pb-2.5 font-serif text-lg font-semibold text-navy"
              >
                <Gavel className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                Key Supreme Court Precedents
              </h2>
              <div className="mt-4 divide-y divide-border/70">
                {guide.landmarkCases.map((item) => (
                  <div
                    key={item.name}
                    className="py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-base font-semibold text-navy">
                        {item.name}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-navy-secondary">
                        {item.citation}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      {item.principle}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs (1:1 synced with FAQPage JSON-LD) */}
            <section
              id="faqs"
              aria-labelledby="faqs-heading"
              className="scroll-mt-20 border border-border bg-surface p-5"
            >
              <h2
                id="faqs-heading"
                className="flex items-center gap-2 border-b border-border/70 pb-2.5 font-serif text-lg font-semibold text-navy"
              >
                <HelpCircle
                  className="h-4 w-4 text-gold-dark"
                  aria-hidden="true"
                />
                Frequently Asked Questions
              </h2>
              <dl className="mt-4 divide-y divide-border/70">
                {guide.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="font-serif text-base font-semibold text-navy">
                      {faq.question}
                    </dt>
                    <dd className="mt-1.5 text-[13px] leading-relaxed text-muted">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="pt-2">
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all Indian Legal Guides
              </Link>
            </div>
          </article>

          {/* RIGHT SIDEBAR (30%) */}
          <aside
            aria-label="Guide navigation and related resources"
            className="flex flex-col gap-5 lg:sticky lg:top-20 lg:col-span-4"
          >
            {/* On This Page TOC */}
            <section className="border border-border bg-surface">
              <div className="border-b border-border bg-navy-soft/80 px-4 py-2.5">
                <h2 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-navy">
                  <BookOpen
                    className="h-4 w-4 text-gold-dark"
                    aria-hidden="true"
                  />
                  On This Page
                </h2>
              </div>
              <ul className="flex flex-col gap-2 p-4 text-[13px]">
                <li>
                  <a href="#statutes" className="text-navy hover:underline">
                    Applicable Statutes &amp; Mapping
                  </a>
                </li>
                <li>
                  <a href="#timelines" className="text-navy hover:underline">
                    Statutory Timelines
                  </a>
                </li>
                <li>
                  <a href="#procedure" className="text-navy hover:underline">
                    Step-by-Step Procedure
                  </a>
                </li>
                {guide.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-navy hover:underline"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#documents" className="text-navy hover:underline">
                    Required Documents
                  </a>
                </li>
                <li>
                  <a href="#precedents" className="text-navy hover:underline">
                    Key Supreme Court Precedents
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="text-navy hover:underline">
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </section>

            {/* Primary Statutes Summary */}
            <section className="border border-border bg-surface">
              <div className="border-b border-border bg-navy-soft/80 px-4 py-2.5">
                <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-navy">
                  Primary Statutes Covered
                </h2>
              </div>
              <ul className="space-y-2 p-4 font-mono text-xs text-muted">
                {guide.primaryStatutes.map((statute) => (
                  <li key={statute} className="leading-snug">
                    &bull; {statute}
                  </li>
                ))}
              </ul>
            </section>

            {/* Related Guides */}
            {relatedGuides.length > 0 ? (
              <section className="border border-border bg-surface">
                <div className="border-b border-border bg-navy-soft/80 px-4 py-2.5">
                  <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-navy">
                    Related Legal Guides
                  </h2>
                </div>
                <ul className="divide-y divide-border/60 p-4 text-[13px]">
                  {relatedGuides.map((rel) => (
                    <li key={rel.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        href={`/guides/${rel.slug}`}
                        className="group flex items-start justify-between gap-2 font-semibold text-navy hover:underline"
                      >
                        <span>{rel.shortTitle}</span>
                        <ArrowRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-outline group-hover:text-navy"
                          aria-hidden="true"
                        />
                      </Link>
                      <span className="mt-0.5 block font-mono text-[11px] text-outline">
                        {rel.category}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* Legal Information Disclaimer */}
            <div className="border border-gold/40 bg-gold-soft p-4 text-xs leading-relaxed text-ink">
              <p className="flex items-center gap-1.5 font-semibold text-navy">
                <ShieldAlert
                  className="h-4 w-4 text-gold-dark"
                  aria-hidden="true"
                />
                General Information Only
              </p>
              <p className="mt-1.5 text-muted">
                This guide on {SITE.name}.in is published for general legal
                awareness in India and does not constitute formal legal advice
                or establish an advocate–client relationship. Laws and local
                High Court rules vary by state; consult a qualified advocate
                enrolled under the Advocates Act, 1961 for your specific facts.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
