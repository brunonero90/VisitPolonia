interface RouteActionInput {
  originName: string;
  destinationName: string;
}

export function getMobileRoutePlannerLabel({
  originName,
  destinationName,
}: RouteActionInput) {
  return `Crea itinerario mobile per ${originName} - ${destinationName}`;
}

export function getMobileRouteActionsLabel({
  originName,
  destinationName,
}: RouteActionInput) {
  return `Azioni rapide per la rotta ${originName} - ${destinationName}`;
}
