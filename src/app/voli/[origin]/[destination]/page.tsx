import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RouteLandingPage } from "@/components/flights/route-landing-page";
import { getLaunchRoute } from "@/content/launch-routes";
import { LAUNCH_ROUTES } from "@/content/launch-routes";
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

  const title = `Voli da ${route.originName} a ${route.destinationName} — prezzi e consigli`;
  const description = `Voli da ${route.originName} a ${route.destinationName} ${route.priceFrom}. Stime, mesi migliori e consigli per prenotare. ${route.flightTypeLabel}, circa ${route.duration}.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    alternates: {
      canonical: `${siteConfig.url}/voli/${origin}/${destination}`,
    },
  };
}

export default async function VoliRoutePage({ params }: RoutePageProps) {
  const { origin, destination } = await params;
  const route = getLaunchRoute(origin, destination);

  if (!route) notFound();

  return <RouteLandingPage route={route} />;
}
