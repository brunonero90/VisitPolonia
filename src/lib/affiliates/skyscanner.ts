import { skyscannerAffiliate } from "@/config/affiliates";
import type {
  FlightRoute,
  ItalianCityId,
  PolishDestinationId,
} from "@/content/flight-routes";

/** Skyscanner city/airport slugs for deep links */
const SKYSCANNER_ORIGIN: Record<ItalianCityId, string> = {
  milano: "mila",
  roma: "rome",
  napoli: "napl",
  bari: "bari",
  catania: "ctan",
  bologna: "bolo",
  venezia: "vene",
  palermo: "pale",
};

const SKYSCANNER_DESTINATION: Record<PolishDestinationId, string> = {
  krakow: "krak",
  warsaw: "wars",
  gdansk: "gdan",
  wroclaw: "wroc",
  poznan: "pozn",
  katowice: "kato",
};

function formatSkyscannerDate(date: Date): string {
  const year = date.getFullYear().toString().slice(2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function defaultOutboundDate(): Date {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date;
}

function defaultReturnDate(outbound: Date): Date {
  const date = new Date(outbound);
  date.setDate(date.getDate() + 7);
  return date;
}

export interface SkyscannerDeepLinkParams {
  originId: ItalianCityId;
  destinationId: PolishDestinationId;
  outboundDate?: Date;
  returnDate?: Date;
}

export function buildSkyscannerDeepLink(
  params: SkyscannerDeepLinkParams | FlightRoute
): string {
  const originId = params.originId;
  const destinationId = params.destinationId;
  const origin = SKYSCANNER_ORIGIN[originId];
  const destination = SKYSCANNER_DESTINATION[destinationId];

  const outbound =
    "outboundDate" in params && params.outboundDate
      ? params.outboundDate
      : defaultOutboundDate();
  const inbound =
    "returnDate" in params && params.returnDate
      ? params.returnDate
      : defaultReturnDate(outbound);

  const out = formatSkyscannerDate(outbound);
  const inn = formatSkyscannerDate(inbound);

  const base = `https://www.skyscanner.it/transport/flights/${origin}/${destination}/${out}/${inn}/`;

  const { affiliateId } = skyscannerAffiliate;
  if (!affiliateId) return base;

  const url = new URL(base);
  url.searchParams.set("associateId", affiliateId);
  return url.toString();
}
