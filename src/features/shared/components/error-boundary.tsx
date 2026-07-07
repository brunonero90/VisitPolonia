"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import {
  ERROR_RECOVERY_TRUST_NOTE,
  getErrorRecoveryActionLabel,
} from "@/lib/error-trust";
import { logger } from "@/lib/logger";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error("React error boundary caught", error, {
      componentStack: info.componentStack,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div
            className="flex min-h-[40vh] flex-col items-center justify-center px-6 text-center"
            aria-describedby="component-error-description component-error-trust"
          >
            <p className="font-heading text-2xl font-semibold text-charcoal">
              Qualcosa non ha funzionato
            </p>
            <p
              id="component-error-description"
              className="mt-2 max-w-md text-muted-foreground"
            >
              Stiamo lavorando per risolvere. Prova a ricaricare la pagina.
            </p>
            <p
              id="component-error-trust"
              className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground"
            >
              {ERROR_RECOVERY_TRUST_NOTE}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="mt-6 rounded-full bg-gold px-6 py-2.5 text-sm font-medium text-charcoal"
              aria-label={getErrorRecoveryActionLabel("retry")}
            >
              Riprova
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
