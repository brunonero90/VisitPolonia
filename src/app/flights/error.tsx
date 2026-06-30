"use client";

import { RouteErrorFallback } from "@/components/errors/route-error-fallback";

export default function FlightsError({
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
      title="Voli non disponibili"
      description="Non siamo riusciti a caricare la pagina voli. Riprova o torna alla homepage."
    />
  );
}
