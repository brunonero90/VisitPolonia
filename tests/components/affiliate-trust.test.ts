import { describe, expect, it } from "vitest";
import {
  AFFILIATE_CLICK_CONSENT_NOTE,
  getAffiliateAriaLabel,
  getAffiliateCompactDisclosure,
  getAffiliateDisclosure,
  getAffiliateDisclosureId,
} from "@/lib/affiliate-trust";

describe("affiliate trust copy", () => {
  it("discloses external partner flow without checkout claims", () => {
    const disclosure = getAffiliateDisclosure("Skyscanner");

    expect(disclosure).toContain("Link affiliato");
    expect(disclosure).toContain("VisitPolonia non vende biglietti");
    expect(disclosure).toContain("prezzi e disponibilita possono cambiare");
    expect(disclosure).toContain("Solo con consenso analytics");
    expect(disclosure).toContain("partner, rotta e pagina");
    expect(disclosure).toContain("prezzo e acquisto restano sul partner");
    expect(disclosure.toLowerCase()).not.toContain("checkout");
    expect(disclosure.toLowerCase()).not.toContain("garantit");
  });

  it("keeps affiliate click measurement consent-gated and non-transactional", () => {
    expect(AFFILIATE_CLICK_CONSENT_NOTE).toContain(
      "Solo con consenso analytics"
    );
    expect(AFFILIATE_CLICK_CONSENT_NOTE).toContain("partner, rotta e pagina");
    expect(AFFILIATE_CLICK_CONSENT_NOTE).toContain(
      "prezzo e acquisto restano sul partner"
    );
    expect(AFFILIATE_CLICK_CONSENT_NOTE).not.toContain("email");
  });

  it("labels route-specific affiliate links as external and sponsored", () => {
    expect(
      getAffiliateAriaLabel({
        provider: "Skyscanner",
        originName: "Milano",
        destinationName: "Cracovia",
      })
    ).toBe(
      "Apri Skyscanner in una nuova scheda per confrontare prezzi da Milano a Cracovia. Link affiliato; VisitPolonia non vende biglietti."
    );
  });

  it("keeps compact affiliate disclosure aligned with the full trust promise", () => {
    const disclosure = getAffiliateCompactDisclosure("Skyscanner");

    expect(disclosure).toContain("Link affiliato");
    expect(disclosure).toContain("si apre Skyscanner");
    expect(disclosure).toContain("VisitPolonia non vende biglietti");
    expect(disclosure).toContain("commissioni non aumentano il prezzo");
    expect(disclosure).toContain("Solo con consenso analytics");
    expect(disclosure.toLowerCase()).not.toContain("garantit");
  });

  it("creates stable disclosure ids for aria descriptions", () => {
    expect(getAffiliateDisclosureId("Skyscanner", "milano-krakow")).toBe(
      "skyscanner-milano-krakow-affiliate-disclosure"
    );
  });
});
