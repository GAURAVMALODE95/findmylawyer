import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="py-20 sm:py-28"
    >
      <Container>
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-navy"
          />
          <p className="mt-4 text-sm font-medium text-muted">Loading page…</p>
        </div>
      </Container>
    </main>
  );
}
