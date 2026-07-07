import { describe, expect, it } from "vitest";
import { FOOTER_TRUST_NOTE, getFooterLinkLabel } from "@/lib/footer-trust";

describe("footer trust copy", () => {
  it("states editorial estimates, partner links, privacy, and no direct payment", () => {
    expect(FOOTER_TRUST_NOTE).toContain("Guide editoriali");
    expect(FOOTER_TRUST_NOTE).toContain("stime indicative");
    expect(FOOTER_TRUST_NOTE).toContain("link partner");
    expect(FOOTER_TRUST_NOTE).toContain("non vende viaggi");
    expect(FOOTER_TRUST_NOTE).toContain("non gestisce pagamenti");
    expect(FOOTER_TRUST_NOTE).toContain("privacy, cookie e GDPR");
  });

  it("labels service links with estimate and booking handoff context", () => {
    expect(getFooterLinkLabel("Voli", "/flights")).toContain(
      "prezzi stimati"
    );
    expect(
      getFooterLinkLabel("Pianifica il viaggio", "/trip-designer")
    ).toContain("senza prenotazione diretta");
    expect(
      getFooterLinkLabel(
        "Budget viaggio",
        "/strumenti/budget-viaggio-polonia"
      )
    ).toContain("non preventivi o prezzi garantiti");
  });

  it("labels legal links with privacy and no-booking responsibility", () => {
    expect(getFooterLinkLabel("Privacy Policy", "/privacy")).toContain(
      "dati personali"
    );
    expect(getFooterLinkLabel("Termini di servizio", "/terms")).toContain(
      "assenza di prenotazione diretta"
    );
    expect(getFooterLinkLabel("GDPR", "/gdpr")).toContain("diritti privacy");
  });

  it("labels destinations and contact links as editorial or email actions", () => {
    expect(getFooterLinkLabel("Cracovia", "/destinations/krakow")).toContain(
      "guida editoriale"
    );
    expect(
      getFooterLinkLabel(
        "Partner",
        "mailto:info@visitpolonia.it?subject=Partnership"
      )
    ).toContain("via email");
  });
});
