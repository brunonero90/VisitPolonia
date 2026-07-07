import { describe, expect, it } from "vitest";
import {
  getDestinationArticleLabel,
  getDestinationBackLinkLabel,
  getDestinationFlightsLabel,
  getDestinationQuickFactsLabel,
  getDestinationRelatedDestinationLabel,
  getDestinationRelatedExperienceLabel,
  getDestinationRouteCardLabel,
  getDestinationTripDesignerLabel,
} from "@/lib/destination-wayfinding";

describe("destination wayfinding", () => {
  it("creates destination guide navigation labels", () => {
    expect(getDestinationArticleLabel("Cracovia")).toBe(
      "Guida di viaggio per Cracovia"
    );
    expect(getDestinationBackLinkLabel("Cracovia")).toBe(
      "Torna a tutte le destinazioni dalla guida di Cracovia"
    );
    expect(getDestinationTripDesignerLabel("Cracovia")).toBe(
      "Crea un itinerario per Cracovia"
    );
    expect(getDestinationFlightsLabel("Cracovia")).toBe(
      "Vedi voli per Cracovia"
    );
    expect(getDestinationQuickFactsLabel("Cracovia")).toBe(
      "Dati rapidi per pianificare Cracovia"
    );
  });

  it("summarizes route and related-card links", () => {
    expect(
      getDestinationRouteCardLabel({
        originName: "Milano",
        destinationName: "Cracovia",
        priceFrom: "da EUR 49",
        duration: "1h 50m",
        flightTypeLabel: "Volo diretto",
      })
    ).toBe("Rotta Milano verso Cracovia: da EUR 49, 1h 50m, volo diretto.");

    expect(getDestinationRelatedExperienceLabel("Cracovia", "Mercatini")).toBe(
      "Scopri Mercatini dopo la guida di Cracovia"
    );
    expect(getDestinationRelatedDestinationLabel("Cracovia", "Danzica")).toBe(
      "Apri la guida di Danzica dopo Cracovia"
    );
  });
});
