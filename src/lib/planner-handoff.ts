export function hasPlannerHandoffPrompt(initialPrompt: string) {
  return initialPrompt.trim().length > 0;
}

export function getPlannerHandoffStatusLabel() {
  return "Contesto del viaggio importato nel pianificatore";
}

export function getPlannerHandoffNotice(initialPrompt: string) {
  if (!hasPlannerHandoffPrompt(initialPrompt)) return "";

  return "Abbiamo portato qui la rotta o destinazione scelta. Il dettaglio e gia nel campo finale e puoi modificarlo prima di generare l'itinerario.";
}
