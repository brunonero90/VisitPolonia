export const FOOTER_TRUST_NOTE =
  "Guide editoriali, stime indicative e link partner: VisitPolonia non vende viaggi, non gestisce pagamenti e tratta i dati secondo privacy, cookie e GDPR.";

const legalLinkLabels: Record<string, string> = {
  "/privacy":
    "Privacy Policy: leggi come VisitPolonia tratta i dati personali.",
  "/terms":
    "Termini di servizio: leggi limiti editoriali, link partner e assenza di prenotazione diretta.",
  "/cookies":
    "Cookie Policy: leggi come VisitPolonia usa cookie tecnici, analytics e preferenze.",
  "/gdpr":
    "GDPR: leggi diritti privacy e contatti per richieste sui dati.",
};

const serviceLinkLabels: Record<string, string> = {
  "/flights":
    "Voli: apri ricerca editoriale con prezzi stimati e verifica finale su partner esterni.",
  "/trip-designer":
    "Pianifica il viaggio: crea un itinerario editoriale senza prenotazione diretta.",
  "/strumenti/budget-viaggio-polonia":
    "Budget viaggio: calcola stime indicative, non preventivi o prezzi garantiti.",
  "/confronta":
    "Confronta destinazioni: leggi confronto editoriale tra mete, costi e tempi.",
};

export function getFooterLinkLabel(label: string, href: string) {
  if (href.startsWith("mailto:")) {
    return `${label}: contatta VisitPolonia via email.`;
  }

  if (href.startsWith("/destinations/")) {
    return `${label}: apri guida editoriale della destinazione.`;
  }

  if (href in legalLinkLabels) {
    return legalLinkLabels[href];
  }

  if (href in serviceLinkLabels) {
    return serviceLinkLabels[href];
  }

  if (href === "/blog") {
    return "Blog: apri guide editoriali e consigli di viaggio in Polonia.";
  }

  if (href === "/chi-siamo") {
    return "Chi siamo: leggi metodo editoriale, affiliate disclosure e promessa no booking.";
  }

  return `${label}: apri pagina VisitPolonia.`;
}
