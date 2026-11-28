"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main role="alert" className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-lg rounded-lg border border-border bg-surface p-8 text-center">
          <span
            aria-hidden="true"
            className="mx-auto flex h-11 w-11 items-center justify-center rounded-md bg-navy-soft text-navy"
          >
            <AlertCircle className="h-5 w-5" />
          </span>
          <h1 className="mt-5 font-serif text-2xl font-semibold text-navy">
            Something went wrong
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            We could not load this page right now. You can try again or return
            to the homepage.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={reset} variant="primary">
              Try again
            </Button>
            <Button href="/" variant="outline">
              Return home
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
