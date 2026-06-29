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
    <div className="mt-16 rounded-2xl border border-border bg-white p-6 shadow-premium md:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <Mail className="size-5 text-gold" />
        <h3 className="font-heading text-xl font-semibold text-charcoal">
          Ricevi un riepilogo del piano
        </h3>
        {!isLiveNewsletter && <DemoBadge />}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Ti inviamo titolo, durata e link alla guida — niente promesse di offerte
        esclusive.
      </p>

      {emailSent ? (
        <div className="mt-6 space-y-4">
          <p className="text-sm font-medium text-charcoal">
            {isLiveNewsletter
              ? "Richiesta inviata. Controlla la tua inbox per il riepilogo."
              : "Richiesta registrata in modalità demo. Con Brevo configurato riceverai il riepilogo via email."}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/destinations/${destinationSlug}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex rounded-full"
              )}
            >
              <MapPin className="size-4" />
              Guida alla destinazione
            </Link>
            {successVoliPath && (
              <Link
                href={successVoliPath}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "inline-flex rounded-full bg-gold text-charcoal hover:bg-gold/90"
                )}
              >
                <Plane className="size-4" />
                Vedi voli per questa rotta
              </Link>
            )}
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <Input
            type="email"
            placeholder="La tua email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11 flex-1 rounded-full"
            aria-label="Email per ricevere il riepilogo dell'itinerario"
          />
          <button
            type="submit"
            disabled={emailLoading}
            className={cn(
              buttonVariants({ size: "lg" }),
              "inline-flex rounded-full bg-charcoal text-white hover:bg-charcoal/90"
            )}
          >
            <Send className="size-4" />
            Invia l&apos;itinerario via email
          </button>
        </form>
      )}

      {emailError && (
        <p className="mt-2 text-sm text-polish-red" role="alert">
          {emailError}
        </p>
      )}

      <p className="mt-3 text-xs text-muted-foreground">
        Iscrivendoti accetti la{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        . Puoi disiscriverti in qualsiasi momento.
      </p>
    </div>
  );
}
