import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { DestinationViewTracker } from "@/components/analytics/destination-view-tracker";
import { destinations } from "@/lib/data/destinations";
import {
  getDestinationGuide,
  getAllGuideSlugs,
} from "@/lib/data/destination-guides";
import { getBestDepartureCitiesForDestination } from "@/lib/data/flight-routes";
import { destinationParamsSchema } from "@/lib/validation";
import {
  getDestinationBreadcrumbJsonLd,
  getFaqPageJsonLd,
  getTouristDestinationJsonLd,
} from "@/lib/destination-seo";
import { siteConfig } from "@/lib/seo";
import { DestinationHero } from "@/components/destination/destination-hero";
import { QuickFacts } from "@/components/destination/quick-facts";
import { WhyVisit } from "@/components/destination/why-visit";
import { TopAttractions } from "@/components/destination/top-attractions";
import { SuggestedItineraries } from "@/components/destination/suggested-itineraries";
import { CityFoodSection } from "@/components/destination/city-food-section";
import { WhereToStay } from "@/components/destination/where-to-stay";
import { PracticalTips } from "@/components/destination/practical-tips";
import { CostBreakdown } from "@/components/destination/cost-breakdown";
import { DestinationFlightRoutes } from "@/components/destination/destination-flight-routes";
import { DestinationFaq } from "@/components/destination/destination-faq";
import { DestinationInternalLinks } from "@/components/destination/destination-internal-links";
import { getDestinationArticleLabel } from "@/lib/destination-wayfinding";

interface DestinationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const parsed = destinationParamsSchema.safeParse({ slug });
  if (!parsed.success) return { title: "Destinazione non trovata" };

  const guide = getDestinationGuide(slug);
  const destination = destinations.find((d) => d.slug === slug);

  if (!guide || !destination) return { title: "Destinazione non trovata" };

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: [
      guide.cityName,
      `viaggio ${guide.cityName}`,
      `voli ${guide.cityName}`,
      "Polonia",
      "guida italiana",
    ],
    openGraph: {
      title: `${guide.metaTitle} | ${siteConfig.name}`,
      description: guide.metaDescription,
      url: `${siteConfig.url}/destinations/${slug}`,
      type: "article",
      images: [
        {
          url: destination.image,
          width: 1200,
          height: 630,
          alt: destination.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [{ url: destination.image, alt: destination.imageAlt }],
    },
    alternates: {
      canonical: `${siteConfig.url}/destinations/${slug}`,
    },
  };
}

export default async function DestinationPage({
  params,
}: DestinationPageProps) {
  const { slug } = await params;
  const parsed = destinationParamsSchema.safeParse({ slug });
  if (!parsed.success) notFound();

  const guide = getDestinationGuide(slug);

  if (!guide || !getAllGuideSlugs().includes(slug)) {
    notFound();
  }

  const bestRoute = getBestDepartureCitiesForDestination(slug, 1)[0];
  const flightsHref = bestRoute
    ? `/flights?from=${bestRoute.originId}`
    : "/flights";

  const breadcrumbJsonLd = getDestinationBreadcrumbJsonLd(guide);
  const touristJsonLd = getTouristDestinationJsonLd(guide);
  const faqJsonLd = getFaqPageJsonLd(guide);

  return (
    <article
      className="bg-white"
      aria-label={getDestinationArticleLabel(guide.cityName)}
    >
      <DestinationViewTracker slug={slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(touristJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <DestinationHero guide={guide} flightsHref={flightsHref} />

      <Container className="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          <div className="lg:col-span-2">
            <p
              id="destination-guide-summary"
              className="text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {guide.hero.subtitle}
            </p>
          </div>
          <QuickFacts guide={guide} />
        </div>
      </Container>

      <WhyVisit guide={guide} />
      <TopAttractions guide={guide} />
      <SuggestedItineraries guide={guide} />
      <CityFoodSection guide={guide} />
      <WhereToStay guide={guide} />
      <PracticalTips guide={guide} />
      <CostBreakdown guide={guide} />
      <DestinationFlightRoutes guide={guide} />
      <DestinationFaq guide={guide} />
      <DestinationInternalLinks guide={guide} />
    </article>
  );
}
