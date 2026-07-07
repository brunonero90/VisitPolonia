import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plane, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";
import type { DestinationGuide } from "@/lib/data/destination-guides";
import { buildTripDesignerUrlFromGuide } from "@/lib/data/destination-guides";
import {
  getDestinationBackLinkLabel,
  getDestinationFlightsLabel,
  getDestinationTripDesignerLabel,
} from "@/lib/destination-wayfinding";
import {
  getDestinationMobileScanFacts,
  getDestinationMobileScanLabel,
} from "@/lib/destination-mobile-scan";
import { cn } from "@/lib/utils";

interface DestinationHeroProps {
  guide: DestinationGuide;
  flightsHref?: string;
}

export function DestinationHero({ guide, flightsHref = "/flights" }: DestinationHeroProps) {
  const tripUrl = buildTripDesignerUrlFromGuide(guide);
  const mobileScanFacts = getDestinationMobileScanFacts(guide);

  return (
    <header
      className="relative min-h-[55vh] overflow-hidden bg-charcoal"
      aria-labelledby="destination-hero-title"
      aria-describedby="destination-hero-subtitle"
    >
      <Image
        src={getPolandImage(guide.hero.imageKey, 2400, 90)}
        alt={guide.hero.imageAlt}
        fill
        priority
        placeholder="blur"
        blurDataURL={IMAGE_BLUR}
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/30" />

      <Container className="relative flex min-h-[55vh] flex-col justify-end pb-8 pt-28 md:pb-16">
        <Link
          href="/#destinazioni"
          className="mb-6 inline-flex w-fit items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-white"
          aria-label={getDestinationBackLinkLabel(guide.cityName)}
        >
          <ArrowLeft className="size-4" aria-hidden />
          Tutte le destinazioni
        </Link>

        <div className="flex flex-wrap gap-2">
          {guide.hero.bestFor.map((label) => (
            <Badge
              key={label}
              className="border-0 bg-white/15 text-white backdrop-blur-sm"
            >
              {label}
            </Badge>
          ))}
        </div>

        <h1
          id="destination-hero-title"
          className="mt-4 max-w-4xl font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl"
        >
          {guide.hero.title}
        </h1>
        <p
          id="destination-hero-subtitle"
          className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl"
        >
          {guide.hero.subtitle}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={tripUrl}
            className={cn(
              buttonVariants({ size: "lg" }),
              "cta-glow h-12 rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
            )}
            aria-label={getDestinationTripDesignerLabel(guide.cityName)}
          >
            <Sparkles className="size-4" aria-hidden />
            Crea itinerario
          </Link>
          <Link
            href={flightsHref}
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-12 rounded-full border-white/30 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white/20"
            )}
            aria-label={getDestinationFlightsLabel(guide.cityName)}
          >
            <Plane className="size-4" aria-hidden />
            Vedi voli
          </Link>
        </div>

        <div
          className="mt-5 grid grid-cols-2 gap-2 sm:hidden"
          aria-label={getDestinationMobileScanLabel(guide.cityName)}
        >
          {mobileScanFacts.map((fact, index) => (
            <div
              key={fact.label}
              className={cn(
                "min-w-0 rounded-lg border border-white/15 bg-white/12 p-3 text-white/90 backdrop-blur-sm",
                index === mobileScanFacts.length - 1 && "col-span-2"
              )}
            >
              <p className="text-[0.68rem] font-medium tracking-widest text-white/60 uppercase">
                {fact.label}
              </p>
              <p className="mt-1 text-xs leading-snug font-semibold break-words text-white">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </header>
  );
}
