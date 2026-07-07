"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { buttonVariants } from "@/components/ui/button";
import { destinations } from "@/lib/data/destinations";
import {
  getMapCityCloseLabel,
  getMapCityMarkerLabel,
  isMapMarkerActivationKey,
} from "@/lib/map-interaction";
import { cn } from "@/lib/utils";

export function MapSection() {
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [focusedCity, setFocusedCity] = useState<string | null>(null);

  const activeDestination = destinations.find(
    (d) => d.slug === (hoveredCity || focusedCity || activeCity)
  );
  const toggleCity = (citySlug: string) => {
    setActiveCity((current) => (current === citySlug ? null : citySlug));
  };

  return (
    <section className="bg-cream py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Mappa interattiva"
          title="Esplora la Polonia"
          description="Passa il mouse sulle città per scoprirle, clicca per approfondire."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="shadow-premium-lg relative overflow-hidden rounded-3xl bg-white p-6 md:p-10">
            {/* Simplified Poland SVG silhouette */}
            <svg
              viewBox="0 0 200 120"
              className="w-full"
              role="img"
              aria-label="Mappa interattiva della Polonia"
            >
              <defs>
                <linearGradient id="mapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="oklch(0.96 0.003 90)" />
                  <stop offset="100%" stopColor="oklch(0.92 0.005 90)" />
                </linearGradient>
              </defs>

              {/* Poland shape approximation */}
              <path
                d="M 15 25 L 35 15 L 55 18 L 75 12 L 95 15 L 110 20 L 125 18 L 140 22 L 155 28 L 170 35 L 180 45 L 185 55 L 188 65 L 185 75 L 180 85 L 170 95 L 155 102 L 140 108 L 120 112 L 100 115 L 80 112 L 60 108 L 45 100 L 30 90 L 20 78 L 15 65 L 12 50 L 15 25 Z"
                fill="url(#mapGrad)"
                stroke="oklch(0.85 0.01 90)"
                strokeWidth="0.5"
              />

              {/* City markers */}
              {destinations.map((city) => {
                const isActive =
                  activeCity === city.slug ||
                  hoveredCity === city.slug ||
                  focusedCity === city.slug;
                const isSelected = activeCity === city.slug;
                return (
                  <g key={city.slug}>
                    <motion.circle
                      cx={city.mapPosition.x}
                      cy={city.mapPosition.y}
                      r={isActive ? 5 : 3.5}
                      fill={isActive ? "oklch(0.52 0.22 25)" : "oklch(0.72 0.11 75)"}
                      stroke="white"
                      strokeWidth="1.5"
                      className="cursor-pointer outline-none"
                      onMouseEnter={() => setHoveredCity(city.slug)}
                      onMouseLeave={() => setHoveredCity(null)}
                      onFocus={() => setFocusedCity(city.slug)}
                      onBlur={() => setFocusedCity(null)}
                      onClick={() => toggleCity(city.slug)}
                      animate={{ scale: isActive ? 1.3 : 1 }}
                      transition={{ duration: 0.2 }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={getMapCityMarkerLabel(city.name, isSelected)}
                      onKeyDown={(e) => {
                        if (!isMapMarkerActivationKey(e.key)) return;
                        e.preventDefault();
                        toggleCity(city.slug);
                      }}
                    />
                    {isActive && (
                      <motion.text
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        x={city.mapPosition.x}
                        y={city.mapPosition.y - 8}
                        textAnchor="middle"
                        className="pointer-events-none text-[5px] font-semibold fill-charcoal"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {city.name}
                      </motion.text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* City info popup */}
            <AnimatePresence>
              {activeDestination && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="shadow-premium-lg absolute bottom-4 left-4 right-4 rounded-2xl bg-white p-5 md:bottom-6 md:left-6 md:right-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="size-4 text-polish-red" />
                      <h3 className="font-heading text-lg font-semibold text-charcoal">
                        {activeDestination.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveCity(null)}
                      className="rounded-lg p-1 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2"
                      aria-label={getMapCityCloseLabel(activeDestination.name)}
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {activeDestination.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-gold">
                      Voli {activeDestination.flightPrice}
                    </span>
                    <Link
                      href={`/destinations/${activeDestination.slug}`}
                      className={cn(
                        buttonVariants({ size: "sm" }),
                        "rounded-full bg-charcoal text-white hover:bg-charcoal/90"
                      )}
                    >
                      Scopri
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
