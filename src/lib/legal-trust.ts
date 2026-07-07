export const LEGAL_TRUST_NOTE =
  "VisitPolonia resta un progetto editoriale: guide, stime e strumenti aiutano a pianificare, ma non vendiamo viaggi, non gestiamo pagamenti e non garantiamo prezzi o disponibilita.";

export const LEGAL_PRIVACY_NOTE =
  "Newsletter, email e analytics vengono trattati solo per le finalita descritte in privacy, cookie e GDPR.";

const legalCrossLinkLabels: Record<string, string> = {
  "/privacy":
    "Apri Privacy Policy per dati personali, newsletter, fornitori e diritti.",
  "/cookies":
    "Apri Cookie Policy per cookie essenziali, analytics e gestione consenso.",
  "/gdpr":
    "Apri Informativa GDPR per diritti privacy, basi giuridiche e contatti.",
};

export function getLegalCrossLinkLabel(label: string, href: string) {
  return legalCrossLinkLabels[href] ?? `${label}: apri pagina legale VisitPolonia.`;
}
