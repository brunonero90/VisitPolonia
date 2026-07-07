import type { FlightRoute } from "@/lib/data/flight-routes";
import { getRoutePagePath } from "@/lib/data/launch-routes";
import { siteConfig } from "@/lib/seo";

function getRouteUrl(route: FlightRoute): string {
  return `${siteConfig.url}${getRoutePagePath(route.originId, route.destinationId)}`;
}

function getFactListItem(position: number, name: string, description: string) {
  return {
    "@type": "ListItem",
    position,
    name,
    description,
  };
}

export function getRouteBreadcrumbJsonLd(route: FlightRoute) {
  const routeUrl = getRouteUrl(route);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: siteConfig.name,
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Voli Italia - Polonia",
        item: `${siteConfig.url}/flights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Voli ${route.originName} - ${route.destinationName}`,
        item: routeUrl,
      },
    ],
  };
}

export function getRouteWebPageJsonLd(route: FlightRoute) {
  const routeUrl = getRouteUrl(route);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${routeUrl}#webpage`,
    url: routeUrl,
    name: `Voli da ${route.originName} a ${route.destinationName} - prezzi e consigli`,
    description: `Stime di prezzo, mesi migliori e consigli pratici per volare da ${route.originName} verso ${route.destinationName}.`,
    inLanguage: "it-IT",
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    about: [
      {
        "@type": "City",
        name: route.originName,
      },
      {
        "@type": "City",
        name: route.destinationName,
      },
      {
        "@type": "Airport",
        name: route.airportName,
        iataCode: route.airportCode,
      },
    ],
    mainEntity: {
      "@type": "ItemList",
      name: `Dati rotta ${route.originName} - ${route.destinationName}`,
      itemListElement: [
        getFactListItem(1, "Prezzo stimato", route.priceFrom),
        getFactListItem(2, "Durata stimata", route.duration),
        getFactListItem(3, "Tipo di volo", route.flightTypeLabel),
        getFactListItem(4, "Mese piu economico", route.cheapestMonth),
        getFactListItem(5, "Compagnie frequenti", route.airlines.join(", ")),
      ],
    },
  };
}
