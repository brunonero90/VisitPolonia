import Image from "next/image";
import Link from "next/link";
import { Calculator, Clock, Compass, MapPin, Plane } from "lucide-react";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { PriceCalendar } from "@/components/flights/price-calendar";
import { SkyscannerAffiliateLink } from "@/components/flights/skyscanner-affiliate-link";
import { buttonVariants } from "@/components/ui/button";
import { isFeatureEnabled } from "@/config/features";
import {
  buildTripDesignerUrl,
  PRICE_DISCLAIMER,
  type FlightRoute,
} from "@/lib/data/flight-routes";
import {
  getGuideSlugForDestination,
  getGuideCardTitle,
  getRoutePagePath,
} from "@/lib/data/launch-routes";
import { getPolandImage, getImageAlt, IMAGE_BLUR } from "@/lib/data/images";
import { getRouteEditorial } from "@/content/route-editorial";
import {
  getMobileRouteActionsLabel,
  getMobileRoutePlannerLabel,
} from "@/lib/mobile-route-actions";
import { ROUTE_CONFIDENCE_NOTE } from "@/lib/route-confidence";
import { getAffiliateCompactDisclosure } from "@/lib/affiliate-trust";
import { cn } from "@/lib/utils";

interface RouteLandingPageProps {
  route: FlightRoute;
}

export function RouteLandingPage({ route }: RouteLandingPageProps) {
  const isDemo = !isFeatureEnabled("LIVE_FLIGHTS");
  const guideSlug = getGuideSlugForDestination(route.destinationId);
  const pagePath = getRoutePagePath(route.originId, route.destinationId);
  const editorial = getRouteEditorial(route.id);
  const mobileRouteActionsLabel = getMobileRouteActionsLabel({
    originName: route.originName,
    destinationName: route.destinationName,
  });
  const mobilePlannerLabel = getMobileRoutePlannerLabel({
    originName: route.originName,
    destinationName: route.destinationName,
  });
  const mobileAffiliateDisclosure = getAffiliateCompactDisclosure("Skyscanner");

  return (
    <div className="bg-cream">
      <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-charcoal sm:min-h-[45vh]">
        <Image
          src={getPolandImage(route.imageKey, 1920, 90)}
          alt={getImageAlt(route.imageKey, route.destinationName)}
          fill
          priority
          placeholder="blur"
          blurDataURL={IMAGE_BLUR}
          className="object-cover opacity-60"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />

        <Container className="relative z-10 pb-12 pt-32 md:pb-16">
          <div className="flex flex-wrap items-center gap-3 text-gold">
            <Plane className="size-5" aria-hidden />
            <span className="text-sm font-medium tracking-widest uppercase">
              Voli {route.originName} - {route.destinationName}
            </span>
            {isDemo && (
              <DemoBadge className="border-amber-400/40 bg-amber-400/10 text-amber-200" />
            )}
          </div>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Voli da {route.originName} a {route.destinationName} - prezzi e
            consigli
          </h1>
          {editorial?.emotionalSubtitle && (
            <p className="mt-3 max-w-2xl font-heading text-xl font-medium leading-snug text-gold/95 md:text-2xl">
              {editorial.emotionalSubtitle}
            </p>
          )}
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Stime di prezzo, mesi migliori e consigli pratici per volare da{" "}
            {route.originName} verso {route.destinationName} ({route.airportCode}
            ). Nessuna prenotazione diretta su VisitPolonia: confronta su
            Skyscanner quando sei pronto.
          </p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-heading text-2xl font-semibold text-gold">
            <span>{route.priceFrom}</span>
            <span className="text-base font-normal text-white/70">
              - {route.duration} - {route.flightTypeLabel}
            </span>
          </p>
          <div
            className="mt-5 flex flex-col gap-3 sm:hidden"
            aria-label={mobileRouteActionsLabel}
          >
            <SkyscannerAffiliateLink
              route={route}
              page={pagePath}
              variant="gold"
              showDisclaimer={false}
            />
            <Link
              href={buildTripDesignerUrl(route)}
              aria-label={mobilePlannerLabel}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full rounded-full border-white/30 bg-white/10 text-white hover:bg-white/15"
              )}
            >
              <Compass className="size-4" aria-hidden />
              Crea itinerario
            </Link>
            <p className="text-center text-xs leading-relaxed text-white/70">
              {mobileAffiliateDisclosure}
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-12 md:py-16">
        <Container>
          {editorial?.whyThisRoute && (
            <div className="mb-10 max-w-3xl border-l-2 border-gold/40 pl-6">
              <h2 className="font-heading text-xl font-semibold text-charcoal md:text-2xl">
                Perché questa rotta
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {editorial.whyThisRoute}
              </p>
            </div>
          )}
          <dl className="mb-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-cream p-3 sm:rounded-2xl sm:p-4">
              <dt className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Prezzo stimato
              </dt>
              <dd className="mt-2 break-words font-heading text-lg font-semibold text-charcoal sm:text-xl">
                {route.priceFrom}
              </dd>
            </div>
            <div className="rounded-xl border border-border bg-cream p-3 sm:rounded-2xl sm:p-4">
              <dt className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Durata
              </dt>
              <dd className="mt-2 break-words font-heading text-lg font-semibold text-charcoal sm:text-xl">
                {route.duration}
              </dd>
            </div>
            <div className="rounded-xl border border-border bg-cream p-3 sm:rounded-2xl sm:p-4">
              <dt className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Tipo
              </dt>
              <dd className="mt-2 break-words font-heading text-lg font-semibold text-charcoal sm:text-xl">
                {route.flightTypeLabel}
              </dd>
            </div>
            <div className="rounded-xl border border-gold/30 bg-gold/5 p-3 sm:rounded-2xl sm:p-4">
              <dt className="text-xs font-medium tracking-widest text-gold uppercase">
                Mese migliore
              </dt>
              <dd className="mt-2 break-words font-heading text-lg font-semibold text-charcoal sm:text-xl">
                {route.cheapestMonth}
              </dd>
            </div>
          </dl>

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-charcoal md:text-3xl">
                Quando conviene volare
              </h2>
              <p className="mt-3 text-muted-foreground">
                Calendario indicativo dei prezzi medi per questa rotta. I valori
                sono stime editoriali basate su stagionalita tipica.
                {` ${ROUTE_CONFIDENCE_NOTE}`}
              </p>
              <div className="mt-8">
                <PriceCalendar months={route.priceCalendar} />
              </div>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                {PRICE_DISCLAIMER}
              </p>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-cream p-6">
                <h3 className="font-heading text-lg font-semibold text-charcoal">
                  Compagnie frequenti
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {route.airlines.map((airline) => (
                    <span
                      key={airline}
                      className="rounded-md bg-white px-3 py-1 text-sm text-muted-foreground shadow-sm"
                    >
                      {airline}
                    </span>
                  ))}
                </div>
                <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="size-4 text-gold" aria-hidden />
                  Durata stimata: {route.duration}
                </p>
              </div>

              <div className="rounded-2xl border border-gold/30 bg-gold/5 p-6">
                <p className="text-xs font-medium tracking-widest text-gold uppercase">
                  Weekend consigliato
                </p>
                <p className="mt-2 font-heading text-xl font-semibold text-charcoal">
                  {route.bestWeekend.label}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {route.bestWeekend.note}
                </p>
                <p className="mt-2 text-sm font-medium text-charcoal">
                  Stima: {route.bestWeekend.priceFrom}
                </p>
              </div>

              <SkyscannerAffiliateLink
                route={route}
                page={pagePath}
                variant="gold"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <h2 className="font-heading text-2xl font-semibold text-charcoal md:text-3xl">
            All&apos;arrivo a {route.destinationName}
          </h2>
          <ul className="mt-6 space-y-3">
            {route.airportTips.map((tip) => (
              <li
                key={tip}
                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                {tip}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">{route.baggageNote}</p>
          {route.destinationId === "katowice" && (
            <p className="mt-4 text-sm text-muted-foreground">
              La guida collegata è quella di Cracovia: l&apos;aeroporto di
              Katowice (KTW) è spesso usato come alternativa economica per il
              sud della Polonia, con collegamenti bus verso Cracovia in circa
              1h30.
            </p>
          )}
        </Container>
      </section>

      <section className="border-t border-border bg-charcoal py-12 text-white md:py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            <Link
              href={`/destinations/${guideSlug}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-auto min-w-0 flex-col items-start gap-2 whitespace-normal rounded-2xl border-white/20 bg-white/5 p-6 text-left text-white hover:bg-white/10"
              )}
            >
              <MapPin className="size-5 text-gold" aria-hidden />
              <span className="font-heading text-lg font-semibold">
                {getGuideCardTitle(route.destinationId, route.destinationName)}
              </span>
              <span className="text-sm text-white/70">
                Itinerari, quartieri, cibo e attrazioni in italiano
              </span>
            </Link>
            <Link
              href="/strumenti/budget-viaggio-polonia"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-auto min-w-0 flex-col items-start gap-2 whitespace-normal rounded-2xl border-white/20 bg-white/5 p-6 text-left text-white hover:bg-white/10"
              )}
            >
              <Calculator className="size-5 text-gold" aria-hidden />
              <span className="font-heading text-lg font-semibold">
                Calcola il budget
              </span>
              <span className="text-sm text-white/70">
                Stima volo + soggiorno prima di scegliere le date
              </span>
            </Link>
            <Link
              href={buildTripDesignerUrl(route)}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-auto min-w-0 flex-col items-start gap-2 whitespace-normal rounded-2xl bg-gold p-6 text-left text-charcoal hover:bg-gold/90"
              )}
            >
              <Compass className="size-5" aria-hidden />
              <span className="font-heading text-lg font-semibold">
                Pianifica il viaggio
              </span>
              <span className="text-sm text-charcoal/80">
                Genera un itinerario di esempio con questa rotta
              </span>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
