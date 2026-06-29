import type { ItalianCityId, PolishDestinationId } from "@/content/flight-routes";
import { getRoutePagePath } from "@/content/launch-routes";

const PROMPT_ORIGIN: { pattern: RegExp; id: ItalianCityId }[] = [
  { pattern: /\bmilano\b/, id: "milano" },
  { pattern: /\broma\b/, id: "roma" },
  { pattern: /\bnapoli\b/, id: "napoli" },
  { pattern: /\bbologna\b/, id: "bologna" },
  { pattern: /\bvenezia\b/, id: "venezia" },
  { pattern: /\bbari\b/, id: "bari" },
  { pattern: /\bcatania\b/, id: "catania" },
  { pattern: /\bpalermo\b/, id: "palermo" },
];

export function parseOriginFromPrompt(prompt: string): ItalianCityId | undefined {
  const p = prompt.toLowerCase();
  return PROMPT_ORIGIN.find(({ pattern }) => pattern.test(p))?.id;
}

/** Map guide slug to nearest flight hub for /voli links */
export function guideSlugToFlightDestination(
  slug: string
): PolishDestinationId {
  const map: Record<string, PolishDestinationId> = {
    krakow: "krakow",
    warsaw: "warsaw",
    gdansk: "gdansk",
    wroclaw: "wroclaw",
    poznan: "poznan",
    zakopane: "krakow",
  };
  return map[slug] ?? "krakow";
}

export function getTripVoliPath(
  destinationSlug: string,
  origin?: ItalianCityId
): string | null {
  if (!origin) return null;
  const flightDest = guideSlugToFlightDestination(destinationSlug);
  return getRoutePagePath(origin, flightDest);
}
