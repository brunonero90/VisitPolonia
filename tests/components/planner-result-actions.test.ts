import { describe, expect, it } from "vitest";
import {
  getPlannerResultBudgetLabel,
  getPlannerResultContactHref,
  getPlannerResultContactLabel,
  getPlannerResultFlightsHref,
  getPlannerResultFlightsLabel,
  PLANNER_RESULT_BUDGET_HREF,
} from "@/lib/planner-result-actions";

describe("planner result actions", () => {
  it("keeps flight result actions tied to imported origin when present", () => {
    expect(getPlannerResultFlightsHref("milano")).toBe("/flights?from=milano");
    expect(getPlannerResultFlightsLabel("milano")).toBe(
      "Cerca voli dal punto di partenza milano"
    );
  });

  it("falls back to general flights when no origin was imported", () => {
    expect(getPlannerResultFlightsHref()).toBe("/flights");
    expect(getPlannerResultFlightsLabel()).toBe(
      "Cerca voli per questo itinerario"
    );
  });

  it("links planner results to the budget calculator", () => {
    expect(PLANNER_RESULT_BUDGET_HREF).toBe(
      "/strumenti/budget-viaggio-polonia"
    );
    expect(getPlannerResultBudgetLabel()).toBe(
      "Apri il calcolatore budget per affinare la stima"
    );
  });

  it("builds a contextual contact handoff", () => {
    const href = getPlannerResultContactHref({
      title: "Weekend a Cracovia",
      destinationName: "Cracovia",
    });

    expect(href).toContain("mailto:info@visitpolonia.it");
    expect(decodeURIComponent(href)).toContain(
      "Consiglio su Weekend a Cracovia"
    );
    expect(decodeURIComponent(href)).toContain(
      "Destinazione principale: Cracovia."
    );
  });

  it("labels contact action with itinerary context", () => {
    expect(getPlannerResultContactLabel("Weekend a Cracovia")).toBe(
      "Scrivi a VisitPolonia per consigli su Weekend a Cracovia"
    );
  });
});
