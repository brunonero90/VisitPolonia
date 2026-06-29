import Image from "next/image";
import { Plane } from "lucide-react";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { isFeatureEnabled } from "@/config/features";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";

export function FlightsHero() {
  const isDemo = !isFeatureEnabled("LIVE_FLIGHTS");

  return (
    <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-charcoal">
      <Image
        src={getPolandImage("warsawSkyline", 1920, 90)}
        alt="Skyline di Varsavia al tramonto"
        fill
        priority
        placeholder="blur"
        blurDataURL={IMAGE_BLUR}
        className="object-cover opacity-60"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />

      <Container className="relative z-10 pb-12 pt-32 md:pb-16">
        <div className="flex flex-wrap items-center gap-3 text-gold">
          <Plane className="size-5" />
          <span className="text-sm font-medium tracking-widest uppercase">
            Voli Italia → Polonia
          </span>
          {isDemo && (
            <DemoBadge className="border-amber-400/40 bg-amber-400/10 text-amber-200" />
          )}
        </div>
        <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
          Voli economici Italia → Polonia
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
          Confronta rotte, mesi migliori e stime di prezzo dalle principali
          città italiane. Nessun booking — solo intelligenza di viaggio per
          partire al momento giusto.
        </p>
      </Container>
    </section>
  );
}
