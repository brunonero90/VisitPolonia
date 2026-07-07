import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";
import {
  ERROR_RECOVERY_TRUST_NOTE,
  getErrorRecoveryActionLabel,
} from "@/lib/error-trust";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[85vh] flex-col justify-center overflow-hidden bg-charcoal">
      <Image
        src={getPolandImage("tatraValley", 1920, 85)}
        alt="Nebbia sulle montagne polacche"
        fill
        className="object-cover opacity-40"
        sizes="100vw"
        placeholder="blur"
        blurDataURL={IMAGE_BLUR}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/50" />

      <Container className="relative z-10 py-20 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
          <MapPin className="size-7 text-gold" />
        </div>

        <p className="mt-8 text-sm font-medium tracking-[0.3em] text-gold uppercase">
          Errore 404
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
          Perso in Polonia?
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
          Questa pagina non esiste — forse è finita in una valle delle Tatra
          che nessuno ha ancora mappato. Nessun problema: la Polonia vera ti
          aspetta dall&apos;altra parte del link.
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/65">
          {ERROR_RECOVERY_TRUST_NOTE}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "cta-glow h-12 rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
            )}
            aria-label={getErrorRecoveryActionLabel("home")}
          >
            Torna a scoprire la Polonia
          </Link>
          <Link
            href="/flights"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-12 rounded-full border-white/30 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white/20"
            )}
            aria-label={getErrorRecoveryActionLabel("flights")}
          >
            Cerca un volo
          </Link>
        </div>
      </Container>
    </div>
  );
}
