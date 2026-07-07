export const COMPARISON_CTA_TRUST_NOTE =
  "Scelte editoriali e stime indicative: VisitPolonia non vende biglietti, non garantisce prezzi e usa guide e partner solo per verificare disponibilita.";

export function getComparisonArticleLabel(title: string) {
  return `Confronto dettagliato: ${title}`;
}

export function getComparisonCtaTrustDescription(action: string) {
  return `${action}. ${COMPARISON_CTA_TRUST_NOTE}`;
}

export function getComparisonBackLinkLabel(title: string) {
  return `Torna a tutti i confronti dopo aver letto ${title}`;
}

export function getComparisonSectionHeadingId(sectionId: string) {
  return `comparison-section-${sectionId}-heading`;
}

export function getComparisonCardHeadingId(href: string) {
  return `comparison-card-${getComparisonSlug(href)}-heading`;
}

export function getComparisonCardDescriptionId(href: string) {
  return `comparison-card-${getComparisonSlug(href)}-description`;
}

function getComparisonSlug(href: string) {
  const parts = href.split("/").filter(Boolean);
  const slug = parts[parts.length - 1] ?? "comparison";

  return slug.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
}
