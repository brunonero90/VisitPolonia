import { describe, expect, it } from "vitest";
import {
  COMPARISON_CTA_TRUST_NOTE,
  getComparisonArticleLabel,
  getComparisonBackLinkLabel,
  getComparisonCardDescriptionId,
  getComparisonCardHeadingId,
  getComparisonCtaTrustDescription,
  getComparisonSectionHeadingId,
} from "@/lib/comparison-semantics";

describe("comparison semantics", () => {
  it("creates stable labels for comparison article navigation", () => {
    expect(
      getComparisonArticleLabel("Polonia vs Croazia: quale scegliere?")
    ).toBe("Confronto dettagliato: Polonia vs Croazia: quale scegliere?");

    expect(
      getComparisonBackLinkLabel("Polonia vs Croazia: quale scegliere?")
    ).toBe(
      "Torna a tutti i confronti dopo aver letto Polonia vs Croazia: quale scegliere?"
    );
  });

  it("creates stable ids for section headings and hub cards", () => {
    expect(getComparisonSectionHeadingId("voli")).toBe(
      "comparison-section-voli-heading"
    );
    expect(getComparisonCardHeadingId("/confronta/polonia-vs-praga")).toBe(
      "comparison-card-polonia-vs-praga-heading"
    );
    expect(getComparisonCardDescriptionId("/confronta/polonia-vs-praga")).toBe(
      "comparison-card-polonia-vs-praga-description"
    );
  });

  it("keeps comparison CTAs clear about editorial estimates", () => {
    const description = getComparisonCtaTrustDescription(
      "Calcola il budget per la Polonia"
    );

    expect(COMPARISON_CTA_TRUST_NOTE).toContain("stime indicative");
    expect(COMPARISON_CTA_TRUST_NOTE).toContain(
      "VisitPolonia non vende biglietti"
    );
    expect(COMPARISON_CTA_TRUST_NOTE).toContain("non garantisce prezzi");
    expect(description).toContain("Calcola il budget per la Polonia");
    expect(description.toLowerCase()).not.toContain("checkout");
  });
});
