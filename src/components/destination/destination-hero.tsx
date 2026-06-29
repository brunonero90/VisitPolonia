import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plane, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";
import type { DestinationGuide } from "@/lib/data/destination-guides";
import { buildTripDesignerUrlFromGuide } from "@/lib/data/destination-guides";
import { cn } from "@/lib/utils";

interface DestinationHeroProps {
  guide: DestinationGuide;
  flightsHref?: string;
}

export function DestinationHero({ guide, flightsHref = "/flights" }: DestinationHeroProps) {
  const tripUrl = buildTripDesignerUrlFromGuide(guide);

  return (
    <header className="relative min-h-[55vh] overflow-hidden bg-charcoal">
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

      <Container className="relative flex min-h-[55vh] flex-col justify-end pb-12 pt-28 md:pb-16">
        <Link
          href="/#destinazioni"
          className="mb-6 inline-flex w-fit items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" />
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

        <h1 className="mt-4 max-w-4xl font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
          {guide.hero.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
          {guide.hero.subtitle}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={tripUrl}
            className={cn(
              buttonVariants({ size: "lg" }),
              "cta-glow h-12 rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
            )}
          >
            <Sparkles className="size-4" />
            Crea itinerario
          </Link>
          <Link
            href={flightsHref}
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-12 rounded-full border-white/30 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white/20"
            )}
          >
            <Plane className="size-4" />
            Vedi voli
          </Link>
        </div>
      </Container>
    </header>
  );
}
