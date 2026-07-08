"use client";

import { useState, useSyncExternalStore } from "react";
import { RotateCcw } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_RESET_DESCRIPTION,
  COOKIE_CONSENT_RESET_DONE_STATUS,
  COOKIE_CONSENT_STORAGE_KEY,
  getCookieConsentResetButtonLabel,
  getCookieConsentResetStatus,
} from "@/lib/cookie-consent";
import { cn } from "@/lib/utils";

function subscribeConsent(onStoreChange: () => void) {
  window.addEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getConsentSnapshot(): string | null {
  return window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
}

function getConsentServerSnapshot(): string | null {
  return null;
}

export function CookiePreferenceReset() {
  const storedConsent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot
  );
  const [wasReset, setWasReset] = useState(false);
  const status =
    wasReset && storedConsent === null
      ? COOKIE_CONSENT_RESET_DONE_STATUS
      : getCookieConsentResetStatus(storedConsent);

  const resetConsent = () => {
    window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_EVENT, { detail: null })
    );
    setWasReset(true);
  };

  return (
    <section
      className="not-prose my-5 rounded-lg border border-border bg-white p-5 text-sm leading-relaxed text-muted-foreground shadow-sm"
      aria-labelledby="cookie-reset-title"
      aria-describedby="cookie-reset-desc cookie-reset-status"
    >
      <h3
        id="cookie-reset-title"
        className="font-heading text-base font-semibold text-charcoal"
      >
        Modifica scelta cookie
      </h3>
      <p id="cookie-reset-desc" className="mt-2">
        {COOKIE_CONSENT_RESET_DESCRIPTION}
      </p>
      <button
        type="button"
        onClick={resetConsent}
        aria-label={getCookieConsentResetButtonLabel()}
        aria-describedby="cookie-reset-desc cookie-reset-status"
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "mt-4 rounded-full"
        )}
      >
        <RotateCcw className="size-4" aria-hidden />
        Riapri banner cookie
      </button>
      <p id="cookie-reset-status" className="mt-3 text-xs" role="status">
        {status}
      </p>
    </section>
  );
}
