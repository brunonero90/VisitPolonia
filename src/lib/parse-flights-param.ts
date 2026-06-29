import type { ItalianCityId } from "@/lib/data/flight-routes";

const ITALIAN_CITY_IDS: ItalianCityId[] = [
  "milano",
  "roma",
  "napoli",
  "bari",
  "catania",
  "bologna",
  "venezia",
  "palermo",
];

export function isItalianCityId(value: string): value is ItalianCityId {
  return ITALIAN_CITY_IDS.includes(value as ItalianCityId);
}

export function parseFlightsCityParam(
  from: string | undefined
): ItalianCityId | null {
  if (from && isItalianCityId(from)) return from;
  return null;
}
