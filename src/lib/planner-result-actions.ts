import { siteSettings } from "@/config/site";
import type { ItalianCityId } from "@/content/flight-routes";

interface PlannerResultContactInput {
  title: string;
  destinationName?: string;
}

export const PLANNER_RESULT_BUDGET_HREF = "/strumenti/budget-viaggio-polonia";

export function getPlannerResultFlightsHref(origin?: ItalianCityId) {
  return origin ? `/flights?from=${origin}` : "/flights";
}

export function getPlannerResultFlightsLabel(origin?: ItalianCityId) {
  return origin
    ? `Cerca voli dal punto di partenza ${origin}`
    : "Cerca voli per questo itinerario";
}

export function getPlannerResultBudgetLabel() {
  return "Apri il calcolatore budget per affinare la stima";
}

export function getPlannerResultContactHref({
  title,
  destinationName,
}: PlannerResultContactInput) {
  const safeTitle = title.trim() || "itinerario VisitPolonia";
  const subject = `Consiglio su ${safeTitle}`;
  const body = [
    "Ciao VisitPolonia,",
    "",
    `Vorrei un consiglio su questo itinerario: ${safeTitle}.`,
    destinationName ? `Destinazione principale: ${destinationName}.` : "",
    "",
    "Grazie!",
  ]
    .filter(Boolean)
    .join("\n");

  return `mailto:${siteSettings.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getPlannerResultContactLabel(title: string) {
  const safeTitle = title.trim() || "questo itinerario";
  return `Scrivi a VisitPolonia per consigli su ${safeTitle}`;
}
