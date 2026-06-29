import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { isFeatureEnabled } from "@/config/features";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";

export function TripDesignerHero() {
  const isDemo = !isFeatureEnabled("LIVE_AI");

  return (
    <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-charcoal">
      <Image
        src={getPolandImage("krakowAerial", 1920, 90)}
        alt="Vista aerea di Kraków — Piazza del Mercato all'alba"
        fill
        priority
        placeholder="blur"
        blurDataURL={IMAGE_BLUR}
        className="object-cover opacity-70"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/30" />

      <Container className="relative z-10 pb-12 pt-32 md:pb-16">
        <div className="flex flex-wrap items-center gap-3 text-gold">
          <Sparkles className="size-5" />
          <span className="text-sm font-medium tracking-widest uppercase">
            Pianifica il viaggio
          </span>
          {isDemo && (
            <DemoBadge className="border-amber-400/40 bg-amber-400/10 text-amber-200" />
          )}
        </div>
        <h1 className="mt-4 max-w-2xl font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
          Crea il tuo viaggio perfetto in Polonia
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
          Raccontaci cosa ami, come viaggi e qual è il tuo budget. VisitPolonia
          genera un itinerario di esempio — stime indicative, non prenotazioni
          reali.
        </p>
      </Container>
    </section>
  );
}
