import { describe, expect, it } from "vitest";
import {
  BUDGET_HANDOFF_TITLE,
  getBudgetDestinationHandoffLabel,
  getBudgetEmailHandoffSummary,
  getBudgetResultLabel,
  getBudgetRouteHandoffLabel,
  getBudgetRouteHandoffSummary,
  getTripDaysValueText,
} from "@/lib/budget-result";

describe("budget result semantics", () => {
  it("summarizes the estimate for live announcements", () => {
    expect(
      getBudgetResultLabel({
        originName: "Milano",
        destinationName: "Cracovia",
        totalRange: "EUR 240-360",
        days: 4,
        styleLabel: "Medio",
      })
    ).toBe(
      "Stima aggiornata: Milano verso Cracovia, EUR 240-360, 4 giorni, stile medio."
    );
  });

  it("formats range value text as days", () => {
    expect(getTripDaysValueText(7)).toBe("7 giorni");
  });

  it("clarifies email summaries without guaranteed price claims", () => {
    const live = getBudgetEmailHandoffSummary(true);
    const demo = getBudgetEmailHandoffSummary(false);

    expect(live).toContain("riepilogo della stima");
    expect(live).toContain("non un'offerta garantita");
    expect(demo).toContain("Modalita demo");
    expect(demo).toContain("Nessun prezzo garantito");
  });

  it("labels budget result next actions as editorial handoffs", () => {
    const routeInput = {
      originName: "Milano",
      destinationName: "Cracovia",
    };

    expect(BUDGET_HANDOFF_TITLE).toBe("Prossimi passi");
    expect(getBudgetRouteHandoffSummary(routeInput)).toBe(
      "La guida voli Milano - Cracovia spiega rotta e mesi migliori; verifica prezzo finale, orari e bagaglio sul partner prima di acquistare."
    );
    expect(getBudgetRouteHandoffLabel(routeInput)).toContain(
      "verifica prezzo finale e bagaglio sul partner"
    );
    expect(getBudgetDestinationHandoffLabel("Cracovia")).toBe(
      "Apri guida editoriale a Cracovia per pianificare il viaggio dopo la stima."
    );
  });
});
