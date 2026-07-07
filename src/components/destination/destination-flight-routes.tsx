import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import {
  getBestDepartureCitiesForDestination,
  PRICE_DISCLAIMER,
} from "@/lib/data/flight-routes";
import {
  getRoutePagePath,
  isLaunchRoute,
} from "@/lib/data/launch-routes";
import type { DestinationGuide } from "@/lib/data/destination-guides";
import { getDestinationRouteCardLabel } from "@/lib/destination-wayfinding";
import { cn } from "@/lib/utils";

interface DestinationFlightRoutesProps {
  guide: DestinationGuide;
}

export function DestinationFlightRoutes({ guide }: DestinationFlightRoutesProps) {
  const routes = getBestDepartureCitiesForDestination(guide.slug, 5);

  return (
    <section
      className="border-y border-border bg-cream py-16 md:py-20"
      aria-labelledby="flights-heading"
    >
      <Container>
        <h2
          id="flights-heading"
          className="font-heading text-3xl font-semibold text-charcoal md:text-4xl"
        >
          Voli dall&apos;Italia verso {guide.cityName}
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Le città italiane con collegamenti più convenienti verso{" "}
          {guide.flightHubLabel}. Prezzi stimati, non in tempo reale.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((route) => {
            const hasRoutePage = isLaunchRoute(
              route.originId,
              route.destinationId
            );
            const href = hasRoutePage
              ? getRoutePagePath(route.originId, route.destinationId)
              : `/flights?from=${route.originId}`;

            return (
              <Link
                key={route.id}
                href={href}
                className="group rounded-2xl border border-border bg-white p-5 shadow-premium transition-all hover:border-gold/40 hover:shadow-premium-lg"
                aria-label={getDestinationRouteCardLabel(route)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Da</p>
                    <p className="font-heading text-lg font-semibold text-charcoal">
                      {route.originName}
                    </p>
                  </div>
                  <p className="font-heading text-xl font-semibold text-gold">
                    {route.priceFrom}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span>{route.duration}</span>
                  <span>·</span>
                  <span>{route.flightTypeLabel}</span>
                  <span>·</span>
                  <span>{route.airportCode}</span>
                </div>
                <p className="mt-3 flex items-center gap-1 text-xs font-medium text-charcoal opacity-0 transition-opacity group-hover:opacity-100">
                  {hasRoutePage ? "Guida rotta" : "Confronta rotte"}
                  <ArrowRight className="size-3" aria-hidden />
                </p>
              </Link>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-muted-foreground">{PRICE_DISCLAIMER}</p>

        <Link
          href="/flights"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-6 inline-flex rounded-full border-charcoal/20 hover:border-gold/50"
          )}
        >
          <Plane className="size-4" aria-hidden />
          Tutte le rotte Italia → Polonia
        </Link>
      </Container>
    </section>
  );
}
