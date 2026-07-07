interface SearchSelectionInput {
  departure: string;
  destinationName: string;
  travellers: string;
  budget: string;
}

interface SearchResultsTrustSummaryInput {
  originName: string;
  routeCount: number;
}

export const SEARCH_RESULTS_TRUST_HEADING = "Come leggere i risultati";

export const SEARCH_RESULTS_TRUST_CUES = [
  {
    id: "estimate",
    label: "Prezzi indicativi",
    description: "Fasce editoriali, non tariffe live o garantite.",
  },
  {
    id: "partner",
    label: "Verifica esterna",
    description: "Controlla prezzo finale, orari e bagaglio sul partner.",
  },
  {
    id: "next-step",
    label: "Prossimo passo",
    description: "Apri una guida rotta o crea un itinerario prima dell'acquisto.",
  },
] as const;

export function getSearchPlannerHint({
  destinationName,
  travellers,
  budget,
}: Omit<SearchSelectionInput, "departure">) {
  return [
    `${travellers} viaggiatori`,
    `destinazione ${destinationName}`,
    getBudgetPhrase(budget),
  ].join(", ");
}

export function getSearchSubmitLabel({
  departure,
  destinationName,
  travellers,
  budget,
}: SearchSelectionInput) {
  return `Cerca voli da ${departure} verso ${destinationName} per ${travellers} viaggiatori, ${getBudgetPhrase(
    budget
  )}.`;
}

export function getSearchSelectionSummary({
  departure,
  destinationName,
  travellers,
  budget,
}: SearchSelectionInput) {
  return `Ricerca impostata: partenza ${departure}, destinazione ${destinationName}, ${travellers} viaggiatori, ${getBudgetPhrase(
    budget
  )}.`;
}

export function getSearchResultsTrustSummary({
  originName,
  routeCount,
}: SearchResultsTrustSummaryInput) {
  const routeLabel = routeCount === 1 ? "1 rotta" : `${routeCount} rotte`;

  return `${routeLabel} da ${originName}: prezzi stimati editoriali, guide rotta e prossimo passo senza prenotazione diretta.`;
}

export function getDiscoveryStoryHeadingId(index: number) {
  return `discovery-story-${index + 1}-heading`;
}

export function getDiscoveryStoryDescriptionId(index: number) {
  return `discovery-story-${index + 1}-description`;
}

export function getDiscoveryStoryCtaLabel(
  ctaLabel: string,
  storyHeadline: string
) {
  return `${ctaLabel} dopo: ${storyHeadline}`;
}

function getBudgetPhrase(budget: string) {
  return budget !== "unlimited" ? `budget fino a EUR ${budget}` : "budget flessibile";
}
