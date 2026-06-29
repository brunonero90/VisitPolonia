import type { FlightRoute } from "@/lib/data/flight-routes";

export type TravelStyle = "economico" | "medio" | "comfort";

export const TRAVEL_STYLES: { id: TravelStyle; label: string; description: string }[] = [
  {
    id: "economico",
    label: "Economico",
    description: "Ostelli, street food, trasporti pubblici",
  },
  {
    id: "medio",
    label: "Medio",
    description: "Hotel 3★, ristoranti locali, qualche taxi",
  },
  {
    id: "comfort",
    label: "Comfort",
    description: "Hotel centrali, cene curate, tour guidati",
  },
];

const DAILY_SPEND_EUR: Record<TravelStyle, { min: number; max: number }> = {
  economico: { min: 35, max: 55 },
  medio: { min: 55, max: 90 },
  comfort: { min: 90, max: 150 },
};

export interface BudgetEstimate {
  flightMin: number;
  flightMax: number;
  dailyMin: number;
  dailyMax: number;
  totalMin: number;
  totalMax: number;
  days: number;
  style: TravelStyle;
}

export const BUDGET_DISCLAIMER =
  "Stime indicative basate su dati editoriali e fasce di spesa tipiche. Non sono prezzi garantiti: voli, alloggi e cambi valuta variano. Verifica sempre sul comparatore prima di prenotare.";

function parsePriceFrom(priceFrom: string): number {
  const value = parseInt(priceFrom.replace(/\D/g, ""), 10);
  return Number.isFinite(value) ? value : 50;
}

export function estimateBudget(
  route: FlightRoute,
  days: number,
  style: TravelStyle
): BudgetEstimate {
  const baseFlight = parsePriceFrom(route.priceFrom);
  const flightMin = Math.max(29, Math.round(baseFlight * 0.85));
  const flightMax = Math.round(baseFlight * 1.4);
  const daily = DAILY_SPEND_EUR[style];
  const safeDays = Math.min(21, Math.max(2, days));
  const dailyMin = daily.min * safeDays;
  const dailyMax = daily.max * safeDays;

  return {
    flightMin,
    flightMax,
    dailyMin,
    dailyMax,
    totalMin: flightMin + dailyMin,
    totalMax: flightMax + dailyMax,
    days: safeDays,
    style,
  };
}

export function formatEuroRange(min: number, max: number): string {
  return `€${min}–€${max}`;
}
