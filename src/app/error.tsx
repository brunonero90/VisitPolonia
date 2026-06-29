"use client";

import { useEffect } from "react";
import Link from "next/link";
import { logger } from "@/lib/logger";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error("App route error", error, { digest: error.digest });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-heading text-3xl font-semibold text-charcoal">
        Qualcosa non ha funzionato
      </p>
      <p className="mt-3 max-w-md text-muted-foreground">
        Ci scusiamo per l&apos;inconveniente. Puoi riprovare o tornare alla
        homepage.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-gold px-6 py-2.5 text-sm font-medium text-charcoal"
        >
          Riprova
        </button>
        <Link
          href="/"
          className="rounded-full border border-charcoal/15 px-6 py-2.5 text-sm font-medium text-charcoal"
        >
          Torna alla home
        </Link>
      </div>
    </div>
  );
}
