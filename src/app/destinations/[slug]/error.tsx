"use client";

import { RouteErrorFallback } from "@/components/errors/route-error-fallback";

export default function DestinationError({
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
      title="Destinazione non disponibile"
      description="Non siamo riusciti a caricare questa guida. Riprova o esplora altre destinazioni dalla homepage."
    />
  );
}
