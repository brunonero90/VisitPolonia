import { describe, expect, it } from "vitest";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
  getCookieConsentActionLabel,
  getCookieConsentCloseLabel,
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
});
