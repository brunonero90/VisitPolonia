"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, Mail, Plane, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DemoBadge } from "@/components/ui/demo-badge";
import { isFeatureEnabled } from "@/config/features";
import { DepartureSelector } from "@/components/flights/departure-selector";
import {
  getRouteById,
  POLISH_DESTINATIONS,
  type ItalianCityId,
  type PolishDestinationId,
} from "@/lib/data/flight-routes";
import {
  getGuideSlugForDestination,
  getRoutePagePath,
} from "@/lib/data/launch-routes";
import {
  BUDGET_DISCLAIMER,
  TRAVEL_STYLES,
  estimateBudget,
  formatEuroRange,
  type TravelStyle,
} from "@/lib/budget-estimate";
import { cn } from "@/lib/utils";
import { trackBudgetEmailSubmit } from "@/lib/analytics";

export function BudgetCalculator() {
  const [origin, setOrigin] = useState<ItalianCityId>("milano");
  const [destination, setDestination] = useState<PolishDestinationId>("krakow");
  const [days, setDays] = useState(4);
  const [style, setStyle] = useState<TravelStyle>("medio");
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [emailLoading, setEmailLoading] = useState(false);
  const isLiveNewsletter = isFeatureEnabled("LIVE_NEWSLETTER");

  const route = useMemo(
    () => getRouteById(`${origin}-${destination}`),
    [origin, destination]
  );

  const estimate = useMemo(
    () => (route ? estimateBudget(route, days, style) : null),
    [route, days, style]
  );

  const voliHref = getRoutePagePath(origin, destination);
  const guideSlug = getGuideSlugForDestination(destination);
  const destName =
    POLISH_DESTINATIONS.find((d) => d.id === destination)?.name ?? destination;

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!estimate || !route) return;

    setEmailError("");
    setEmailLoading(true);

    try {
      const response = await fetch("/api/budget-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          origin,
          destination,
          days: estimate.days,
          style,
          totalMin: estimate.totalMin,
          totalMax: estimate.totalMax,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setEmailError(data.error ?? "Invio non riuscito. Riprova.");
        return;
      }

      trackBudgetEmailSubmit(origin, destination);
      setEmailSent(true);
    } catch {
      setEmailError("Errore di connessione. Riprova tra poco.");
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-3xl border border-border bg-white p-6 shadow-premium md:p-8">
        <div className="mb-8 flex items-center gap-3">
          <Calculator className="size-6 text-gold" />
          <h2 className="font-heading text-xl font-semibold text-charcoal">
            Calcola la stima
          </h2>
        </div>

        <DepartureSelector selected={origin} onChange={setOrigin} />

        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            Destinazione in Polonia
          </p>
          <div
            className="flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Destinazione"
          >
            {POLISH_DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                role="radio"
                aria-checked={destination === dest.id}
                onClick={() => setDestination(dest.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  destination === dest.id
                    ? "border-charcoal bg-charcoal text-white"
                    : "border-border bg-white text-muted-foreground hover:border-gold/40"
                )}
              >
                {dest.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <label
            htmlFor="trip-days"
            className="mb-3 block text-sm font-medium text-muted-foreground"
          >
            Durata del viaggio: {days} giorni
          </label>
          <input
            id="trip-days"
            type="range"
            min={2}
            max={14}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full accent-gold"
          />
          <div className="mt-1 flex justify-between text-xs text-muted-foreground">
            <span>2 giorni</span>
            <span>14 giorni</span>
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            Stile di viaggio
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {TRAVEL_STYLES.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setStyle(tier.id)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-colors",
                  style === tier.id
                    ? "border-gold bg-gold/10"
                    : "border-border hover:border-gold/30"
                )}
              >
                <p className="font-medium text-charcoal">{tier.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {tier.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {estimate && route && (
        <div className="mt-8 rounded-3xl border border-gold/30 bg-gold/5 p-6 md:p-8">
          <p className="text-sm font-medium tracking-widest text-gold uppercase">
            Stima per {route.originName} → {destName}
          </p>
          <p className="mt-4 font-heading text-4xl font-semibold text-charcoal">
            {formatEuroRange(estimate.totalMin, estimate.totalMax)}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            per {estimate.days} giorni · stile{" "}
            {TRAVEL_STYLES.find((t) => t.id === style)?.label.toLowerCase()}
          </p>

          <dl className="mt-6 space-y-3 border-t border-gold/20 pt-6 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Volo (andata)</dt>
              <dd className="font-medium text-charcoal">
                {formatEuroRange(estimate.flightMin, estimate.flightMax)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">
                Soggiorno ({estimate.days} gg)
              </dt>
              <dd className="font-medium text-charcoal">
                {formatEuroRange(estimate.dailyMin, estimate.dailyMax)}
              </dd>
            </div>
          </dl>

          <p className="mt-6 rounded-xl bg-white/60 p-4 text-xs leading-relaxed text-muted-foreground">
            {BUDGET_DISCLAIMER}
          </p>

          <div className="mt-6 rounded-2xl border border-border bg-white p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Mail className="size-4 text-gold" />
              <p className="font-medium text-charcoal">
                Ricevi un riepilogo della stima
              </p>
              {!isLiveNewsletter && <DemoBadge />}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Ti inviamo i parametri del calcolo e il link alla rotta — niente
              promesse di offerte esclusive.
            </p>

            {emailSent ? (
              <p className="mt-4 text-sm font-medium text-charcoal">
                {isLiveNewsletter
                  ? "Richiesta inviata. Controlla la tua inbox per il riepilogo."
                  : "Richiesta registrata in modalità demo. Con Brevo configurato riceverai il riepilogo via email."}
              </p>
            ) : (
              <form
                onSubmit={handleEmailSubmit}
                className="mt-4 flex flex-col gap-3 sm:flex-row"
              >
                <Input
                  type="email"
                  placeholder="La tua email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 flex-1 rounded-full"
                  aria-label="Email per ricevere il riepilogo della stima"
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
                  Invia la stima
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

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={voliHref}
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex rounded-full bg-gold text-charcoal hover:bg-gold/90"
              )}
            >
              <Plane className="size-4" />
              Vedi voli da {route.originName} a {destName}
            </Link>
            <Link
              href={`/destinations/${guideSlug}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex rounded-full"
              )}
            >
              Guida a {destName}
            </Link>
          </div>
        </div>
      )}

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Non sai quale paese scegliere?{" "}
        <Link
          href="/confronta"
          className="font-medium text-charcoal underline-offset-2 hover:underline"
        >
          Confronta destinazioni
        </Link>
      </p>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <Link
          href="/confronta/polonia-vs-croazia"
          className="underline-offset-2 hover:underline"
        >
          Croazia
        </Link>
        <span className="mx-2 text-muted-foreground/60">·</span>
        <Link
          href="/confronta/polonia-vs-praga"
          className="underline-offset-2 hover:underline"
        >
          Praga
        </Link>
        <span className="mx-2 text-muted-foreground/60">·</span>
        <Link
          href="/confronta/polonia-vs-budapest"
          className="underline-offset-2 hover:underline"
        >
          Budapest
        </Link>
      </p>
    </div>
  );
}
