export const COOKIE_CONSENT_STORAGE_KEY = "vp-cookie-consent";
export const COOKIE_CONSENT_EVENT = "vp-cookie-consent";

export type ConsentLevel = "essential" | "all";

export function getCookieConsentCloseLabel() {
  return "Usa solo cookie essenziali e chiudi";
}

export function getCookieConsentActionLabel(level: ConsentLevel) {
  return level === "all"
    ? "Accetta tutti i cookie"
    : "Usa solo cookie essenziali";
}
