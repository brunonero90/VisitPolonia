export const PRIVACY_WAYFINDING_NOTE =
  "Privacy spiega dati e newsletter; Cookie spiega consenso e analytics; GDPR spiega diritti privacy e contatti.";

export type PrivacyWayfindingContext =
  | "newsletter"
  | "budget"
  | "trip"
  | "cookie-banner"
  | "cookie-page";

const privacyContextLabel: Record<PrivacyWayfindingContext, string> = {
  newsletter: "iscrizione newsletter",
  budget: "riepilogo budget via email",
  trip: "riepilogo itinerario via email",
  "cookie-banner": "banner cookie",
  "cookie-page": "pagina Cookie Policy",
};

export function getPrivacyPolicyLinkLabel(
  context: PrivacyWayfindingContext
): string {
  return `Apri Privacy Policy per dati personali, newsletter e richieste email nel contesto ${privacyContextLabel[context]}.`;
}

export function getCookiePolicyLinkLabel(
  context: Extract<PrivacyWayfindingContext, "cookie-banner" | "cookie-page">
): string {
  return `Apri Cookie Policy per consenso, analytics e preferenze cookie nel contesto ${privacyContextLabel[context]}.`;
}

export function getGdprPolicyLinkLabel(): string {
  return "Apri Informativa GDPR per diritti privacy, basi giuridiche e contatti sui dati.";
}
