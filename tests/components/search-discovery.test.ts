import { describe, expect, it } from "vitest";
import {
  SEARCH_RESULTS_TRUST_CUES,
  SEARCH_RESULTS_TRUST_HEADING,
  getDiscoveryStoryCtaLabel,
  getDiscoveryStoryDescriptionId,
  getDiscoveryStoryHeadingId,
  getSearchPlannerHint,
  getSearchResultsTrustSummary,
  getSearchSelectionSummary,
  getSearchSubmitLabel,
} from "@/lib/search-discovery";

describe("search and discovery clarity", () => {
  it("summarizes search selections for controls and status text", () => {
    const input = {
      departure: "Milano",
      destinationName: "Cracovia",
      travellers: "2",
      budget: "500",
    };

    expect(getSearchPlannerHint(input)).toBe(
      "2 viaggiatori, destinazione Cracovia, budget fino a EUR 500"
    );
    expect(getSearchSubmitLabel(input)).toBe(
      "Cerca voli da Milano verso Cracovia per 2 viaggiatori, budget fino a EUR 500."
    );
    expect(getSearchSelectionSummary(input)).toBe(
      "Ricerca impostata: partenza Milano, destinazione Cracovia, 2 viaggiatori, budget fino a EUR 500."
    );
  });

  it("creates stable discovery story ids and CTA context", () => {
    expect(getDiscoveryStoryHeadingId(2)).toBe("discovery-story-3-heading");
    expect(getDiscoveryStoryDescriptionId(2)).toBe(
      "discovery-story-3-description"
    );
    expect(
      getDiscoveryStoryCtaLabel("Scopri Cracovia", "Una città di cortili")
    ).toBe("Scopri Cracovia dopo: Una città di cortili");
  });
  it("explains search result prices and next actions without booking claims", () => {
    const summary = getSearchResultsTrustSummary({
      originName: "Milano",
      routeCount: 6,
    });
    const trustCopy = [
      SEARCH_RESULTS_TRUST_HEADING,
      summary,
      ...SEARCH_RESULTS_TRUST_CUES.flatMap((cue) => [
        cue.label,
        cue.description,
      ]),
    ].join(" ");

    expect(summary).toBe(
      "6 rotte da Milano: prezzi stimati editoriali, guide rotta e prossimo passo senza prenotazione diretta."
    );
    expect(trustCopy).toContain("Prezzi indicativi");
    expect(trustCopy).toContain("non tariffe live o garantite");
    expect(trustCopy).toContain("partner");
    expect(trustCopy).toContain("guida rotta");
    expect(trustCopy.toLowerCase()).not.toContain("checkout");
  });

  it("uses a singular route label in search result trust summaries", () => {
    expect(
      getSearchResultsTrustSummary({
        originName: "Bari",
        routeCount: 1,
      })
    ).toBe(
      "1 rotta da Bari: prezzi stimati editoriali, guide rotta e prossimo passo senza prenotazione diretta."
    );
  });
});
