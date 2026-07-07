import { describe, expect, it } from "vitest";
import {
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
    expect(disclosure.toLowerCase()).not.toContain("checkout");
    expect(disclosure.toLowerCase()).not.toContain("garantit");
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
    expect(disclosure.toLowerCase()).not.toContain("garantit");
  });

  it("creates stable disclosure ids for aria descriptions", () => {
    expect(getAffiliateDisclosureId("Skyscanner", "milano-krakow")).toBe(
      "skyscanner-milano-krakow-affiliate-disclosure"
    );
  });
});
