import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RouteLandingPage } from "@/components/flights/route-landing-page";
import { getLaunchRoute } from "@/content/launch-routes";
import { LAUNCH_ROUTES } from "@/content/launch-routes";
import { getImageAlt, getPolandImage } from "@/lib/data/images";
import {
  getRouteBreadcrumbJsonLd,
  getRouteWebPageJsonLd,
} from "@/lib/route-seo";
import { siteConfig } from "@/lib/seo";

interface RoutePageProps {
  params: Promise<{ origin: string; destination: string }>;
}

export async function generateStaticParams() {
  return LAUNCH_ROUTES.map(({ origin, destination }) => ({
    origin,
    destination,
  }));
}

export async function generateMetadata({
  params,
}: RoutePageProps): Promise<Metadata> {
  const { origin, destination } = await params;
  const route = getLaunchRoute(origin, destination);
  if (!route) return { title: "Rotta non trovata" };

  const title = `Voli da ${route.originName} a ${route.destinationName} - prezzi e consigli`;
  const description = `Voli da ${route.originName} a ${route.destinationName} ${route.priceFrom}. Stime, mesi migliori e consigli per confrontare. ${route.flightTypeLabel}, circa ${route.duration}.`;
  const image = getPolandImage(route.imageKey, 1200, 90);
  const imageAlt = getImageAlt(route.imageKey, route.destinationName);
  const canonical = `${siteConfig.url}/voli/${origin}/${destination}`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: canonical,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    alternates: {
      canonical,
    },
  };
}

export default async function VoliRoutePage({ params }: RoutePageProps) {
  const { origin, destination } = await params;
  const route = getLaunchRoute(origin, destination);

  if (!route) notFound();

  const breadcrumbJsonLd = getRouteBreadcrumbJsonLd(route);
  const webPageJsonLd = getRouteWebPageJsonLd(route);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <RouteLandingPage route={route} />
    </>
  );
}
