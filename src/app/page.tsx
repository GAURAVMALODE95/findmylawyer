import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Gavel,
  HandHeart,
  Landmark,
  Search,
  Tag,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LokSabhaLivePlayer } from "@/components/live/LokSabhaLivePlayer";
import { AdvocateDirectoryBox } from "@/components/portal/AdvocateDirectoryBox";
import { CopyCitationButton } from "@/components/portal/CopyCitationButton";
import { PortalSearch } from "@/components/portal/PortalSearch";
import { SITE } from "@/config/site";
import { LEGAL_GUIDES } from "@/data/guides";
import { LOK_SABHA_LIVE } from "@/data/live";
import {
  BARE_ACTS,
  COURT_JURISDICTIONS,
  DIRECTORY_CITIES,
  NALSA_ELIGIBILITY,
  POPULAR_QUERIES,
  PROCEDURAL_HANDBOOKS,
  RECENT_PRECEDENTS,
  SPECIALIST_TRIBUNALS,
} from "@/data/portal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${SITE.name}.in — Indian Legal Information System`,
  description: `${SITE.description} Watch ${LOK_SABHA_LIVE.title} on FindMyLawyer. When the sitting ends, the recording will be available later.`,
  path: "/",
});

export default function Home() {
  return (
    <main className="flex w-full flex-col">
      {/* Top Utilitarian Query Bar */}
      <section
        id="search"
        aria-labelledby="portal-title"
        className="scroll-mt-14 border-b border-border bg-surface py-8 sm:py-10"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
          <h1
            id="portal-title"
            className="mb-1.5 font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl"
          >
            {SITE.name}
            <span className="font-sans text-xl font-normal text-navy-secondary sm:text-2xl">
              .in
            </span>
          </h1>
          <p className="mb-5 max-w-xl text-[13px] leading-relaxed text-muted sm:text-sm">
            Search Indian Laws, Bare Acts, High Court &amp; Supreme Court
            Judgments, Legal Precedents &amp; Advocate Directory
          </p>

          <PortalSearch />
        </div>
      </section>

      <section
        id="lok-sabha-live"
        aria-labelledby="lok-sabha-live-heading"
        className="scroll-mt-14 border-b border-border bg-navy-soft/50 py-6 sm:py-8"
      >
        <Container className="flex max-w-4xl flex-col gap-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
            <span className="inline-block h-2 w-2 rounded-full bg-red-600" aria-hidden="true" />
            Live today · 1 December 2026
          </p>
          <h2
            id="lok-sabha-live-heading"
            className="font-serif text-2xl font-bold text-navy sm:text-3xl"
          >
            <Link href={LOK_SABHA_LIVE.path} className="hover:underline">
              {LOK_SABHA_LIVE.title}
            </Link>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            {LOK_SABHA_LIVE.description}{" "}
            <Link href={LOK_SABHA_LIVE.path} className="font-semibold text-navy hover:underline">
              Open the full live page
            </Link>
            .
          </p>
          <LokSabhaLivePlayer playerId="lok-sabha-home-player" />
        </Container>
      </section>

      {/* Primary Utilitarian Dual Column Workspace (70% Content / 30% Utility) */}
      <div className="w-full py-6 sm:py-8">
        <Container>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* LEFT COLUMN: 70% Primary Repositories, Acts & Precedents */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              {/* SECTION A: BARE ACTS & CENTRAL STATUTES */}
              <section
                id="bare-acts"
                aria-labelledby="bare-acts-heading"
                className="scroll-mt-20 border border-border bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-navy-soft/80 px-4 py-2.5">
                  <h2
                    id="bare-acts-heading"
                    className="flex items-center gap-2 font-serif text-base font-semibold text-navy"
                  >
                    <Landmark
                      className="h-4 w-4 text-gold-dark"
                      aria-hidden="true"
                    />
                    Browse Indian Laws &amp; Central Bare Acts
                  </h2>
                  <Link
                    href="/#search"
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-navy hover:underline"
                  >
                    View All 1,140+ Acts
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-2 p-4 text-[13px] md:grid-cols-2">
                  {BARE_ACTS.map((act, index) => {
                    const isLastRow = index >= BARE_ACTS.length - 2;
                    return (
                      <div
                        key={act.title}
                        className={
                          isLastRow
                            ? "py-1.5"
                            : "border-b border-border/60 py-1.5"
                        }
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <Link
                            href="/#search"
                            className="font-semibold text-navy hover:underline"
                          >
                            {act.title}
                          </Link>
                          <span className="shrink-0 font-mono text-[11px] text-outline">
                            {act.category}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                          {act.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* SECTION B: BROWSE BY JURISDICTION */}
              <section
                id="jurisdictions"
                aria-labelledby="jurisdictions-heading"
                className="scroll-mt-20 border border-border bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-navy-soft/80 px-4 py-2.5">
                  <h2
                    id="jurisdictions-heading"
                    className="flex items-center gap-2 font-serif text-base font-semibold text-navy"
                  >
                    <Gavel
                      className="h-4 w-4 text-gold-dark"
                      aria-hidden="true"
                    />
                    Browse Court Judgments by Jurisdiction
                  </h2>
                  <Link
                    href="/#judgments"
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-navy hover:underline"
                  >
                    View All 25 High Courts &amp; Tribunals
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="p-4">
                  <div className="grid grid-cols-2 gap-2 text-[13px] sm:grid-cols-3 md:grid-cols-5">
                    {COURT_JURISDICTIONS.map((court) => (
                      <Link
                        key={court.name}
                        href="/#judgments"
                        className="border border-border bg-surface p-2.5 text-center transition-colors hover:border-navy hover:bg-navy-soft/70"
                      >
                        <span className="block font-semibold leading-snug text-navy">
                          {court.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] text-outline">
                          {court.subtitle}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-border/70 pt-2.5 text-xs text-muted">
                    <span className="font-semibold text-outline">
                      Specialist Tribunals:
                    </span>
                    {SPECIALIST_TRIBUNALS.map((tribunal, idx) => (
                      <span
                        key={tribunal}
                        className="inline-flex items-center gap-2.5"
                      >
                        {idx > 0 ? (
                          <span
                            className="text-border-strong"
                            aria-hidden="true"
                          >
                            &bull;
                          </span>
                        ) : null}
                        <Link
                          href="/#judgments"
                          className="text-navy hover:underline"
                        >
                          {tribunal}
                        </Link>
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION C: RECENT BENCH PRECEDENTS & CITATIONS */}
              <section
                id="judgments"
                aria-labelledby="judgments-heading"
                className="scroll-mt-20 border border-border bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-navy-soft/80 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <h2
                      id="judgments-heading"
                      className="font-serif text-base font-semibold text-navy"
                    >
                      Recent Precedents &amp; Selected Judgments
                    </h2>
                    <span className="rounded bg-navy/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-navy">
                      Sample Index
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-outline">
                    Updated: 18 February 2026
                  </span>
                </div>

                <div className="divide-y divide-border/70">
                  {RECENT_PRECEDENTS.map((item) => {
                    const copyString = [
                      item.title,
                      item.court,
                      item.date,
                      item.citation ?? item.caseNumber,
                    ].join(" | ");

                    return (
                      <article
                        key={item.id}
                        className="p-4 transition-colors hover:bg-navy-soft/40"
                      >
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-[17px] font-semibold leading-snug text-navy">
                              <Link
                                href="/#search"
                                className="hover:underline"
                              >
                                {item.title}
                              </Link>
                            </h3>
                            <CopyCitationButton citationText={copyString} />
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-outline">
                            <span className="font-medium text-ink">
                              {item.court}
                            </span>
                            <span aria-hidden="true">|</span>
                            <span>{item.date}</span>
                            {item.citation ? (
                              <>
                                <span aria-hidden="true">|</span>
                                <span className="font-semibold text-navy-secondary">
                                  {item.citation}
                                </span>
                              </>
                            ) : null}
                            <span aria-hidden="true">|</span>
                            <span>{item.caseNumber}</span>
                            {item.bench ? (
                              <>
                                <span aria-hidden="true">|</span>
                                <span>{item.bench}</span>
                              </>
                            ) : null}
                          </div>

                          <p className="mt-1 text-[13px] leading-relaxed text-ink">
                            &ldquo;{item.quoteBefore}
                            <mark className="bg-highlight px-1 text-ink">
                              {item.highlight}
                            </mark>
                            {item.quoteAfter}&rdquo;
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded border border-border/70 bg-navy-soft px-2 py-0.5 font-mono text-muted"
                              >
                                {tag}
                              </span>
                            ))}
                            <Link
                              href="/#search"
                              className="ml-auto font-semibold text-navy hover:underline"
                            >
                              Read Full {item.pages}-Page Transcript &rarr;
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="border-t border-border bg-navy-soft/70 px-4 py-2.5 text-center text-[13px]">
                  <Link
                    href="/#search"
                    className="inline-flex items-center justify-center gap-1 font-semibold text-navy hover:underline"
                  >
                    Load More Case Judgments &amp; Neutral Citations &rarr;
                  </Link>
                </div>
              </section>

              {/* SECTION D: POPULAR LEGAL TOPICS & SECTIONS */}
              <section
                aria-labelledby="topics-heading"
                className="border border-border bg-surface p-4"
              >
                <h2
                  id="topics-heading"
                  className="mb-3 flex items-center gap-1.5 border-b border-border/70 pb-2 font-serif text-base font-semibold text-navy"
                >
                  <Tag className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  Topical Legal Indices &amp; Frequent Section Inquiries
                </h2>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {LEGAL_GUIDES.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/guides/${guide.slug}`}
                      className="rounded border border-border bg-navy-soft/70 px-2.5 py-1 text-navy transition-colors hover:border-navy/40 hover:bg-navy-tint hover:underline"
                    >
                      {guide.shortTitle}
                    </Link>
                  ))}
                </div>
              </section>
            </div>

            {/* RIGHT SIDEBAR: 30% Utilitarian Directory & Legal Utilities */}
            <aside
              aria-label="Legal utilities and directories"
              className="flex flex-col gap-5 lg:col-span-4"
            >
              {/* SIDEBAR BOX 1: ADVOCATE DIRECTORY SEARCH */}
              <AdvocateDirectoryBox />

              {/* SIDEBAR BOX 2: POPULAR LEGAL SEARCHES */}
              <section
                aria-labelledby="popular-queries-heading"
                className="border border-border bg-surface"
              >
                <div className="border-b border-border bg-navy-soft/80 px-4 py-2.5">
                  <h2
                    id="popular-queries-heading"
                    className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-navy"
                  >
                    <TrendingUp
                      className="h-4 w-4 text-gold-dark"
                      aria-hidden="true"
                    />
                    Popular Research Queries
                  </h2>
                </div>
                <ul className="flex flex-col gap-2.5 p-4 text-[13px]">
                  {POPULAR_QUERIES.map((q) => (
                    <li key={q}>
                      <Link
                        href="/#search"
                        className="flex items-start gap-2 leading-snug text-navy hover:underline"
                      >
                        <Search
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-outline"
                          aria-hidden="true"
                        />
                        <span>{q}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              {/* SIDEBAR BOX 3: PROCEDURAL LEGAL HANDBOOKS */}
              <section
                aria-labelledby="handbooks-heading"
                className="border border-border bg-surface"
              >
                <div className="border-b border-border bg-navy-soft/80 px-4 py-2.5">
                  <h2
                    id="handbooks-heading"
                    className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-navy"
                  >
                    <BookOpen
                      className="h-4 w-4 text-gold-dark"
                      aria-hidden="true"
                    />
                    Procedural Legal Handbooks
                  </h2>
                </div>
                <div className="flex flex-col gap-2.5 p-4 text-[13px]">
                  {PROCEDURAL_HANDBOOKS.map((book, idx) => (
                    <div
                      key={book.title}
                      className={
                        idx < PROCEDURAL_HANDBOOKS.length - 1
                          ? "border-b border-border/60 pb-2.5"
                          : ""
                      }
                    >
                      <Link
                        href="/#guides"
                        className="block font-semibold leading-snug text-navy hover:underline"
                      >
                        {book.title}
                      </Link>
                      <span className="mt-0.5 block text-[11px] text-outline">
                        {book.subtitle}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* SIDEBAR BOX 4: CONSTITUTIONAL LEGAL AID (NALSA) */}
              <section
                id="legal-aid"
                aria-labelledby="legal-aid-heading"
                className="scroll-mt-20 border border-border bg-surface"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border bg-navy-soft/80 px-4 py-2.5">
                  <h2
                    id="legal-aid-heading"
                    className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-navy"
                  >
                    <HandHeart
                      className="h-4 w-4 text-gold-dark"
                      aria-hidden="true"
                    />
                    Free Legal Aid (Article 39A)
                  </h2>
                  <span className="font-mono text-[11px] font-bold text-navy-secondary">
                    NALSA / SLSA
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 p-4 text-xs">
                  <p className="leading-relaxed text-muted">
                    Under the Legal Services Authorities Act, 1987, free legal
                    counsel, court fee waiver, and preparation of pleadings is
                    provided by District Legal Services Authorities (DLSA) to:
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-muted">
                    {NALSA_ELIGIBILITY.map((group) => (
                      <li key={group}>{group}</li>
                    ))}
                  </ul>
                  <div className="border-t border-border/60 pt-2.5">
                    <Link
                      href="/#advocates"
                      className="inline-flex items-center gap-1 font-semibold text-navy hover:underline"
                    >
                      <span>
                        Locate Your District Legal Services Authority (DLSA)
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        </Container>
      </div>

      {/* LOWER SECTION: COMPREHENSIVE CITIZEN LEGAL GUIDES */}
      <section
        id="guides"
        aria-labelledby="guides-heading"
        className="scroll-mt-20 border-t border-border bg-navy-soft/60 py-8 sm:py-10"
      >
        <Container className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
            <div>
              <h2
                id="guides-heading"
                className="font-serif text-xl font-semibold text-navy sm:text-2xl"
              >
                Plain-Language Indian Legal Procedure Guides
              </h2>
              <p className="mt-0.5 text-[13px] text-muted">
                Step-by-step procedural workflows structured around statutory
                provisions and judicial directives
              </p>
            </div>
            <Link
              href="/guides"
              className="hidden items-center gap-1 text-[13px] font-semibold text-navy hover:underline sm:inline-flex"
            >
              Browse All {LEGAL_GUIDES.length} Citizen Guides &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {LEGAL_GUIDES.slice(0, 6).map((guide) => (
              <article
                key={guide.slug}
                className="border border-border bg-surface p-4 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-base font-semibold leading-snug text-navy">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="hover:underline"
                    >
                      {guide.title}
                    </Link>
                  </h3>
                  <span className="shrink-0 rounded border border-border bg-navy-soft px-2 py-0.5 font-mono text-[11px] text-muted">
                    {guide.category}
                  </span>
                </div>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">
                  {guide.directAnswer}
                </p>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-navy hover:underline"
                >
                  Read Comprehensive Procedure Guide &rarr;
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* BROWSE ADVOCATES DIRECTORY BY METROPOLITAN & DISTRICT SEATS */}
      <section
        aria-labelledby="city-directory-heading"
        className="border-t border-border bg-surface py-6"
      >
        <Container className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="city-directory-heading"
              className="font-sans text-xs font-bold uppercase tracking-wider text-navy"
            >
              Browse Advocates Directory by Court Jurisdiction &amp; City
            </h2>
            <span className="font-mono text-[11px] text-outline">
              Public Bar Directory
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border/70 pt-3 text-xs text-muted">
            {DIRECTORY_CITIES.map((city, idx) => (
              <span key={city} className="inline-flex items-center gap-3">
                {idx > 0 ? (
                  <span className="text-border-strong" aria-hidden="true">
                    &bull;
                  </span>
                ) : null}
                <Link
                  href="/#advocates"
                  className="font-medium text-navy hover:underline"
                >
                  {city}
                </Link>
              </span>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
