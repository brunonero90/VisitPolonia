"use client";



import Link from "next/link";

import { motion } from "framer-motion";

import {

  Plane,

  MessageCircle,

  AlertCircle,

  Utensils,

  Calculator,

} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

import { Container } from "@/components/ui/container";

import { DemoBadge } from "@/components/ui/demo-badge";

import { BudgetCard } from "@/components/trip-designer/budget-card";

import { DayCard } from "@/components/trip-designer/day-card";

import { HotelCard } from "@/components/trip-designer/hotel-card";

import { isFeatureEnabled } from "@/config/features";

import { TripEmailCapture } from "@/components/trip-designer/trip-email-capture";
import type { GeneratedItinerary } from "@/lib/data/mock-itinerary";
import type { TripFormState } from "@/lib/data/trip-options";
import { parseOriginFromPrompt } from "@/lib/trip-email";
import {
  getPlannerResultBudgetLabel,
  getPlannerResultContactHref,
  getPlannerResultContactLabel,
  getPlannerResultFlightsHref,
  getPlannerResultFlightsLabel,
  PLANNER_RESULT_BUDGET_HREF,
} from "@/lib/planner-result-actions";

import { EASE_CINEMATIC } from "@/lib/animation";

import { cn } from "@/lib/utils";



interface ItineraryResultProps {
  itinerary: GeneratedItinerary;
  form: TripFormState;
}

export function ItineraryResult({ itinerary, form }: ItineraryResultProps) {
  const isDemo = !isFeatureEnabled("LIVE_AI");
  const origin = parseOriginFromPrompt(form.prompt);
  const flightsHref = getPlannerResultFlightsHref(origin);
  const contactHref = getPlannerResultContactHref({
    title: itinerary.title,
    destinationName: itinerary.cities[0],
  });



  return (

    <motion.div

      initial={{ opacity: 0, y: 32 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.8, ease: EASE_CINEMATIC }}

    >

      <Container className="py-12 md:py-16">

        <div className="mx-auto max-w-3xl text-center">

          <div className="flex flex-wrap items-center justify-center gap-2">

            <p className="text-sm font-medium tracking-widest text-gold uppercase">

              Il tuo itinerario

            </p>

            {isDemo && <DemoBadge />}

          </div>

          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-charcoal md:text-4xl lg:text-5xl">

            {itinerary.title}

          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">

            {itinerary.summary}

          </p>

          <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm text-muted-foreground">

            <strong className="text-charcoal">Nota:</strong> Itinerario generato

            in modalità demo. Prezzi, hotel e voli sono stime indicative —

            verifica sempre disponibilità e tariffe ufficiali prima di

            prenotare.

          </p>

          <p className="mt-2 text-sm text-muted-foreground">

            Stagione consigliata:{" "}

            <span className="font-medium text-charcoal">

              {itinerary.bestSeason}

            </span>

          </p>

        </div>



        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          <BudgetCard budget={itinerary.budget} />



          <div className="rounded-2xl border border-border bg-white p-6 shadow-premium">

            <p className="text-sm font-medium tracking-widest text-gold uppercase">

              Aeroporti consigliati

            </p>

            <ul className="mt-4 space-y-4">

              {itinerary.airports.map((airport) => (

                <li

                  key={airport.airport}

                  className="flex items-center justify-between gap-4 border-b border-border pb-4 last:border-0 last:pb-0"

                >

                  <div className="flex items-center gap-3">

                    <div className="flex size-9 items-center justify-center rounded-lg bg-muted">

                      <Plane className="size-4 text-gold" />

                    </div>

                    <div>

                      <p className="text-sm font-medium text-charcoal">

                        {airport.airport}

                      </p>

                      <p className="text-xs text-muted-foreground">

                        {airport.duration}

                      </p>

                    </div>

                  </div>

                  <span className="text-sm font-medium text-gold">

                    {airport.price}

                  </span>

                </li>

              ))}

            </ul>

          </div>

        </div>



        <div className="mt-16">

          <h3 className="font-heading text-2xl font-semibold text-charcoal md:text-3xl">

            Giorno per giorno

          </h3>

          <p className="mt-2 text-muted-foreground">

            Un percorso ottimizzato tra {itinerary.cities.join(", ")}.

          </p>

          <div className="mt-8 space-y-5">

            {itinerary.days.map((day, i) => (

              <DayCard key={day.day} day={day} index={i} />

            ))}

          </div>

        </div>



        <div className="mt-16">

          <h3 className="font-heading text-2xl font-semibold text-charcoal md:text-3xl">

            Hotel consigliati

          </h3>

          <p className="mt-2 text-muted-foreground">

            Selezionati per posizione, comfort e rapporto qualità-prezzo —

            esempi editoriali, non disponibilità verificata.

          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {itinerary.hotels.map((hotel) => (

              <HotelCard key={hotel.id} hotel={hotel} />

            ))}

          </div>

        </div>



        <div className="mt-16 grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border border-border bg-white p-6 shadow-premium">

            <div className="flex items-center gap-2">

              <Utensils className="size-5 text-gold" />

              <h3 className="font-heading text-xl font-semibold text-charcoal">

                Da mangiare assolutamente

              </h3>

            </div>

            <ul className="mt-4 space-y-3">

              {itinerary.foodRecommendations.map((item) => (

                <li

                  key={item}

                  className="flex gap-2 text-sm leading-relaxed text-muted-foreground"

                >

                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />

                  {item}

                </li>

              ))}

            </ul>

          </div>



          <div className="rounded-2xl border border-border bg-white p-6 shadow-premium">

            <div className="flex items-center gap-2">

              <AlertCircle className="size-5 text-polish-red" />

              <h3 className="font-heading text-xl font-semibold text-charcoal">

                Cosa evitare

              </h3>

            </div>

            <ul className="mt-4 space-y-3">

              {itinerary.thingsToAvoid.map((item) => (

                <li

                  key={item}

                  className="flex gap-2 text-sm leading-relaxed text-muted-foreground"

                >

                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-polish-red/60" />

                  {item}

                </li>

              ))}

            </ul>

          </div>

        </div>



        <TripEmailCapture
          destinationSlug={itinerary.primaryDestinationSlug}
          days={itinerary.duration}
          title={itinerary.title}
          summary={itinerary.summary}
          origin={origin}
        />



        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

          <Link

            href={flightsHref}
            aria-label={getPlannerResultFlightsLabel(origin)}

            className={cn(

              buttonVariants({ variant: "outline", size: "lg" }),

              "h-12 rounded-full px-8"

            )}

          >

            <Plane className="size-4" />

            Cerca voli

          </Link>

          <Link

            href={PLANNER_RESULT_BUDGET_HREF}
            aria-label={getPlannerResultBudgetLabel()}

            className={cn(

              buttonVariants({ variant: "outline", size: "lg" }),

              "h-12 rounded-full px-8"

            )}

          >

            <Calculator className="size-4" />

            Calcola budget

          </Link>

          <Link

            href={contactHref}
            aria-label={getPlannerResultContactLabel(itinerary.title)}

            className={cn(

              buttonVariants({ size: "lg" }),

              "h-12 rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"

            )}

          >

            <MessageCircle className="size-4" />

            Scrivici per consigli

          </Link>

        </div>

      </Container>

    </motion.div>

  );

}

