import Link from "next/link";
import { Radio } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LokSabhaLivePlayer } from "@/components/live/LokSabhaLivePlayer";
import { JsonLd } from "@/components/seo/JsonLd";
import { LOK_SABHA_LIVE } from "@/data/live";
import { breadcrumbListSchema, videoObjectSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: LOK_SABHA_LIVE.title,
  description: LOK_SABHA_LIVE.description,
  path: LOK_SABHA_LIVE.path,
});

export default function LokSabhaLivePage() {
  return (
    <main className="w-full py-6 sm:py-8">
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: LOK_SABHA_LIVE.title, path: LOK_SABHA_LIVE.path },
        ])}
      />
      <JsonLd
        data={videoObjectSchema({
          name: LOK_SABHA_LIVE.title,
          description: LOK_SABHA_LIVE.description,
          path: LOK_SABHA_LIVE.path,
          embedUrl: LOK_SABHA_LIVE.embedUrl,
          contentUrl: LOK_SABHA_LIVE.watchUrl,
          thumbnailUrl: LOK_SABHA_LIVE.thumbnailUrl,
          uploadDate: LOK_SABHA_LIVE.sittingDate,
          publisherName: LOK_SABHA_LIVE.author,
          publisherUrl: LOK_SABHA_LIVE.authorUrl,
        })}
      />

      <Container className="flex max-w-4xl flex-col gap-5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-xs text-outline"
        >
          <Link href="/" className="text-navy hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-muted">Lok Sabha Live</span>
        </nav>

        <header className="border border-border bg-surface p-5 sm:p-7">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            Sansad TV · 1 December 2026
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-navy sm:text-4xl">
            {LOK_SABHA_LIVE.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {LOK_SABHA_LIVE.description} The stream is the official{" "}
            {LOK_SABHA_LIVE.author} broadcast. FindMyLawyer is only embedding
            it so you can follow the House and then read the{" "}
            <Link
              href="/guides/delimitation-bill-india-2026-constitution-amendment"
              className="font-semibold text-navy hover:underline"
            >
              Delimitation Bill 2026 guide
            </Link>
            .
          </p>
        </header>

        <LokSabhaLivePlayer playerId="lok-sabha-page-player" />

        <p className="text-xs leading-relaxed text-outline">
          Source:{" "}
          <a
            href={LOK_SABHA_LIVE.watchUrl}
            className="text-navy hover:underline"
            rel="noopener noreferrer"
          >
            {LOK_SABHA_LIVE.title}
          </a>{" "}
          by {LOK_SABHA_LIVE.author}. If the player stops because the sitting
          has ended, this page shows that the recording will be available
          later.
        </p>
      </Container>
    </main>
  );
}
