import { describe, expect, it } from "vitest";
import {
  BLOG_CTA_TRUST_NOTE,
  getBlogArticleLabel,
  getBlogBackLinkLabel,
  getBlogBudgetCtaLabel,
  getBlogIndexSectionHeadingId,
  getBlogPostCardDescriptionId,
  getBlogPostCardTitleId,
  getBlogReadArticleLabel,
  getBlogRelatedLinkLabel,
  getBlogSectionHeadingId,
} from "@/lib/blog-semantics";

describe("blog semantics", () => {
  it("creates article and navigation labels", () => {
    const title = "Weekend a Cracovia: budget 2026";

    expect(getBlogArticleLabel(title)).toBe(`Articolo: ${title}`);
    expect(getBlogBackLinkLabel(title)).toBe(`Torna al blog da ${title}`);
    expect(getBlogReadArticleLabel(title)).toBe(
      `Leggi l'articolo: ${title}`
    );
  });

  it("creates stable ids for cards and article sections", () => {
    expect(getBlogSectionHeadingId("costo")).toBe(
      "blog-section-costo-heading"
    );
    expect(getBlogPostCardTitleId("weekend-krakow-2026")).toBe(
      "blog-card-weekend-krakow-2026-title"
    );
    expect(getBlogPostCardDescriptionId("weekend-krakow-2026")).toBe(
      "blog-card-weekend-krakow-2026-description"
    );
    expect(getBlogIndexSectionHeadingId("Guide ai costi weekend")).toBe(
      "blog-index-guide-ai-costi-weekend-heading"
    );
  });

  it("keeps blog CTAs clear about estimates and booking handoff", () => {
    expect(BLOG_CTA_TRUST_NOTE).toContain("Guide editoriali");
    expect(BLOG_CTA_TRUST_NOTE).toContain("non vende viaggi");
    expect(BLOG_CTA_TRUST_NOTE).toContain("non garantisce prezzi");
    expect(getBlogBudgetCtaLabel()).toBe(
      "Calcola il budget per la Polonia con stime indicative, non prezzi garantiti."
    );
    expect(
      getBlogRelatedLinkLabel(
        "Voli da Milano a Cracovia",
        "/voli/milano/krakow"
      )
    ).toContain("verifica finale sul partner");
    expect(
      getBlogRelatedLinkLabel("Pianifica il viaggio", "/trip-designer")
    ).toContain("senza prenotazione diretta");
  });
});
