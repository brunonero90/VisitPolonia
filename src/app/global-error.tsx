"use client";

import { RouteErrorFallback } from "@/components/errors/route-error-fallback";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="it">
      <body className="bg-cream font-sans text-charcoal antialiased">
        <RouteErrorFallback error={error} reset={reset} />
      </body>
    </html>
  );
}
