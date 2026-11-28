import Link from "next/link";
import { User } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { LANGUAGES, PRIMARY_NAV } from "@/config/navigation";
import { SITE } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2.5 focus:z-50 focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface"
      >
        Skip to main content
      </a>

      <Container className="flex h-14 items-center justify-between gap-4">
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-sm text-navy transition-opacity hover:opacity-90"
          >
            <span className="font-serif text-xl font-bold tracking-tight text-navy">
              {SITE.name}
              <span className="font-sans text-sm font-normal text-navy-secondary">
                .in
              </span>
            </span>
            <span className="ml-1 rounded border border-border bg-navy-soft px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
              Legal Portal
            </span>
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden h-full items-center gap-5 lg:flex"
        >
          {PRIMARY_NAV.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={idx === 0 ? "page" : undefined}
              className={
                idx === 0
                  ? "flex h-full items-center border-b-2 border-navy px-1 text-[13px] font-semibold text-navy"
                  : "flex h-full items-center border-b-2 border-transparent px-1 text-[13px] font-medium text-muted transition-colors hover:border-gold hover:text-navy"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div
            aria-label="Language options"
            className="hidden items-center gap-1.5 rounded border border-border bg-navy-soft/70 px-2.5 py-1 font-mono text-[11px] text-muted sm:flex"
          >
            {LANGUAGES.map((lang, idx) => (
              <span key={lang.code} className="inline-flex items-center gap-1.5">
                {idx > 0 ? (
                  <span className="text-border-strong" aria-hidden="true">
                    |
                  </span>
                ) : null}
                <span
                  title={
                    lang.active
                      ? "Current language"
                      : `${lang.label} localization planned`
                  }
                  className={
                    lang.active
                      ? "font-semibold text-navy"
                      : "text-muted"
                  }
                >
                  {lang.label}
                </span>
              </span>
            ))}
          </div>

          <div
            className="hidden h-4 w-px bg-border sm:block"
            aria-hidden="true"
          />

          <Link
            href="/#advocates"
            className="hidden items-center gap-2 text-[13px] font-semibold text-navy hover:underline sm:inline-flex"
          >
            <span>Advocate Portal</span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-gold"
            >
              <User className="h-3.5 w-3.5" />
            </span>
          </Link>

          <MobileNavigation items={PRIMARY_NAV} />
        </div>
      </Container>
    </header>
  );
}
