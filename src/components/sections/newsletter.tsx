"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Plane, Send } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DemoBadge } from "@/components/ui/demo-badge";
import { isFeatureEnabled } from "@/config/features";
import { trackNewsletter } from "@/lib/analytics";
import { NEWSLETTER_ANALYTICS_TRUST_NOTE } from "@/lib/analytics-consent-trust";
import { getEmailCaptureTrustNote } from "@/lib/email-capture-trust";
import { getEmailSourceAttributionNote } from "@/lib/email-source-attribution";
import { getEmailSubmitLabel } from "@/lib/form-conversion";
import { getFormErrorPrivacyNote } from "@/lib/form-error-privacy";
import { getFormLiveStatus } from "@/lib/form-status";
import { getPrivacyPolicyLinkLabel } from "@/lib/privacy-wayfinding";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  const isLiveNewsletter = isFeatureEnabled("LIVE_NEWSLETTER");
  const isDemo = !isLiveNewsletter;
  const captureTrustNote = getEmailCaptureTrustNote({
    flow: "newsletter",
    isLive: isLiveNewsletter,
  });
  const sourceAttributionNote = getEmailSourceAttributionNote("newsletter");
  const successMessage = isDemo
    ? "Richiesta registrata in modalità demo. Ti avviseremo quando la newsletter sarà attiva."
    : "Perfetto! Controlla la tua inbox per confermare l'iscrizione.";
  const liveStatus = getFormLiveStatus({
    isSubmitting: submitting,
    isSuccess: submitted,
    hasError: Boolean(error),
    loadingMessage: "Invio iscrizione newsletter in corso.",
    successMessage,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (submittingRef.current) return;

    submittingRef.current = true;
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "homepage" }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Iscrizione non riuscita. Riprova.");
        return;
      }

      trackNewsletter("homepage");
      setSubmitted(true);
    } catch {
      setError("Errore di connessione. Riprova tra poco.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="shadow-premium-lg relative overflow-hidden rounded-3xl bg-charcoal px-6 py-16 text-center md:px-16 md:py-20"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-polish-red/10" />

          <div className="relative z-10 mx-auto max-w-xl">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-gold/15">
              <Plane className="size-5 text-gold" aria-hidden />
            </div>

            {isDemo && (
              <div className="mb-3 flex justify-center">
                <DemoBadge className="border-amber-400/40 bg-amber-400/10 text-amber-200" />
              </div>
            )}

            <p className="mb-3 text-sm font-medium tracking-widest text-gold uppercase">
              Newsletter
            </p>
            <h2
              id="newsletter-heading"
              className="font-heading text-3xl font-semibold text-white md:text-4xl"
            >
              Aggiornamenti su rotte e destinazioni in Polonia
            </h2>
            <p
              id="newsletter-description"
              className="mt-4 text-base leading-relaxed text-white/70"
            >
              Consigli di viaggio, stime di volo e novità editoriali quando
              disponibili. Niente spam. Puoi disiscriverti in qualsiasi
              momento.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 flex flex-col items-center gap-2 text-gold"
                role="status"
                aria-live="polite"
              >
                <CheckCircle className="size-5" aria-hidden />
                <span className="font-medium">{successMessage}</span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-labelledby="newsletter-heading"
                aria-describedby="newsletter-description newsletter-privacy-note"
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Input
                  id="newsletter-email"
                  type="email"
                  placeholder="La tua email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  required
                  className="h-12 flex-1 rounded-full border-white/10 bg-white/10 px-5 text-white placeholder:text-white/50 focus-visible:ring-gold/50"
                  aria-label="Indirizzo email per aggiornamenti editoriali"
                  aria-invalid={error ? "true" : "false"}
                  aria-describedby={
                    error
                      ? "newsletter-description newsletter-privacy-note newsletter-email-error"
                      : "newsletter-description newsletter-privacy-note"
                  }
                />
                <Button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  aria-label={getEmailSubmitLabel({
                    email,
                    isSubmitting: submitting,
                    action: "Invio iscrizione newsletter",
                    emptyLabel:
                      "Inserisci email per ricevere aggiornamenti VisitPolonia",
                  })}
                  className="h-12 rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
                >
                  <Send className="size-4" aria-hidden />
                  {submitting ? "Invio..." : "Ricevi aggiornamenti"}
                </Button>
              </form>
            )}

            {!submitted && (
              <p className="sr-only" role="status" aria-live="polite">
                {liveStatus}
              </p>
            )}

            {error && (
              <p
                id="newsletter-email-error"
                className="mt-3 text-sm text-polish-red/90"
                role="alert"
              >
                {error}
                <span className="mt-1 block text-white/50">
                  {getFormErrorPrivacyNote("newsletter")}
                </span>
              </p>
            )}

            <p id="newsletter-privacy-note" className="mt-4 text-xs text-white/40">
              Iscrivendoti accetti la{" "}
              <Link
                href="/privacy"
                aria-label={getPrivacyPolicyLinkLabel("newsletter")}
                className="text-white/60 underline-offset-2 hover:underline"
              >
                Privacy Policy
              </Link>
              . {captureTrustNote} {sourceAttributionNote}{" "}
              {NEWSLETTER_ANALYTICS_TRUST_NOTE}
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
