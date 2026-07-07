export const BLOG_CTA_TRUST_NOTE =
  "Guide editoriali e stime indicative: VisitPolonia non vende viaggi, non garantisce prezzi e rimanda a partner o pagine rotta per verifiche finali.";

export function getBlogArticleLabel(title: string) {
  return `Articolo: ${title}`;
}

export function getBlogBackLinkLabel(title: string) {
  return `Torna al blog da ${title}`;
}

export function getBlogReadArticleLabel(title: string) {
  return `Leggi l'articolo: ${title}`;
}

export function getBlogRelatedLinkLabel(label: string, href: string) {
  if (href.startsWith("/voli/")) {
    return `${label}: apri guida rotta con prezzi stimati e verifica finale sul partner.`;
  }

  if (href === "/strumenti/budget-viaggio-polonia") {
    return `${label}: apri calcolatore con stime indicative, non preventivi garantiti.`;
  }

  if (href.startsWith("/trip-designer")) {
    return `${label}: crea itinerario editoriale senza prenotazione diretta.`;
  }

  if (href.startsWith("/confronta")) {
    return `${label}: apri confronto editoriale tra destinazioni.`;
  }

  return `${label}: apri guida editoriale VisitPolonia.`;
}

export function getBlogBudgetCtaLabel() {
  return "Calcola il budget per la Polonia con stime indicative, non prezzi garantiti.";
}

export function getBlogSectionHeadingId(sectionId: string) {
  return `blog-section-${sectionId}-heading`;
}

export function getBlogPostCardTitleId(slug: string) {
  return `blog-card-${slug}-title`;
}

export function getBlogPostCardDescriptionId(slug: string) {
  return `blog-card-${slug}-description`;
}

export function getBlogIndexSectionHeadingId(heading: string) {
  return `blog-index-${slugify(heading)}-heading`;
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}
