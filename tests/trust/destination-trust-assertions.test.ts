import { describe, expect, it } from "vitest";
import {
  DESTINATION_CTA_REQUIRED_TARGETS,
  DESTINATION_TRUST_REQUIRED_TEXT,
  getDestinationTrustFailures,
} from "../../scripts/lib/trust-utils.mjs";

describe("destination trust crawl assertions", () => {
  it("passes when destination pages include required trust copy and CTA targets", () => {
    const html = [
      ...DESTINATION_TRUST_REQUIRED_TEXT,
      ...DESTINATION_CTA_REQUIRED_TARGETS.map((item) => item.target),
    ].join(" ");

    expect(getDestinationTrustFailures("/destinations/krakow", html)).toEqual(
      []
    );
  });

  it("reports missing destination trust copy", () => {
    const html = DESTINATION_CTA_REQUIRED_TARGETS.map((item) => item.target).join(
      " "
    );

    expect(getDestinationTrustFailures("/destinations/krakow", html)).toContain(
      'Missing destination trust text: "In sintesi"'
    );
  });

  it("reports missing destination CTA targets", () => {
    const html = DESTINATION_TRUST_REQUIRED_TEXT.join(" ");

    expect(getDestinationTrustFailures("/destinations/krakow", html)).toEqual(
      expect.arrayContaining([
        "Missing destination CTA target: Trip planner CTA (/trip-designer?prompt=)",
        "Missing destination CTA target: Flight search CTA (/flights)",
        "Missing destination CTA target: Route guide CTA (/voli/)",
      ])
    );
  });

  it("reports direct booking and guarantee claims on destination pages", () => {
    const html = `${[
      ...DESTINATION_TRUST_REQUIRED_TEXT,
      ...DESTINATION_CTA_REQUIRED_TARGETS.map((item) => item.target),
    ].join(" ")} checkout prezzo garantito pagamento su VisitPolonia`;

    expect(getDestinationTrustFailures("/destinations/krakow", html)).toEqual(
      expect.arrayContaining([
        "Forbidden booking claim matched: /\\bcheckout\\b/i",
        "Forbidden booking claim matched: /pagamento\\s+su\\s+VisitPolonia/i",
        "Forbidden booking claim matched: /prezzo\\s+garantito/i",
      ])
    );
  });

  it("does not apply destination assertions to non-destination pages", () => {
    expect(getDestinationTrustFailures("/voli/milano/krakow", "")).toEqual([]);
  });
});
