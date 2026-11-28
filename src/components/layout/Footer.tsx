import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { FOOTER_LINKS } from "@/config/navigation";
import { SITE } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-navy-soft/60 py-6">
      <Container className="flex flex-col gap-3">
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[13px] text-muted"
        >
          {FOOTER_LINKS.map((item, idx) => (
            <span key={item.href} className="inline-flex items-center gap-3">
              {idx > 0 ? (
                <span className="text-border-strong" aria-hidden="true">
                  |
                </span>
              ) : null}
              <Link
                href={item.href}
                className="transition-colors hover:text-navy hover:underline"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        <p className="mx-auto max-w-5xl text-center font-mono text-[11px] leading-relaxed text-outline">
          Disclaimer: {SITE.name}.in is an independent open legal information
          repository and search portal. Information provided is for educational
          and research purposes under open access conventions and does not
          constitute formal legal counsel. For representation, consult an
          advocate licensed under the Advocates Act, 1961.
        </p>

        <p className="pt-1 text-center font-mono text-[11px] text-muted">
          &copy; {currentYear} {SITE.name}.in — Indian Legal Information System.
        </p>
      </Container>
    </footer>
  );
}
