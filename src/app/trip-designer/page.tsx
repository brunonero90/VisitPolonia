import type { Metadata } from "next";
import { Suspense } from "react";
import { TripDesignerHero } from "@/components/trip-designer/trip-designer-hero";
import { TripForm } from "@/components/trip-designer/trip-form";
import { getPolandImage } from "@/lib/data/images";
import { siteConfig } from "@/lib/seo";

const tripDesignerOgImage = getPolandImage("krakowAerial", 1200, 90);
const tripDesignerOgAlt = "Vista aerea di Kraków all'alba";

export const metadata: Metadata = {
  title: "Pianifica il viaggio - Crea il tuo itinerario",
  description:
    "Descrivi il viaggio che sogni e VisitPolonia genera un itinerario di esempio per la Polonia. Stime di voli, hotel e giorno per giorno.",
  openGraph: {
    title: `Pianifica il viaggio | ${siteConfig.name}`,
    description:
      "Itinerari di esempio su misura per la Polonia. Modalità demo - stime indicative.",
    url: `${siteConfig.url}/trip-designer`,
    type: "website",
    images: [
      {
        url: tripDesignerOgImage,
        width: 1200,
        height: 630,
        alt: tripDesignerOgAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pianifica il viaggio - Crea il tuo itinerario",
    description:
      "Descrivi il viaggio che sogni e crea un itinerario di esempio per la Polonia.",
    images: [{ url: tripDesignerOgImage, alt: tripDesignerOgAlt }],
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
