"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "vp-cookie-consent";

type ConsentLevel = "essential" | "all";

function subscribeConsent(onStoreChange: () => void) {
  window.addEventListener("vp-cookie-consent", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("vp-cookie-consent", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getConsentSnapshot(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}

function getConsentServerSnapshot(): string {
  return "essential";
}

export function CookieConsent() {
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const stored = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot
  );
  const visible = isClient && stored === null;

  const save = (level: ConsentLevel) => {
    localStorage.setItem(STORAGE_KEY, level);
    window.dispatchEvent(new CustomEvent("vp-cookie-consent", { detail: level }));
  };

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-lg sm:inset-x-6"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-white/95 shadow-premium-lg backdrop-blur-xl">
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold/10">
                <Cookie className="size-5 text-gold" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h2
                    id="cookie-title"
                    className="font-heading text-base font-semibold text-charcoal"
                  >
                    I tuoi dati, le tue scelte
                  </h2>
                  <button
                    type="button"
                    onClick={() => save("essential")}
                    className="shrink-0 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-charcoal"
                    aria-label="Chiudi"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                <p
                  id="cookie-desc"
                  className="mt-2 text-sm leading-relaxed text-muted-foreground"
                >
                  Usiamo cookie essenziali per il funzionamento del sito e,
                  solo con il tuo consenso, cookie analitici per migliorare
                  VisitPolonia.{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-charcoal underline-offset-2 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  {" · "}
                  <Link
                    href="/cookies"
                    className="font-medium text-charcoal underline-offset-2 hover:underline"
                  >
                    Cookie Policy
                  </Link>
                </p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => save("essential")}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "rounded-full border-border"
                    )}
                  >
                    Solo essenziali
                  </button>
                  <button
                    type="button"
                    onClick={() => save("all")}
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "rounded-full bg-charcoal text-white hover:bg-charcoal/90"
                    )}
                  >
                    Accetta tutti
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
