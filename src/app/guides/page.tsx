import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Scale } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/config/site";
import { GUIDE_CATEGORIES, LEGAL_GUIDES } from "@/data/guides";
import { breadcrumbListSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Indian Legal Procedure Guides & Law Explainers",
  description:
    "Plain-language Indian legal guides on delimitation, recovering money lent to a friend, private defence, call recording, marriage registration, and everyday questions such as barefoot driving, a parked car, beach sand, and burning currency.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  return (
    <main className="w-full py-8 sm:py-10">
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "Legal Guides", path: "/guides" },
        ])}
      />

      <Container>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 font-mono text-xs text-outline"
        >
          <Link href="/" className="text-navy hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-muted">Legal Guides</span>
        </nav>

        {/* Header Band */}
        <header className="border border-border bg-surface p-6 sm:p-8">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE.name} Legal Library
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-navy sm:text-4xl">
            Indian Legal Procedure Guides
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Structured, plain-language legal explainers mapped to current Indian
            statutes — including the Bharatiya Nyaya Sanhita (BNS), Bharatiya
            Nagarik Suraksha Sanhita (BNSS), the Constitution, the Motor
            Vehicles Act, family-law Acts, and the Code of Civil Procedure.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-4 text-xs">
            {GUIDE_CATEGORIES.map((category) => {
              const count = LEGAL_GUIDES.filter(
                (g) => g.category === category,
              ).length;
              if (count === 0) return null;
              return (
                <span
                  key={category}
                  className="rounded border border-border bg-navy-soft px-2.5 py-1 font-mono text-navy"
                >
                  {category} ({count})
                </span>
              );
            })}
          </div>
        </header>

        {/* All Guides Grid */}
        <section
          aria-label="All legal guides"
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {LEGAL_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col border border-border bg-surface p-5 shadow-[var(--shadow-card)] transition-colors hover:border-navy/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="rounded border border-border bg-navy-soft px-2 py-0.5 font-mono font-medium text-navy">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-outline">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {guide.readingMinutes} min read
                </span>
              </div>

              <h2 className="mt-3 font-serif text-xl font-semibold leading-snug text-navy">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="hover:underline"
                >
                  {guide.title}
                </Link>
              </h2>

              <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">
                {guide.directAnswer}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-3">
                <Scale
                  className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-outline">
                  {guide.primaryStatutes[0]}
                </span>
              </div>

              <div className="mt-3 pt-1">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:underline"
                >
                  Read Complete Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </Container>
    </main>
  );
}
