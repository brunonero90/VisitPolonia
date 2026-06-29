"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plane } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { DepartureSelector } from "@/components/flights/departure-selector";
import { RouteCard } from "@/components/flights/route-card";
import { RouteDetailDrawer } from "@/components/flights/route-detail-drawer";
import {
  getRoutesFromCity,
  PRICE_DISCLAIMER,
  type FlightRoute,
  type ItalianCityId,
} from "@/lib/data/flight-routes";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FlightIntelligenceSection() {
  const [selectedCity, setSelectedCity] = useState<ItalianCityId>("milano");
  const [detailRoute, setDetailRoute] = useState<FlightRoute | null>(null);

  const routes = useMemo(
    () => getRoutesFromCity(selectedCity),
    [selectedCity]
  );

  return (
    <section
      id="voli"
      className="relative overflow-hidden bg-cream py-20 md:py-28"
      aria-label="Voli dall'Italia alla Polonia"
    >
      <div className="pointer-events-none absolute -right-32 top-0 size-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-polish-red/5 blur-3xl" />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Rotte dall'Italia"
          title="Da dove vuoi partire?"
          description="Scopri le rotte più convenienti dall'Italia alla Polonia."
        />

        <DepartureSelector
          selected={selectedCity}
          onChange={setSelectedCity}
          className="mx-auto max-w-4xl"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCity}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {routes.map((route, i) => (
              <RouteCard
                key={route.id}
                route={route}
                index={i}
                onOpenDetail={setDetailRoute}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
          {PRICE_DISCLAIMER}
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href={`/flights?from=${selectedCity}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-full border-charcoal/20 px-8 hover:border-gold/50 hover:bg-gold/5"
            )}
          >
            <Plane className="size-4" />
            Confronta tutte le rotte
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>

      <RouteDetailDrawer
        route={detailRoute}
        onClose={() => setDetailRoute(null)}
      />
    </section>
  );
}
