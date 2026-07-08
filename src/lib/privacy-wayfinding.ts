export const PRIVACY_WAYFINDING_NOTE =
  "Privacy spiega dati e newsletter; Cookie spiega consenso e analytics; GDPR spiega diritti privacy e contatti.";

export const PRIVACY_COOKIE_CONSENT_NOTE =
  "Dati di navigazione anonimi o pseudonimizzati solo se accetti i cookie analitici; la Cookie Policy spiega consenso, analytics e riapertura del banner.";

export type PrivacyWayfindingContext =
  | "newsletter"
  | "budget"
  | "trip"
  | "privacy-page"
  | "cookie-banner"
  | "cookie-page";

const privacyContextLabel: Record<PrivacyWayfindingContext, string> = {
  newsletter: "iscrizione newsletter",
  budget: "riepilogo budget via email",
  trip: "riepilogo itinerario via email",
  "privacy-page": "Privacy Policy",
  "cookie-banner": "banner cookie",
  "cookie-page": "pagina Cookie Policy",
};

export function getPrivacyPolicyLinkLabel(
  context: PrivacyWayfindingContext
): string {
  return `Apri Privacy Policy per dati personali, newsletter e richieste email nel contesto ${privacyContextLabel[context]}.`;
}

export function getCookiePolicyLinkLabel(
  context: Extract<
    PrivacyWayfindingContext,
    "privacy-page" | "cookie-banner" | "cookie-page"
  >
): string {
  return `Apri Cookie Policy per consenso, analytics e preferenze cookie nel contesto ${privacyContextLabel[context]}.`;
}

export function getGdprPolicyLinkLabel(): string {
  return "Apri Informativa GDPR per diritti privacy, basi giuridiche e contatti sui dati.";
}
