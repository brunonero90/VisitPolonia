import { describe, expect, it } from "vitest";
import {
  getDestinationMobileScanFacts,
  getDestinationMobileScanLabel,
} from "@/lib/destination-mobile-scan";
import type { DestinationGuide } from "@/lib/data/destination-guides";

const guide = {
  cityName: "Cracovia",
  quickFacts: {
    idealDuration: "2-4 giorni",
    flightDistance: "1h 50m da Milano",
    weekendBudget: "EUR 180-320 a coppia",
  },
} as DestinationGuide;

describe("destination mobile scan", () => {
  it("builds compact first-screen facts from destination guide data", () => {
    expect(getDestinationMobileScanFacts(guide)).toEqual([
      { label: "Durata", value: "2-4 giorni" },
      { label: "Volo", value: "1h 50m da Milano" },
      { label: "Budget", value: "EUR 180-320 a coppia" },
    ]);
  });

  it("labels the mobile scan region for assistive tech", () => {
    expect(getDestinationMobileScanLabel("Cracovia")).toBe(
      "Dati essenziali per visitare Cracovia"
    );
  });
});
