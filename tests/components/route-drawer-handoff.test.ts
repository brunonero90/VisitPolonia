import { describe, expect, it } from "vitest";
import {
  ROUTE_DRAWER_HANDOFF_TITLE,
  getRoutePartnerHandoffSummary,
  getRoutePlannerHandoffLabel,
  getRoutePlannerHandoffSummary,
} from "@/lib/route-drawer-handoff";

describe("route drawer handoff copy", () => {
  it("explains external partner responsibility without booking claims", () => {
    const summary = getRoutePartnerHandoffSummary("Skyscanner");

    expect(ROUTE_DRAWER_HANDOFF_TITLE).toBe("Prima di scegliere");
    expect(summary).toContain("Partner esterno");
    expect(summary).toContain("Skyscanner gestisce prezzo finale");
    expect(summary).toContain("VisitPolonia non vende biglietti");
    expect(summary.toLowerCase()).not.toContain("checkout");
    expect(summary.toLowerCase()).not.toContain("garantit");
  });

  it("labels the planner CTA as an on-site editorial itinerary", () => {
    const input = {
      originName: "Milano",
      destinationName: "Cracovia",
    };

    expect(getRoutePlannerHandoffSummary(input)).toBe(
      "Resta su VisitPolonia per creare un itinerario editoriale con la rotta Milano - Cracovia; nessuna prenotazione diretta."
    );
    expect(getRoutePlannerHandoffLabel(input)).toBe(
      "Crea itinerario editoriale VisitPolonia con la rotta Milano - Cracovia. Nessuna prenotazione diretta."
    );
  });
});
