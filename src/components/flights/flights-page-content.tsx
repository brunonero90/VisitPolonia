"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  ExternalLink,
  MapPinned,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { DepartureSelector } from "@/components/flights/departure-selector";
import { RouteCard } from "@/components/flights/route-card";
import { RouteDetailDrawer } from "@/components/flights/route-detail-drawer";
import { FlightComparisonTable } from "@/components/flights/flight-comparison-table";
import {
  getRoutesFromCity,
  getItalianCity,
  PRICE_DISCLAIMER,
  type FlightRoute,
  type ItalianCityId,
} from "@/lib/data/flight-routes";
import { buttonVariants } from "@/components/ui/button";
import { DemoBadge } from "@/components/ui/demo-badge";
import { isFeatureEnabled } from "@/config/features";
import {
  SEARCH_RESULTS_TRUST_CUES,
  SEARCH_RESULTS_TRUST_HEADING,
  getSearchResultsTrustSummary,
} from "@/lib/search-discovery";
import { cn } from "@/lib/utils";

interface FlightsPageContentProps {
  initialCity?: ItalianCityId;
}

const searchResultsTrustIcons = {
  estimate: ShieldCheck,
  partner: ExternalLink,
  "next-step": MapPinned,
} as const;

export function FlightsPageContent({ initialCity = "milano" }: FlightsPageContentProps) {
  const [userCity, setUserCity] = useState<ItalianCityId | null>(null);
  const selectedCity = userCity ?? initialCity;
  const [detailRoute, setDetailRoute] = useState<FlightRoute | null>(null);
  const isDemo = !isFeatureEnabled("LIVE_FLIGHTS");

  const routes = useMemo(
    () => getRoutesFromCity(selectedCity),
    [selectedCity]
  );

  const city = getItalianCity(selectedCity);
  const searchResultsTrustSummary = getSearchResultsTrustSummary({
    originName: city.name,
    routeCount: routes.length,
  });
  const cheapestRoute = routes[0];
  const weekendIdeas = routes.slice(0, 3).map((r) => ({
    label: `${r.destinationName}: ${r.bestWeekend.label}`,
    price: r.bestWeekend.priceFrom,
    note: r.bestWeekend.note,
  }));

  return (
    <>
      <section className="border-b border-border bg-white py-12 md:py-16">
        <Container>
          {isDemo && (
            <div className="mb-6 flex justify-center">
              <DemoBadge />
            </div>
          )}
          <DepartureSelector
            selected={selectedCity}
            onChange={setUserCity}
          />
          <div
            className="mt-6 border-y border-border/70 py-4"
            aria-labelledby="search-results-trust-title"
            aria-describedby="search-results-trust-summary"
          >
            <div className="grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:items-center">
              <div>
                <p
                  id="search-results-trust-title"
                  className="text-sm font-medium text-charcoal"
                >
                  {SEARCH_RESULTS_TRUST_HEADING}
                </p>
                <p
                  id="search-results-trust-summary"
                  className="mt-1 text-xs leading-relaxed text-muted-foreground"
                >
                  {searchResultsTrustSummary}
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-3">
                {SEARCH_RESULTS_TRUST_CUES.map((cue) => {
                  const Icon = searchResultsTrustIcons[cue.id];

                  return (
                    <li key={cue.id} className="flex gap-2 text-xs">
                      <Icon
                        className="mt-0.5 size-4 shrink-0 text-gold"
                        aria-hidden
                      />
                      <span>
                        <span className="block font-medium text-charcoal">
                          {cue.label}
                        </span>
                        <span className="mt-0.5 block leading-relaxed text-muted-foreground">
                          {cue.description}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCity}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-10"
            >
              <FlightComparisonTable
                routes={routes}
                onSelectRoute={setDetailRoute}
              />
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium tracking-widest text-gold uppercase">
                Destinazioni da {city.name}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-charcoal md:text-4xl">
                Scegli dove atterrare
              </h2>
            </div>
            {cheapestRoute && (
              <div className="flex items-center gap-3 rounded-2xl border border-gold/30 bg-gold/5 px-5 py-3">
                <TrendingDown className="size-5 text-gold" />
                <div>
                  <p className="text-xs text-muted-foreground">Più economico</p>
                  <p className="font-medium text-charcoal">
                    {cheapestRoute.destinationName}{" "}
                    <span className="text-gold">{cheapestRoute.priceFrom}</span>
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {routes.map((route, i) => (
              <RouteCard
                key={route.id}
                route={route}
                index={i}
                onOpenDetail={setDetailRoute}
              />
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            {PRICE_DISCLAIMER}
          </p>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            <Link
              href="/strumenti/budget-viaggio-polonia"
              className="font-medium text-charcoal underline-offset-2 hover:underline"
            >
              Stima il budget del viaggio in Polonia
            </Link>
            <span className="mx-2 text-muted-foreground/60">·</span>
            <Link
              href="/confronta"
              className="font-medium text-charcoal underline-offset-2 hover:underline"
            >
              Confronta destinazioni
            </Link>
          </p>
        </Container>
      </section>

      <section className="border-y border-border bg-charcoal py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-medium tracking-widest text-gold uppercase">
                Mesi più convenienti
              </p>
              <h2 className="mt-2 font-heading text-2xl font-semibold md:text-3xl">
                Quando conviene volare in Polonia?
              </h2>
              <p className="mt-4 leading-relaxed text-white/75">
                Gennaio, febbraio e novembre offrono di solito le tariffe più
                basse dall&apos;Italia. Evita agosto e i ponti estivi se cerchi
                il massimo risparmio. I mercatini di Natale (novembre–dicembre)
                costano di più ma regalano un&apos;esperienza unica.
              </p>
              <ul className="mt-6 space-y-3">
                {routes.slice(0, 4).map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between border-b border-white/10 pb-3 text-sm"
                  >
                    <span>{r.destinationName}</span>
                    <span className="font-medium text-gold">
                      {r.cheapestMonth} · {r.priceFrom}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-medium tracking-widest text-gold uppercase">
                Weekend flessibili
              </p>
              <h2 className="mt-2 font-heading text-2xl font-semibold md:text-3xl">
                Idee per un breve viaggio
              </h2>
              <div className="mt-6 space-y-4">
                {weekendIdeas.map((idea) => (
                  <div
                    key={idea.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                  >
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 size-5 shrink-0 text-gold" />
                      <div>
                        <p className="font-medium">{idea.label}</p>
                        <p className="mt-1 text-sm text-white/70">{idea.note}</p>
                        <p className="mt-2 text-sm text-gold">{idea.price}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            <article>
              <h2 className="font-heading text-2xl font-semibold text-charcoal md:text-3xl">
                Voli da Milano alla Polonia
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Milano è il hub italiano con più collegamenti low-cost verso la
                Polonia. Da Malpensa (MXP) e Orio al Serio (BGY) partono voli
                diretti per Cracovia, Varsavia, Danzica, Breslavia, Poznań e
                Katowice con Ryanair e Wizz Air. Le tariffe partono spesso da{" "}
                <strong className="font-medium text-charcoal">€29–39</strong>{" "}
                se prenoti con 6–8 settimane di anticipo e viaggi in bassa
                stagione.
              </p>
            </article>

            <article>
              <h2 className="font-heading text-2xl font-semibold text-charcoal md:text-3xl">
                Voli da Roma alla Polonia
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Da Fiumicino (FCO) e Ciampino (CIA) i collegamenti sono numerosi
                verso Cracovia e Varsavia, con opzioni dirette anche per
                Breslavia e Katowice. I prezzi medi sono leggermente superiori a
                Milano — calcola{" "}
                <strong className="font-medium text-charcoal">€39–59</strong>{" "}
                a tratta — ma restano molto competitivi rispetto ad altre
                destinazioni europee. LOT collega Roma con Varsavia in volo di
                linea.
              </p>
            </article>

            <article>
              <h2 className="font-heading text-2xl font-semibold text-charcoal md:text-3xl">
                Quando conviene volare in Polonia?
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Per risparmiare, punta su{" "}
                <strong className="font-medium text-charcoal">
                  gennaio, febbraio, marzo e novembre
                </strong>
                . I weekend di maggio e settembre offrono un ottimo equilibrio
                tra clima e prezzo. Da sud Italia (Napoli, Bari, Catania,
                Palermo) i voli diretti sono meno frequenti: considera uno scalo
                a Milano o Roma, oppure voli con coincidenza su Varsavia.
              </p>
            </article>

            <div className="rounded-3xl border border-gold/30 bg-gold/5 p-8 text-center">
              <p className="font-heading text-xl font-semibold text-charcoal">
                Hai scelto la rotta? Costruiamo l&apos;itinerario.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Il pianificatore integra stime di voli, hotel e giorno per giorno.
              </p>
              <Link
                href="/trip-designer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-6 inline-flex rounded-full bg-gold text-charcoal hover:bg-gold/90"
                )}
              >
                <Sparkles className="size-4" />
                Pianifica il viaggio
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <RouteDetailDrawer
        route={detailRoute}
        onClose={() => setDetailRoute(null)}
      />
    </>
  );
}
