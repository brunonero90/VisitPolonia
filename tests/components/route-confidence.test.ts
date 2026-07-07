import { describe, expect, it } from "vitest";
import {
  getRouteDetailActionLabel,
  getRouteFactSummary,
  getRoutePriceLabel,
  ROUTE_CONFIDENCE_NOTE,
} from "@/lib/route-confidence";

describe("route confidence copy", () => {
  it("labels route prices as estimates", () => {
    expect(
      getRoutePriceLabel({
        originName: "Milano",
        destinationName: "Cracovia",
        priceFrom: "da EUR 49",
      })
    ).toBe("Prezzo stimato Milano - Cracovia: da EUR 49.");
  });

  it("summarizes route facts with verification guidance", () => {
    expect(
      getRouteFactSummary({
        originName: "Milano",
        destinationName: "Cracovia",
        priceFrom: "da EUR 49",
        duration: "2h 00m",
        flightTypeLabel: "Diretto",
        airportCode: "KRK",
      })
    ).toBe(
      `Milano - Cracovia: da EUR 49, 2h 00m, Diretto, aeroporto KRK. ${ROUTE_CONFIDENCE_NOTE}`
    );
  });

  it("names detail actions with both cities", () => {
    expect(
      getRouteDetailActionLabel({
        originName: "Roma",
        destinationName: "Varsavia",
      })
    ).toBe("Apri dettagli rotta Roma - Varsavia");
  });
});
