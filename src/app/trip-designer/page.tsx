import type { Metadata } from "next";
import { Suspense } from "react";
import { TripDesignerHero } from "@/components/trip-designer/trip-designer-hero";
import { TripForm } from "@/components/trip-designer/trip-form";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Pianifica il viaggio — Crea il tuo itinerario",
  description:
    "Descrivi il viaggio che sogni e VisitPolonia genera un itinerario di esempio per la Polonia. Stime di voli, hotel e giorno per giorno.",
  openGraph: {
    title: `Pianifica il viaggio | ${siteConfig.name}`,
    description:
      "Itinerari di esempio su misura per la Polonia. Modalità demo — stime indicative.",
  },
  alternates: {
    canonical: `${siteConfig.url}/trip-designer`,
  },
};

interface TripDesignerPageProps {
  searchParams: Promise<{ prompt?: string }>;
}

export default async function TripDesignerPage({
  searchParams,
}: TripDesignerPageProps) {
  const { prompt } = await searchParams;

  return (
    <div className="bg-cream">
      <TripDesignerHero />
      <Suspense>
        <TripForm key={prompt ?? ""} initialPrompt={prompt ?? ""} />
      </Suspense>
    </div>
  );
}
