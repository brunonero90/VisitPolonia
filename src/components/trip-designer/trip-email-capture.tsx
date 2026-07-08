"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Plane, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DemoBadge } from "@/components/ui/demo-badge";
import { isFeatureEnabled } from "@/config/features";
import type { ItalianCityId } from "@/lib/data/flight-routes";
import { getTripVoliPath } from "@/lib/trip-email";
import { trackTripEmailSubmit } from "@/lib/analytics";
import { getEmailCaptureTrustNote } from "@/lib/email-capture-trust";
import { getEmailSourceAttributionNote } from "@/lib/email-source-attribution";
import { getEmailSubmitLabel } from "@/lib/form-conversion";
import { getFormErrorPrivacyNote } from "@/lib/form-error-privacy";
import { getFormLiveStatus } from "@/lib/form-status";
import { getPrivacyPolicyLinkLabel } from "@/lib/privacy-wayfinding";
import { cn } from "@/lib/utils";

interface TripEmailCaptureProps {
  destinationSlug: string;
  days: number;
  title: string;
  summary: string;
  origin?: ItalianCityId;
}

export function TripEmailCapture({
  destinationSlug,
  days,
  title,
  summary,
  origin,
}: TripEmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [emailLoading, setEmailLoading] = useState(false);
  const [successVoliPath, setSuccessVoliPath] = useState<string | null>(null);
  const isLiveNewsletter = isFeatureEnabled("LIVE_NEWSLETTER");

  const voliPath = getTripVoliPath(destinationSlug, origin);
  const emailDescription = emailError
    ? "trip-email-help trip-email-error"
    : "trip-email-help";
  const captureTrustNote = getEmailCaptureTrustNote({
    flow: "trip",
    isLive: isLiveNewsletter,
  });
  const sourceAttributionNote = getEmailSourceAttributionNote("trip");
  const successMessage = isLiveNewsletter
    ? "Richiesta inviata. Controlla la tua inbox per il riepilogo."
    : "Richiesta registrata in modalitĂ  demo. Con Brevo configurato riceverai il riepilogo via email.";
  const liveStatus = getFormLiveStatus({
    isSubmitting: emailLoading,
    isSuccess: emailSent,
    hasError: Boolean(emailError),
    loadingMessage: "Invio riepilogo itinerario in corso.",
    successMessage,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    setEmailLoading(true);

    try {
      const response = await fetch("/api/trip-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          destination: destinationSlug,
          days,
          title,
          summary,
          origin,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setEmailError(data.error ?? "Invio non riuscito. Riprova.");
        return;
      }

      trackTripEmailSubmit(destinationSlug);
      setSuccessVoliPath(data.voliUrl ?? voliPath);
      setEmailSent(true);
    } catch {
      setEmailError("Errore di connessione. Riprova tra poco.");
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <div
      className="mt-16 rounded-2xl border border-border bg-white p-6 shadow-premium md:p-8"
      aria-labelledby="trip-email-heading"
      aria-describedby="trip-email-help"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Mail className="size-5 text-gold" aria-hidden />
        <h3
          id="trip-email-heading"
          className="font-heading text-xl font-semibold text-charcoal"
        >
          Ricevi un riepilogo del piano
        </h3>
        {!isLiveNewsletter && <DemoBadge />}
      </div>
      <p
        id="trip-email-help"
        className="mt-2 text-sm leading-relaxed text-muted-foreground"
      >
        Ti inviamo titolo, durata, link alla guida e aggiornamenti utili su
        VisitPolonia. Nessun prezzo garantito e nessuna promessa di offerte
        esclusive.
      </p>

      {emailSent ? (
        <div className="mt-6 space-y-4">
          <p className="text-sm font-medium text-charcoal" role="status">
            {isLiveNewsletter
              ? "Richiesta inviata. Controlla la tua inbox per il riepilogo."
              : "Richiesta registrata in modalità demo. Con Brevo configurato riceverai il riepilogo via email."}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/destinations/${destinationSlug}`}
              aria-label={`Apri la guida alla destinazione ${destinationSlug}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex rounded-full"
              )}
            >
              <MapPin className="size-4" aria-hidden />
              Guida alla destinazione
            </Link>
            {successVoliPath && (
              <Link
                href={successVoliPath}
                aria-label="Vedi voli collegati a questo itinerario"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "inline-flex rounded-full bg-gold text-charcoal hover:bg-gold/90"
                )}
              >
                <Plane className="size-4" aria-hidden />
                Vedi voli per questa rotta
              </Link>
            )}
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          aria-labelledby="trip-email-heading"
          aria-describedby="trip-email-help"
          className="mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <Input
            id="trip-email"
            type="email"
            placeholder="La tua email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11 flex-1 rounded-full"
            aria-label="Email per ricevere il riepilogo dell'itinerario"
            aria-invalid={emailError ? "true" : "false"}
            aria-describedby={emailDescription}
          />
          <button
            type="submit"
            disabled={emailLoading}
            aria-busy={emailLoading}
            aria-label={getEmailSubmitLabel({
              email,
              isSubmitting: emailLoading,
              action: "Invio riepilogo itinerario",
              emptyLabel: "Inserisci email per ricevere il riepilogo",
            })}
            className={cn(
              buttonVariants({ size: "lg" }),
              "inline-flex rounded-full bg-charcoal text-white hover:bg-charcoal/90"
            )}
          >
            <Send className="size-4" aria-hidden />
            {emailLoading ? "Invio..." : "Invia l'itinerario via email"}
          </button>
        </form>
      )}

      {!emailSent && (
        <p className="sr-only" role="status" aria-live="polite">
          {liveStatus}
        </p>
      )}

      {emailError && (
        <p id="trip-email-error" className="mt-2 text-sm text-polish-red" role="alert">
          {emailError}
          <span className="mt-1 block text-muted-foreground">
            {getFormErrorPrivacyNote("trip")}
          </span>
        </p>
      )}

      <p className="mt-3 text-xs text-muted-foreground">
        Iscrivendoti accetti la{" "}
        <Link
          href="/privacy"
          aria-label={getPrivacyPolicyLinkLabel("trip")}
          className="underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        . {captureTrustNote} {sourceAttributionNote}
      </p>
    </div>
  );
}
