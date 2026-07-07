import { describe, expect, it } from "vitest";
import {
  getMapCityCloseLabel,
  getMapCityMarkerLabel,
  isMapMarkerActivationKey,
} from "@/lib/map-interaction";

describe("map interaction policy", () => {
  it("activates city markers with Enter or Space", () => {
    expect(isMapMarkerActivationKey("Enter")).toBe(true);
    expect(isMapMarkerActivationKey(" ")).toBe(true);
    expect(isMapMarkerActivationKey("Tab")).toBe(false);
  });

  it("announces available marker action", () => {
    expect(getMapCityMarkerLabel("Krakow", false)).toContain(
      "mostrare dettagli"
    );
  });

  it("announces selected marker action", () => {
    expect(getMapCityMarkerLabel("Krakow", true)).toContain("Dettagli aperti");
    expect(getMapCityMarkerLabel("Krakow", true)).toContain("chiudere");
  });

  it("names the close action by city", () => {
    expect(getMapCityCloseLabel("Krakow")).toBe("Chiudi dettagli Krakow");
  });
});
