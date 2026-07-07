import { describe, expect, it } from "vitest";
import {
  AFFILIATE_ANALYTICS_TRUST_NOTE,
  ANALYTICS_CONSENT_TRUST_NOTE,
  NEWSLETTER_ANALYTICS_TRUST_NOTE,
} from "@/lib/analytics-consent-trust";

describe("analytics consent trust copy", () => {
  it("explains analytics consent without promising hidden tracking", () => {
    expect(ANALYTICS_CONSENT_TRUST_NOTE).toContain("solo con consenso");
    expect(ANALYTICS_CONSENT_TRUST_NOTE).toContain("pagine");
    expect(ANALYTICS_CONSENT_TRUST_NOTE).toContain("ricerche");
    expect(ANALYTICS_CONSENT_TRUST_NOTE).toContain("click affiliati");
    expect(ANALYTICS_CONSENT_TRUST_NOTE).toContain("senza salvare email");
    expect(ANALYTICS_CONSENT_TRUST_NOTE).toContain("contenuti dei moduli");
  });

  it("keeps newsletter analytics separate from email handling", () => {
    expect(NEWSLETTER_ANALYTICS_TRUST_NOTE).toContain("solo la fonte");
    expect(NEWSLETTER_ANALYTICS_TRUST_NOTE).toContain("email serve");
    expect(NEWSLETTER_ANALYTICS_TRUST_NOTE).toContain(
      "non viene inviata agli eventi analytics"
    );
  });

  it("describes affiliate click measurement without purchase claims", () => {
    expect(AFFILIATE_ANALYTICS_TRUST_NOTE).toContain(
      "partner, rotta e pagina"
    );
    expect(AFFILIATE_ANALYTICS_TRUST_NOTE).toContain("prezzo e acquisto");
    expect(AFFILIATE_ANALYTICS_TRUST_NOTE).toContain("restano sui partner");
  });
});
