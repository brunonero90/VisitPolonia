import { describe, expect, it } from "vitest";
import {
  getCookiePolicyLinkLabel,
  getGdprPolicyLinkLabel,
  getPrivacyPolicyLinkLabel,
  PRIVACY_COOKIE_CONSENT_NOTE,
  PRIVACY_WAYFINDING_NOTE,
} from "@/lib/privacy-wayfinding";

describe("privacy wayfinding copy", () => {
  it("maps legal pages to the right user questions", () => {
    expect(PRIVACY_WAYFINDING_NOTE).toContain("dati e newsletter");
    expect(PRIVACY_WAYFINDING_NOTE).toContain("consenso e analytics");
    expect(PRIVACY_WAYFINDING_NOTE).toContain("diritti privacy");
  });

  it("labels email privacy links with the active flow", () => {
    expect(getPrivacyPolicyLinkLabel("newsletter")).toContain(
      "iscrizione newsletter"
    );
    expect(getPrivacyPolicyLinkLabel("budget")).toContain(
      "riepilogo budget via email"
    );
    expect(getPrivacyPolicyLinkLabel("trip")).toContain(
      "riepilogo itinerario via email"
    );
  });

  it("labels cookie and GDPR links by consent and rights intent", () => {
    expect(getCookiePolicyLinkLabel("cookie-banner")).toContain(
      "consenso, analytics e preferenze cookie"
    );
    expect(getCookiePolicyLinkLabel("privacy-page")).toContain(
      "Privacy Policy"
    );
    expect(getGdprPolicyLinkLabel()).toContain("diritti privacy");
    expect(getGdprPolicyLinkLabel()).toContain("contatti sui dati");
  });

  it("keeps Privacy analytics copy linked to cookie controls", () => {
    expect(PRIVACY_COOKIE_CONSENT_NOTE).toContain("cookie analitici");
    expect(PRIVACY_COOKIE_CONSENT_NOTE).toContain("Cookie Policy");
    expect(PRIVACY_COOKIE_CONSENT_NOTE).toContain("riapertura del banner");
  });
});
