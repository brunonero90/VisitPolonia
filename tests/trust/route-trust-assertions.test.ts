import { describe, expect, it } from "vitest";
import {
  ROUTE_CTA_REQUIRED_TARGETS,
  getRouteTrustFailures,
  ROUTE_TRUST_REQUIRED_TEXT,
} from "../../scripts/lib/trust-utils.mjs";

describe("route trust crawl assertions", () => {
  it("passes when route pages include required trust copy", () => {
    const html = [
      ...ROUTE_TRUST_REQUIRED_TEXT,
      ...ROUTE_CTA_REQUIRED_TARGETS.map((item) => item.target),
    ].join(" ");

    expect(getRouteTrustFailures("/voli/milano/krakow", html)).toEqual([]);
  });

  it("reports missing route trust copy", () => {
    expect(getRouteTrustFailures("/voli/milano/krakow", "")).toContain(
      'Missing route trust text: "Prezzo stimato"'
    );
  });

  it("reports direct booking and guarantee claims on route pages", () => {
    const html = `${[
      ...ROUTE_TRUST_REQUIRED_TEXT,
      ...ROUTE_CTA_REQUIRED_TARGETS.map((item) => item.target),
    ].join(" ")} Checkout prezzo garantito pagamento su VisitPolonia`;

    expect(getRouteTrustFailures("/voli/milano/krakow", html)).toEqual(
      expect.arrayContaining([
        "Forbidden booking claim matched: /\\bcheckout\\b/i",
        "Forbidden booking claim matched: /pagamento\\s+su\\s+VisitPolonia/i",
        "Forbidden booking claim matched: /prezzo\\s+garantito/i",
      ])
    );
  });

  it("reports missing high-intent route CTA targets", () => {
    const html = ROUTE_TRUST_REQUIRED_TEXT.join(" ");

    expect(getRouteTrustFailures("/voli/milano/krakow", html)).toEqual(
      expect.arrayContaining([
        "Missing route CTA target: Skyscanner affiliate CTA (https://www.skyscanner.it/transport/flights/)",
        "Missing route CTA target: Trip planner CTA (/trip-designer?prompt=)",
        "Missing route CTA target: Destination guide CTA (/destinations/)",
        "Missing route CTA target: Budget calculator CTA (/strumenti/budget-viaggio-polonia)",
      ])
    );
  });

  it("does not apply route assertions to non-route pages", () => {
    expect(getRouteTrustFailures("/privacy", "Checkout")).toEqual([]);
  });
});
