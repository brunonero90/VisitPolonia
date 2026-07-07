"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ERROR_RECOVERY_TRUST_NOTE,
  getErrorRecoveryActionLabel,
} from "@/lib/error-trust";
import { logger } from "@/lib/logger";

interface RouteErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
  description?: string;
}

export function RouteErrorFallback({
  error,
  reset,
  title = "Qualcosa non ha funzionato",
  description = "Ci scusiamo per l'inconveniente. Puoi riprovare o tornare alla homepage.",
}: RouteErrorFallbackProps) {
  useEffect(() => {
    logger.error("App route error", error, { digest: error.digest });
  }, [error]);

  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center"
      aria-describedby="route-error-description route-error-trust"
    >
      <p className="font-heading text-3xl font-semibold text-charcoal">{title}</p>
      <p id="route-error-description" className="mt-3 max-w-md text-muted-foreground">
        {description}
      </p>
      <p
        id="route-error-trust"
        className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground"
      >
        {ERROR_RECOVERY_TRUST_NOTE}
      </p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-gold px-6 py-2.5 text-sm font-medium text-charcoal"
          aria-label={getErrorRecoveryActionLabel("retry")}
        >
          Riprova
        </button>
        <Link
          href="/"
          className="rounded-full border border-charcoal/15 px-6 py-2.5 text-sm font-medium text-charcoal"
          aria-label={getErrorRecoveryActionLabel("home")}
        >
          Torna alla home
        </Link>
      </div>
    </div>
  );
}
