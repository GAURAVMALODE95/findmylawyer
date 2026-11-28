import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-lg rounded-lg border border-border bg-surface p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
            404
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-navy">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            The page you requested does not exist or may have been moved.
          </p>
          <div className="mt-6">
            <Button href="/" variant="primary">
              Return to homepage
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
