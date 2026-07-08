export const COOKIE_CONSENT_STORAGE_KEY = "vp-cookie-consent";
export const COOKIE_CONSENT_EVENT = "vp-cookie-consent";

export type ConsentLevel = "essential" | "all";

export const COOKIE_CONSENT_RESET_DESCRIPTION =
  "Puoi cancellare solo la scelta cookie salvata e riaprire il banner; analytics resta attivo solo dopo consenso.";

export const COOKIE_CONSENT_RESET_DONE_STATUS =
  "Scelta cookie cancellata: il banner si riapre per scegliere essenziali o analytics.";

export function getCookieConsentCloseLabel() {
  return "Usa solo cookie essenziali e chiudi";
}

export function getCookieConsentActionLabel(level: ConsentLevel) {
  return level === "all"
    ? "Accetta tutti i cookie"
    : "Usa solo cookie essenziali";
}

export function hasAnalyticsCookieConsent(savedValue: string | null) {
  return savedValue === "all";
}

export function getCookieConsentResetButtonLabel() {
  return "Riapri banner cookie e modifica consenso";
}

export function getCookieConsentResetStatus(savedValue: string | null) {
  return savedValue === null
    ? "Nessuna scelta cookie salvata: il banner resta disponibile per scegliere essenziali o analytics."
    : "Scelta cookie salvata: puoi riaprire il banner e scegliere di nuovo.";
}
