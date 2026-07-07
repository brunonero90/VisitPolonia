interface RoutePriceLabelInput {
  originName: string;
  destinationName: string;
  priceFrom: string;
}

interface RouteFactSummaryInput extends RoutePriceLabelInput {
  duration: string;
  flightTypeLabel: string;
  airportCode?: string;
}

export const ROUTE_CONFIDENCE_NOTE =
  "Stime editoriali: verifica sempre prezzo finale, orari e bagaglio sul partner prima di acquistare.";

export function getRoutePriceLabel({
  originName,
  destinationName,
  priceFrom,
}: RoutePriceLabelInput) {
  return `Prezzo stimato ${originName} - ${destinationName}: ${priceFrom}.`;
}

export function getRouteDetailActionLabel({
  originName,
  destinationName,
}: Pick<RoutePriceLabelInput, "originName" | "destinationName">) {
  return `Apri dettagli rotta ${originName} - ${destinationName}`;
}

export function getRouteFactSummary({
  originName,
  destinationName,
  priceFrom,
  duration,
  flightTypeLabel,
  airportCode,
}: RouteFactSummaryInput) {
  const airport = airportCode ? `, aeroporto ${airportCode}` : "";

  return `${originName} - ${destinationName}: ${priceFrom}, ${duration}, ${flightTypeLabel}${airport}. ${ROUTE_CONFIDENCE_NOTE}`;
}
