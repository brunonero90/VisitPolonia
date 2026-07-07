interface AffiliateLabelInput {
  provider: string;
  originName: string;
  destinationName: string;
}

export function getAffiliateDisclosure(provider: string) {
  return `Link affiliato: si apre ${provider} in una nuova scheda. VisitPolonia non vende biglietti; prezzi e disponibilita possono cambiare. Eventuali commissioni non aumentano il prezzo per te.`;
}

export function getAffiliateCompactDisclosure(provider: string) {
  return `Link affiliato: si apre ${provider}. VisitPolonia non vende biglietti; eventuali commissioni non aumentano il prezzo per te.`;
}

export function getAffiliateAriaLabel({
  provider,
  originName,
  destinationName,
}: AffiliateLabelInput) {
  return `Apri ${provider} in una nuova scheda per confrontare prezzi da ${originName} a ${destinationName}. Link affiliato; VisitPolonia non vende biglietti.`;
}

export function getAffiliateDisclosureId(provider: string, routeId: string) {
  return `${provider.toLowerCase()}-${routeId}-affiliate-disclosure`;
}
