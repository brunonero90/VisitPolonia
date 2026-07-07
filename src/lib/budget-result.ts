interface BudgetResultLabelInput {
  originName: string;
  destinationName: string;
  totalRange: string;
  days: number;
  styleLabel: string;
}

interface BudgetRouteHandoffInput {
  originName: string;
  destinationName: string;
}

export const BUDGET_HANDOFF_TITLE = "Prossimi passi";

export function getBudgetResultLabel({
  originName,
  destinationName,
  totalRange,
  days,
  styleLabel,
}: BudgetResultLabelInput) {
  return `Stima aggiornata: ${originName} verso ${destinationName}, ${totalRange}, ${days} giorni, stile ${styleLabel.toLowerCase()}.`;
}

export function getTripDaysValueText(days: number) {
  return `${days} giorni`;
}

export function getBudgetEmailHandoffSummary(isLive: boolean) {
  return isLive
    ? "Ti inviamo il riepilogo della stima, i parametri del calcolo e il link alla rotta: e una traccia editoriale, non un'offerta garantita."
    : "Modalita demo: registriamo la richiesta; con Brevo configurato riceverai riepilogo, parametri e link alla rotta. Nessun prezzo garantito.";
}

export function getBudgetRouteHandoffSummary({
  originName,
  destinationName,
}: BudgetRouteHandoffInput) {
  return `La guida voli ${originName} - ${destinationName} spiega rotta e mesi migliori; verifica prezzo finale, orari e bagaglio sul partner prima di acquistare.`;
}

export function getBudgetRouteHandoffLabel({
  originName,
  destinationName,
}: BudgetRouteHandoffInput) {
  return `Apri guida voli da ${originName} a ${destinationName}. Stima editoriale: verifica prezzo finale e bagaglio sul partner.`;
}

export function getBudgetDestinationHandoffLabel(destinationName: string) {
  return `Apri guida editoriale a ${destinationName} per pianificare il viaggio dopo la stima.`;
}
