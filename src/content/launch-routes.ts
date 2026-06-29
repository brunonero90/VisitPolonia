import type { ItalianCityId, PolishDestinationId } from "@/content/flight-routes";
import {
  getRouteById,
  ITALIAN_CITIES,
  POLISH_DESTINATIONS,
} from "@/content/flight-routes";
import type { FlightRoute } from "@/content/flight-routes";

/** Full Italian city × Polish destination matrix (8 × 6 = 48 routes) */
export const LAUNCH_ROUTES = ITALIAN_CITIES.flatMap((origin) =>
  POLISH_DESTINATIONS.map((dest) => ({
    origin: origin.id,
    destination: dest.id,
  }))
) satisfies ReadonlyArray<{
  origin: ItalianCityId;
  destination: PolishDestinationId;
}>;

export type LaunchRouteSlug = (typeof LAUNCH_ROUTES)[number];

export function isLaunchRoute(origin: string, destination: string): boolean {
  return LAUNCH_ROUTES.some(
    (r) => r.origin === origin && r.destination === destination
  );
}

export function getRoutePagePath(
  origin: ItalianCityId,
  destination: PolishDestinationId
): string {
  return `/voli/${origin}/${destination}`;
}

export function getLaunchRoute(
  origin: string,
  destination: string
): FlightRoute | null {
  if (!isLaunchRoute(origin, destination)) return null;
  return getRouteById(`${origin}-${destination}`) ?? null;
}

/** Destination guide slug for Polish airport cities */
export function getGuideSlugForDestination(
  destinationId: PolishDestinationId
): string {
  const map: Record<PolishDestinationId, string> = {
    krakow: "krakow",
    warsaw: "warsaw",
    gdansk: "gdansk",
    wroclaw: "wroclaw",
    poznan: "poznan",
    katowice: "krakow",
  };
  return map[destinationId];
}

/** Guide card title for route landing pages */
export function getGuideCardTitle(
  destinationId: PolishDestinationId,
  destinationName: string
): string {
  if (destinationId === "katowice") return "Guida a Cracovia (da KTW)";
  return `Guida a ${destinationName}`;
}
