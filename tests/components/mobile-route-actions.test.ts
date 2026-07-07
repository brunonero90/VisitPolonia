import { describe, expect, it } from "vitest";
import {
  getMobileRouteActionsLabel,
  getMobileRoutePlannerLabel,
} from "@/lib/mobile-route-actions";

describe("mobile route actions", () => {
  it("labels the mobile action group with both cities", () => {
    expect(
      getMobileRouteActionsLabel({
        originName: "Milano",
        destinationName: "Cracovia",
      })
    ).toBe("Azioni rapide per la rotta Milano - Cracovia");
  });

  it("labels the mobile planner action with route context", () => {
    expect(
      getMobileRoutePlannerLabel({
        originName: "Roma",
        destinationName: "Varsavia",
      })
    ).toBe("Crea itinerario mobile per Roma - Varsavia");
  });
});
