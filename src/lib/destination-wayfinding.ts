interface DestinationRouteLabelInput {
  originName: string;
  destinationName: string;
  priceFrom: string;
  duration: string;
  flightTypeLabel: string;
}

export function getDestinationArticleLabel(cityName: string) {
  return `Guida di viaggio per ${cityName}`;
}

export function getDestinationBackLinkLabel(cityName: string) {
  return `Torna a tutte le destinazioni dalla guida di ${cityName}`;
}

export function getDestinationTripDesignerLabel(cityName: string) {
  return `Crea un itinerario per ${cityName}`;
}

export function getDestinationFlightsLabel(cityName: string) {
  return `Vedi voli per ${cityName}`;
}

export function getDestinationQuickFactsLabel(cityName: string) {
  return `Dati rapidi per pianificare ${cityName}`;
}

export function getDestinationRouteCardLabel({
  originName,
  destinationName,
  priceFrom,
  duration,
  flightTypeLabel,
}: DestinationRouteLabelInput) {
  return `Rotta ${originName} verso ${destinationName}: ${priceFrom}, ${duration}, ${flightTypeLabel.toLowerCase()}.`;
}

export function getDestinationRelatedExperienceLabel(
  cityName: string,
  experienceTitle: string
) {
  return `Scopri ${experienceTitle} dopo la guida di ${cityName}`;
}

export function getDestinationRelatedDestinationLabel(
  cityName: string,
  relatedName: string
) {
  return `Apri la guida di ${relatedName} dopo ${cityName}`;
}
