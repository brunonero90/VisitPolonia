import { getEmailSourceAttributionNote } from "@/lib/email-source-attribution";
import { EMAIL_PROVIDER_DISCLOSURE_NOTE } from "@/lib/email-capture-trust";

export const LEGAL_TRUST_NOTE =
  "VisitPolonia resta un progetto editoriale: guide, stime e strumenti aiutano a pianificare, ma non vendiamo viaggi, non gestiamo pagamenti e non garantiamo prezzi o disponibilita.";

export const LEGAL_PRIVACY_NOTE =
  "Newsletter, budget via email, itinerari via email e analytics vengono trattati solo per le finalita descritte in privacy, cookie e GDPR.";

export const PRIVACY_EMAIL_CONTEXT_ITEMS = [
  {
    label: "Newsletter",
    note: getEmailSourceAttributionNote("newsletter"),
  },
  {
    label: "Riepilogo budget",
    note: getEmailSourceAttributionNote("budget"),
  },
  {
    label: "Riepilogo itinerario",
    note: getEmailSourceAttributionNote("trip"),
  },
] as const;

export const LEGAL_PROVIDER_CONTEXT_ITEMS = [
  {
    label: "Email e newsletter",
    note: `${EMAIL_PROVIDER_DISCLOSURE_NOTE} Il fornitore email non gestisce prenotazioni, pagamenti o acquisti di viaggio.`,
  },
  {
    label: "Analytics",
    note: "Google Analytics puo trattare dati tecnici solo dopo consenso cookie; gli eventi usano dimensioni tecniche e non includono email, riepiloghi, importi o testo del viaggio.",
  },
  {
    label: "Hosting e sicurezza",
    note: "Fornitori tecnici e hosting trattano dati necessari per erogare il sito, proteggere le richieste e rispondere ai contatti.",
  },
] as const;

export const LEGAL_CONSENT_ROUTE_LINKS = [
  {
    href: "/privacy",
    label: "Privacy Policy",
    intent: "dati personali, newsletter, riepiloghi email, fornitori e diritti",
  },
  {
    href: "/cookies",
    label: "Cookie Policy",
    intent: "cookie essenziali, analytics e gestione consenso",
  },
  {
    href: "/gdpr",
    label: "Informativa GDPR",
    intent: "diritti privacy, basi giuridiche e contatti",
  },
] as const;

const legalCrossLinkLabels = Object.fromEntries(
  LEGAL_CONSENT_ROUTE_LINKS.map((link) => [
    link.href,
    `Apri ${link.label} per ${link.intent}.`,
  ])
) as Record<string, string>;

export function getLegalCrossLinkLabel(label: string, href: string) {
  return legalCrossLinkLabels[href] ?? `${label}: apri pagina legale VisitPolonia.`;
}
