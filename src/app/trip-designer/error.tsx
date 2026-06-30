"use client";

import { RouteErrorFallback } from "@/components/errors/route-error-fallback";

export default function TripDesignerError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <RouteErrorFallback
      error={error}
      reset={reset}
      title="Pianificatore non disponibile"
      description="Il trip designer non risponde al momento. Riprova o torna alla homepage."
    />
  );
}
