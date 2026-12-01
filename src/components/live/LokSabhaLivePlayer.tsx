"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Radio } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LOK_SABHA_LIVE } from "@/data/live";

type YTPlayer = {
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    elementId: string,
    options: {
      events?: {
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
  PlayerState: { ENDED: number };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type LokSabhaLivePlayerProps = {
  playerId: string;
};

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();

  return new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };

    if (document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      return;
    }

    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.body.appendChild(script);
  });
}

export function LokSabhaLivePlayer({ playerId }: LokSabhaLivePlayerProps) {
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (ended) return;

    let player: YTPlayer | undefined;
    let cancelled = false;

    loadYouTubeApi().then(() => {
      if (cancelled || !window.YT) return;
      player = new window.YT.Player(playerId, {
        events: {
          onStateChange: (event) => {
            if (event.data === window.YT?.PlayerState.ENDED) {
              setEnded(true);
            }
          },
          onError: () => setEnded(true),
        },
      });
    });

    return () => {
      cancelled = true;
      try {
        player?.destroy();
      } catch {
        // The iframe may already have been removed when the sitting ends.
      }
    };
  }, [ended, playerId]);

  if (ended) {
    return (
      <div className="flex aspect-video flex-col items-start justify-center gap-3 border border-border bg-navy-soft p-5 sm:p-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
          Sitting ended
        </p>
        <p className="font-serif text-2xl font-semibold text-navy">
          Recording available later
        </p>
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          {LOK_SABHA_LIVE.title} has ended. Sansad TV will publish the
          recording of this Lok Sabha sitting later. This page will keep the
          same title so you can come back for it.
        </p>
        <div className="mt-1 flex flex-wrap gap-2">
          <a
            href={LOK_SABHA_LIVE.watchUrl}
            className="inline-flex items-center justify-center rounded-md border border-navy bg-navy px-3.5 py-2 text-sm font-medium text-surface hover:bg-navy-secondary"
            rel="noopener noreferrer"
          >
            Check on Sansad TV
          </a>
          <Button
            href="/guides/delimitation-bill-india-2026-constitution-amendment"
            variant="outline"
            size="sm"
          >
            Read the Delimitation Bill guide
          </Button>
        </div>
      </div>
    );
  }

  const src = `${LOK_SABHA_LIVE.embedUrl}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1`;

  return (
    <div className="overflow-hidden border border-border bg-navy">
      <iframe
        id={playerId}
        className="aspect-video w-full"
        src={src}
        title={LOK_SABHA_LIVE.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

export function LokSabhaLiveNotice() {
  return (
    <aside className="border border-gold/50 bg-highlight/40 p-4 sm:p-5">
      <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
        <Radio className="h-3.5 w-3.5" aria-hidden="true" />
        Today&apos;s sitting
      </p>
      <p className="mt-1 font-serif text-lg font-semibold text-navy">
        <Link href={LOK_SABHA_LIVE.path} className="hover:underline">
          {LOK_SABHA_LIVE.title}
        </Link>
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Watch the Lok Sabha live on FindMyLawyer. When the sitting ends, the
        recording will be available later.
      </p>
      <Link
        href={LOK_SABHA_LIVE.path}
        className="mt-2 inline-flex text-sm font-semibold text-navy hover:underline"
      >
        Open the live player
      </Link>
    </aside>
  );
}
