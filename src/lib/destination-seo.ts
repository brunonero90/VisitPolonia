import { siteConfig } from "@/lib/seo";
import type { DestinationGuide } from "@/lib/data/destination-guides";
import { getDestinationBySlug } from "@/lib/data/destinations";
import { getPolandImage } from "@/lib/data/images";

export function getDestinationBreadcrumbJsonLd(guide: DestinationGuide) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Destinazioni",
        item: `${siteConfig.url}/#destinazioni`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.cityName,
        item: `${siteConfig.url}/destinations/${guide.slug}`,
      },
    ],
  };
}

export function getTouristDestinationJsonLd(guide: DestinationGuide) {
  const dest = getDestinationBySlug(guide.slug);
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: guide.cityName,
    description: guide.metaDescription,
    url: `${siteConfig.url}/destinations/${guide.slug}`,
    image: dest?.image ?? getPolandImage(guide.hero.imageKey, 1200),
    touristType: guide.hero.bestFor,
    containedInPlace: {
      "@type": "Country",
      name: "Poland",
    },
  };
}

export function getFaqPageJsonLd(guide: DestinationGuide) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
