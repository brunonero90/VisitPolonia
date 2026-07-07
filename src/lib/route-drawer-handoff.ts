interface RouteDrawerHandoffInput {
  originName: string;
  destinationName: string;
}

export const ROUTE_DRAWER_HANDOFF_TITLE = "Prima di scegliere";

export function getRoutePartnerHandoffSummary(provider: string) {
  return `Partner esterno: ${provider} gestisce prezzo finale, disponibilita, bagaglio e acquisto. VisitPolonia non vende biglietti.`;
}

export function getRoutePlannerHandoffSummary({
  originName,
  destinationName,
}: RouteDrawerHandoffInput) {
  return `Resta su VisitPolonia per creare un itinerario editoriale con la rotta ${originName} - ${destinationName}; nessuna prenotazione diretta.`;
}

export function getRoutePlannerHandoffLabel({
  originName,
  destinationName,
}: RouteDrawerHandoffInput) {
  return `Crea itinerario editoriale VisitPolonia con la rotta ${originName} - ${destinationName}. Nessuna prenotazione diretta.`;
}
