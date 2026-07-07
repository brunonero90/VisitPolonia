"use client";

import { useSyncExternalStore, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { AnimatedText } from "@/components/ui/animated-text";
import { TrustBadge } from "@/components/trust/trust-badge";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";
import {
  getHeroImageMotion,
  getHeroScrollPromptMotion,
} from "@/lib/motion-policy";
import {
  getCurrentSeason,
  getHeroById,
  HERO_VARIANTS,
  HERO_STORAGE_KEY,
  type HeroVariant,
} from "@/lib/seasonal";
import { cn } from "@/lib/utils";

function pickHeroIndex(): number {
  if (typeof window === "undefined") return 0;

  const season = getCurrentSeason();
  const seasonDefaultIndex = HERO_VARIANTS.findIndex(
    (h) => h.id === season.defaultHeroId
  );
  const stored = localStorage.getItem(HERO_STORAGE_KEY);

  if (stored === null) {
    const index = seasonDefaultIndex >= 0 ? seasonDefaultIndex : 0;
    localStorage.setItem(HERO_STORAGE_KEY, String(index));
    return index;
  }

  const lastIndex = parseInt(stored, 10);
  const nextIndex = Number.isNaN(lastIndex)
    ? 0
    : (lastIndex + 1) % HERO_VARIANTS.length;
  localStorage.setItem(HERO_STORAGE_KEY, String(nextIndex));
  return nextIndex;
}

let cachedHeroIndex: number | null = null;

function getClientHeroIndex(): number {
  if (cachedHeroIndex === null) {
    cachedHeroIndex = pickHeroIndex();
  }
  return cachedHeroIndex;
}

function getServerHeroIndex(): number {
  const season = getCurrentSeason();
  const seasonDefaultIndex = HERO_VARIANTS.findIndex(
    (h) => h.id === season.defaultHeroId
  );
  return seasonDefaultIndex >= 0 ? seasonDefaultIndex : 0;
}

export function Hero() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const heroIndex = useSyncExternalStore(
    () => () => {},
    getClientHeroIndex,
    getServerHeroIndex
  );
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const season = useMemo(() => getCurrentSeason(), []);

  const hero: HeroVariant = HERO_VARIANTS[heroIndex] ?? HERO_VARIANTS[0];
  const heroImage = getPolandImage(hero.imageKey, 2400, 90);
  const heroImageMotion = getHeroImageMotion(shouldReduceMotion);
  const scrollPromptMotion = getHeroScrollPromptMotion(shouldReduceMotion);

  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={hero.id}
            className="absolute inset-0"
            initial={heroImageMotion.initial}
            animate={heroImageMotion.animate}
            exit={heroImageMotion.exit}
            transition={heroImageMotion.transition}
          >
            <Image
              src={heroImage}
              alt={hero.imageAlt}
              fill
              priority
              placeholder="blur"
              blurDataURL={IMAGE_BLUR}
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-b",
            season.heroTint
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 to-transparent" />

        {/* Seasonal subtle overlay */}
        <div
          className="absolute inset-0 opacity-60"
          style={{ background: season.accentGradient }}
        />

        {season.id === "christmas" && (
          <div className="seasonal-snow pointer-events-none absolute inset-0" aria-hidden />
        )}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 pt-32 sm:px-6 sm:pb-12 lg:px-8 lg:pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5"
          >
            <TrustBadge variant="hero" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 text-sm font-medium tracking-widest text-gold uppercase"
          >
            {season.eyebrow}
          </motion.p>

          {ready && !shouldReduceMotion ? (
            <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <AnimatedText text={hero.headline} delay={0.3} />
            </h1>
          ) : (
            <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {getHeroById(season.defaultHeroId).headline}
            </h1>
          )}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            {hero.subline} Scopri voli, itinerari e luoghi da esplorare
            con consigli da chi vive in Polonia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="#scopri-polonia"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-white px-8 text-charcoal hover:bg-white/90"
              )}
            >
              Cerca il tuo viaggio
            </Link>
            <Link
              href="#destinazioni"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-12 rounded-full border-white/30 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white/20"
              )}
            >
              Esplora la Polonia
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <motion.div
          animate={scrollPromptMotion.animate}
          transition={scrollPromptMotion.transition}
          className="flex flex-col items-center gap-1 text-white/60"
        >
          <span className="text-xs tracking-widest uppercase">Scopri</span>
          <ChevronDown className="size-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
