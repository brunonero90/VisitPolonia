import { describe, expect, it } from "vitest";
import { getLaunchRoute } from "@/lib/data/launch-routes";
import {
  getRouteBreadcrumbJsonLd,
  getRouteWebPageJsonLd,
} from "@/lib/route-seo";

function getTestRoute() {
  const route = getLaunchRoute("milano", "krakow");
  if (!route) throw new Error("Expected Milano-Krakow launch route");
  return route;
}

describe("route structured data", () => {
  it("builds canonical breadcrumbs for flight route pages", () => {
    const route = getTestRoute();
    const jsonLd = getRouteBreadcrumbJsonLd(route);

    expect(jsonLd).toMatchObject({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { position: 1, name: "VisitPolonia", item: "https://visitpolonia.it" },
        {
          position: 2,
          name: "Voli Italia - Polonia",
          item: "https://visitpolonia.it/flights",
        },
        {
          position: 3,
          name: "Voli Milano - Cracovia",
          item: "https://visitpolonia.it/voli/milano/krakow",
        },
      ],
    });
  });

  it("describes route facts without booking claims", () => {
    const route = getTestRoute();
    const jsonLd = getRouteWebPageJsonLd(route);

    expect(jsonLd).toMatchObject({
      "@context": "https://schema.org",
      "@type": "WebPage",
      url: "https://visitpolonia.it/voli/milano/krakow",
      inLanguage: "it-IT",
      about: expect.arrayContaining([
        { "@type": "City", name: "Milano" },
        { "@type": "City", name: "Cracovia" },
        expect.objectContaining({ "@type": "Airport", iataCode: "KRK" }),
      ]),
    });
    expect(JSON.stringify(jsonLd)).not.toContain("Offer");
  });

  it("serializes clean JSON-LD values", () => {
    const route = getTestRoute();
    const jsonLd = getRouteWebPageJsonLd(route);
    const serialized = JSON.stringify(jsonLd);

    expect(serialized).toContain("Prezzo stimato");
    expect(serialized).toContain(route.priceFrom);
    expect(serialized).not.toContain("undefined");
  });
});
