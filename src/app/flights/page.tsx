import type { Metadata } from "next";
import { Suspense } from "react";
import { FlightsHero } from "@/components/flights/flights-hero";
import { FlightsPageContent } from "@/components/flights/flights-page-content";
import { parseFlightsCityParam } from "@/lib/parse-flights-param";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Voli economici Italia → Polonia",
  description:
    "Confronta rotte e prezzi stimati dall'Italia alla Polonia. Da Milano, Roma, Napoli e altre città verso Cracovia, Varsavia, Danzica e oltre.",
  keywords: [
    "voli Polonia",
    "voli Milano Polonia",
    "voli Roma Polonia",
    "voli economici Polonia",
    "Ryanair Polonia",
    "Wizz Air Polonia",
    "Cracovia voli",
    "Varsavia voli",
  ],
  openGraph: {
    title: `Voli Italia → Polonia | ${siteConfig.name}`,
    description:
      "Scopri le rotte più convenienti dall'Italia alla Polonia con stime di prezzo e mesi migliori.",
  },
  alternates: {
    canonical: `${siteConfig.url}/flights`,
  },
};

interface FlightsPageProps {
  searchParams: Promise<{ from?: string }>;
}

export default async function FlightsPage({ searchParams }: FlightsPageProps) {
  const { from } = await searchParams;
  const initialCity = parseFlightsCityParam(from) ?? "milano";

  return (
    <div className="bg-cream">
      <FlightsHero />
      <Suspense>
        <FlightsPageContent key={initialCity} initialCity={initialCity} />
      </Suspense>
    </div>
  );
}
