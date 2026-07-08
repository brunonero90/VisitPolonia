import { describe, expect, it } from "vitest";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_RESET_DESCRIPTION,
  COOKIE_CONSENT_RESET_DONE_STATUS,
  COOKIE_CONSENT_STORAGE_KEY,
  getCookieConsentActionLabel,
  getCookieConsentCloseLabel,
  getCookieConsentResetButtonLabel,
  getCookieConsentResetStatus,
  hasAnalyticsCookieConsent,
} from "@/lib/cookie-consent";

describe("cookie consent policy", () => {
  it("keeps storage and event names aligned", () => {
    expect(COOKIE_CONSENT_STORAGE_KEY).toBe("vp-cookie-consent");
    expect(COOKIE_CONSENT_EVENT).toBe("vp-cookie-consent");
  });

  it("makes icon-only close action explicit", () => {
    expect(getCookieConsentCloseLabel()).toBe(
      "Usa solo cookie essenziali e chiudi"
    );
  });

  it("labels consent actions by saved level", () => {
    expect(getCookieConsentActionLabel("essential")).toBe(
      "Usa solo cookie essenziali"
    );
    expect(getCookieConsentActionLabel("all")).toBe("Accetta tutti i cookie");
  });

  it("starts analytics only for the explicit all-cookie choice", () => {
    expect(hasAnalyticsCookieConsent("all")).toBe(true);
    expect(hasAnalyticsCookieConsent("essential")).toBe(false);
    expect(hasAnalyticsCookieConsent(null)).toBe(false);
    expect(hasAnalyticsCookieConsent("marketing")).toBe(false);
  });

  it("explains consent reset without implying hidden analytics", () => {
    expect(COOKIE_CONSENT_RESET_DESCRIPTION).toContain(
      "cancellare solo la scelta cookie salvata"
    );
    expect(COOKIE_CONSENT_RESET_DESCRIPTION).toContain("riaprire il banner");
    expect(COOKIE_CONSENT_RESET_DESCRIPTION).toContain(
      "analytics resta attivo solo dopo consenso"
    );
  });

  it("labels and reports cookie reset state clearly", () => {
    expect(getCookieConsentResetButtonLabel()).toBe(
      "Riapri banner cookie e modifica consenso"
    );
    expect(getCookieConsentResetStatus("all")).toContain(
      "Scelta cookie salvata"
    );
    expect(getCookieConsentResetStatus(null)).toContain(
      "Nessuna scelta cookie salvata"
    );
    expect(COOKIE_CONSENT_RESET_DONE_STATUS).toContain(
      "Scelta cookie cancellata"
    );
  });
});
