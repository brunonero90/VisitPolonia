import type { PolandImageKey } from "@/content/images";

export const PRICE_DISCLAIMER =
  "Prezzi indicativi soggetti a variazioni. Non includono bagaglio a mano o posto assegnato salvo diversa indicazione.";

export type ItalianCityId =
  | "milano"
  | "roma"
  | "napoli"
  | "bari"
  | "catania"
  | "bologna"
  | "venezia"
  | "palermo";

export type PolishDestinationId =
  | "krakow"
  | "warsaw"
  | "gdansk"
  | "wroclaw"
  | "poznan"
  | "katowice";

export interface ItalianCity {
  id: ItalianCityId;
  name: string;
  airports: string;
}

export interface PolishDestination {
  id: PolishDestinationId;
  name: string;
  airport: string;
  airportName: string;
  imageKey: PolandImageKey;
}

export interface MonthPrice {
  month: string;
  monthIndex: number;
  price: number;
  isCheapest?: boolean;
}

export interface BestWeekend {
  label: string;
  priceFrom: string;
  note: string;
}

export interface FlightRoute {
  id: string;
  originId: ItalianCityId;
  originName: string;
  destinationId: PolishDestinationId;
  destinationName: string;
  airportCode: string;
  airportName: string;
  imageKey: PolandImageKey;
  priceFrom: string;
  duration: string;
  isDirect: boolean;
  flightTypeLabel: string;
  bestMonths: string[];
  airlines: string[];
  priceCalendar: MonthPrice[];
  cheapestMonth: string;
  bestWeekend: BestWeekend;
  airportTips: string[];
  baggageNote: string;
}

export const ITALIAN_CITIES: ItalianCity[] = [
  { id: "milano", name: "Milano", airports: "MXP, BGY" },
  { id: "roma", name: "Roma", airports: "FCO, CIA" },
  { id: "napoli", name: "Napoli", airports: "NAP" },
  { id: "bari", name: "Bari", airports: "BRI" },
  { id: "catania", name: "Catania", airports: "CTA" },
  { id: "bologna", name: "Bologna", airports: "BLQ" },
  { id: "venezia", name: "Venezia", airports: "VCE, TSF" },
  { id: "palermo", name: "Palermo", airports: "PMO" },
];

export const POLISH_DESTINATIONS: PolishDestination[] = [
  {
    id: "krakow",
    name: "Cracovia",
    airport: "KRK",
    airportName: "J. Paul II Balice",
    imageKey: "krakowRynek",
  },
  {
    id: "warsaw",
    name: "Varsavia",
    airport: "WAW",
    airportName: "Chopin",
    imageKey: "warsawSkyline",
  },
  {
    id: "gdansk",
    name: "Danzica",
    airport: "GDN",
    airportName: "Lech Wałęsa",
    imageKey: "gdanskWaterfront",
  },
  {
    id: "wroclaw",
    name: "Breslavia",
    airport: "WRO",
    airportName: "Copernicus",
    imageKey: "wroclawMarket",
  },
  {
    id: "poznan",
    name: "Poznań",
    airport: "POZ",
    airportName: "Ławica",
    imageKey: "poznanMarket",
  },
  {
    id: "katowice",
    name: "Katowice",
    airport: "KTW",
    airportName: "Pyrzowice",
    imageKey: "krakowWawel",
  },
];

const MONTHS_IT = [
  "Gen",
  "Feb",
  "Mar",
  "Apr",
  "Mag",
  "Giu",
  "Lug",
  "Ago",
  "Set",
  "Ott",
  "Nov",
  "Dic",
];

const WEEKEND_SUGGESTIONS = [
  { label: "7–9 marzo", note: "Primavera anticipata, meno turisti in città" },
  { label: "16–18 maggio", note: "Weekend lungo ideale per città d'arte" },
  { label: "12–14 settembre", note: "Clima mite, prezzi ancora contenuti" },
  { label: "7–9 novembre", note: "Mercatini in arrivo, tariffe basse" },
  { label: "23–25 gennaio", note: "Fuori stagione, massimo risparmio" },
  { label: "4–6 aprile", note: "Pasqua polacca: atmosfera unica" },
];

const AIRLINE_POOLS = {
  budget: ["Ryanair", "Wizz Air", "easyJet"],
  legacy: ["LOT Polish Airlines", "ITA Airways"],
  mixed: ["Ryanair", "Wizz Air", "LOT Polish Airlines"],
};

const DEST_BASE: Record<
  PolishDestinationId,
  { minutes: number; price: number; tips: string[] }
> = {
  krakow: {
    minutes: 95,
    price: 29,
    tips: [
      "Il treno SKA collega l'aeroporto a Kraków Główny in circa 20 minuti",
      "Taxi ufficiale: circa 80–100 PLN fino al centro storico",
      "L'aeroporto è compatto: arrivo e uscita in meno di 30 minuti",
    ],
  },
  warsaw: {
    minutes: 110,
    price: 35,
    tips: [
      "Sono due aeroporti: Chopin (WAW) è il più vicino al centro",
      "Modlin (WMI) richiede navetta o treno — verifica sempre il codice",
      "La linea S2/S3 collega Chopin alla metro in circa 25 minuti",
    ],
  },
  gdansk: {
    minutes: 115,
    price: 39,
    tips: [
      "SKM urbano: aeroporto → Gdańsk Główny in circa 35 minuti",
      "Il centro storico è a 12 km: taxi circa 50–70 PLN",
      "Perfetto come base per la costa baltica e Sopot",
    ],
  },
  wroclaw: {
    minutes: 100,
    price: 32,
    tips: [
      "Bus 106 collega l'aeroporto alla stazione centrale ogni 20 minuti",
      "Wrocław è compatta: dal centro tutto è raggiungibile a piedi",
      "L'aeroporto è moderno e ben segnalato in italiano",
    ],
  },
  poznan: {
    minutes: 105,
    price: 36,
    tips: [
      "Bus 159 raggiunge la stazione Poznań Główny in circa 30 minuti",
      "Ottimo hub per esplorare la Polonia occidentale",
      "Taxi: circa 60 PLN fino al Rynek",
    ],
  },
  katowice: {
    minutes: 98,
    price: 34,
    tips: [
      "Pyrzowice è a 30 km da Katowice: bus e taxi regolari",
      "Ottimo per visitare la Slesia e come alternativa a Cracovia",
      "Collegamento bus diretto verso Kraków in circa 1h",
    ],
  },
};

const ORIGIN_MOD: Record<
  ItalianCityId,
  { priceAdd: number; minAdd: number; airlineKey: keyof typeof AIRLINE_POOLS }
> = {
  milano: { priceAdd: 0, minAdd: 0, airlineKey: "mixed" },
  bologna: { priceAdd: 5, minAdd: 10, airlineKey: "budget" },
  venezia: { priceAdd: 8, minAdd: 15, airlineKey: "budget" },
  roma: { priceAdd: 10, minAdd: 25, airlineKey: "mixed" },
  napoli: { priceAdd: 18, minAdd: 35, airlineKey: "budget" },
  bari: { priceAdd: 22, minAdd: 40, airlineKey: "budget" },
  catania: { priceAdd: 28, minAdd: 50, airlineKey: "budget" },
  palermo: { priceAdd: 30, minAdd: 55, airlineKey: "budget" },
};

/** Seasonal multipliers by month (0 = Jan) */
const SEASONAL: number[] = [
  0.85, 0.8, 0.9, 1.05, 1.1, 1.2, 1.25, 1.2, 0.95, 0.9, 0.85, 1.15,
];

function formatDuration(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function roundPrice(n: number): number {
  const rounded = Math.round(n / 5) * 5;
  return Math.max(29, rounded);
}

function buildPriceCalendar(basePrice: number): MonthPrice[] {
  const calendar = MONTHS_IT.map((month, monthIndex) => ({
    month,
    monthIndex,
    price: roundPrice(basePrice * SEASONAL[monthIndex]),
  }));
  const minPrice = Math.min(...calendar.map((c) => c.price));
  return calendar.map((c) => ({
    ...c,
    isCheapest: c.price === minPrice,
  }));
}

function isDirectRoute(
  originId: ItalianCityId,
  destId: PolishDestinationId
): boolean {
  if (["bari", "catania", "palermo"].includes(originId)) return false;
  if (originId === "napoli" && destId === "gdansk") return false;
  if (originId === "napoli" && destId === "wroclaw") return false;
  if (originId === "napoli" && destId === "poznan") return false;
  return true;
}

function buildRoute(
  origin: ItalianCity,
  dest: PolishDestination
): FlightRoute {
  const base = DEST_BASE[dest.id];
  const mod = ORIGIN_MOD[origin.id];
  const basePrice = base.price + mod.priceAdd;
  const isDirect = isDirectRoute(origin.id, dest.id);
  const totalMinutes =
    base.minutes + mod.minAdd + (isDirect ? 0 : 75);
  const priceCalendar = buildPriceCalendar(basePrice);
  const cheapest = priceCalendar.find((c) => c.isCheapest)!;
  const weekend =
    WEEKEND_SUGGESTIONS[
      (origin.id.charCodeAt(0) + dest.id.charCodeAt(0)) %
        WEEKEND_SUGGESTIONS.length
    ];

  const airlines = AIRLINE_POOLS[mod.airlineKey].slice(0, 3);
  const bestMonths = priceCalendar
    .filter((c) => c.price <= basePrice * 0.95)
    .slice(0, 3)
    .map((c) => c.month);

  return {
    id: `${origin.id}-${dest.id}`,
    originId: origin.id,
    originName: origin.name,
    destinationId: dest.id,
    destinationName: dest.name,
    airportCode: dest.airport,
    airportName: dest.airportName,
    imageKey: dest.imageKey,
    priceFrom: `da €${basePrice}`,
    duration: formatDuration(totalMinutes),
    isDirect,
    flightTypeLabel: isDirect ? "Volo diretto" : "1 scalo",
    bestMonths:
      bestMonths.length >= 2
        ? bestMonths
        : ["Feb", "Mar", "Nov"],
    airlines,
    priceCalendar,
    cheapestMonth: cheapest.month,
    bestWeekend: {
      label: weekend.label,
      priceFrom: `da €${cheapest.price}`,
      note: weekend.note,
    },
    airportTips: base.tips,
    baggageNote:
      "Con Ryanair e Wizz Air il bagaglio a mano grande è spesso a pagamento (da €15–25). Verifica sempre le dimensioni consentite prima del check-in.",
  };
}

export const ALL_FLIGHT_ROUTES: FlightRoute[] = ITALIAN_CITIES.flatMap((origin) =>
  POLISH_DESTINATIONS.map((dest) => buildRoute(origin, dest))
);

export function getRoutesFromCity(cityId: ItalianCityId): FlightRoute[] {
  return ALL_FLIGHT_ROUTES.filter((r) => r.originId === cityId).sort(
    (a, b) =>
      parseInt(a.priceFrom.replace(/\D/g, ""), 10) -
      parseInt(b.priceFrom.replace(/\D/g, ""), 10)
  );
}

export function getRouteById(routeId: string): FlightRoute | undefined {
  return ALL_FLIGHT_ROUTES.find((r) => r.id === routeId);
}

/** Maps destination guide slugs to flight data keys (Zakopane uses Katowice airport). */
const GUIDE_FLIGHT_DEST: Record<string, PolishDestinationId> = {
  krakow: "krakow",
  warsaw: "warsaw",
  gdansk: "gdansk",
  wroclaw: "wroclaw",
  poznan: "poznan",
  zakopane: "katowice",
};

export function getRoutesToDestination(
  guideSlug: string
): FlightRoute[] {
  const destId = GUIDE_FLIGHT_DEST[guideSlug];
  if (!destId) return [];
  return ALL_FLIGHT_ROUTES.filter((r) => r.destinationId === destId).sort(
    (a, b) =>
      parseInt(a.priceFrom.replace(/\D/g, ""), 10) -
      parseInt(b.priceFrom.replace(/\D/g, ""), 10)
  );
}

export function getBestDepartureCitiesForDestination(
  guideSlug: string,
  limit = 4
): FlightRoute[] {
  return getRoutesToDestination(guideSlug).slice(0, limit);
}

export function getItalianCity(id: ItalianCityId): ItalianCity {
  return ITALIAN_CITIES.find((c) => c.id === id) ?? ITALIAN_CITIES[0];
}

export function buildTripDesignerUrl(route: FlightRoute): string {
  const prompt = `Vorrei un itinerario in ${route.destinationName} partendo da ${route.originName}. Volo ${route.flightTypeLabel.toLowerCase()}, circa ${route.duration}, budget volo ${route.priceFrom}.`;
  return `/trip-designer?prompt=${encodeURIComponent(prompt)}`;
}
