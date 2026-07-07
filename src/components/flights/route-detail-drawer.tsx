"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Info,
  Lightbulb,
  Luggage,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PriceCalendar } from "@/components/flights/price-calendar";
import { SkyscannerAffiliateLink } from "@/components/flights/skyscanner-affiliate-link";
import {
  buildTripDesignerUrl,
  PRICE_DISCLAIMER,
  type FlightRoute,
} from "@/lib/data/flight-routes";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";
import { trapFocusInContainer } from "@/lib/focus-trap";
import { getRouteFactSummary } from "@/lib/route-confidence";
import {
  ROUTE_DRAWER_HANDOFF_TITLE,
  getRoutePartnerHandoffSummary,
  getRoutePlannerHandoffLabel,
  getRoutePlannerHandoffSummary,
} from "@/lib/route-drawer-handoff";
import { cn } from "@/lib/utils";

interface RouteDetailDrawerProps {
  route: FlightRoute | null;
  onClose: () => void;
}

export function RouteDetailDrawer({ route, onClose }: RouteDetailDrawerProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!route) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prev = document.body.style.overflow;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 0);

    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      trapFocusInContainer(e, dialogRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [route]);

  const routeSummary = route
    ? getRouteFactSummary({
        originName: route.originName,
        destinationName: route.destinationName,
        priceFrom: route.priceFrom,
        duration: route.duration,
        flightTypeLabel: route.flightTypeLabel,
        airportCode: route.airportCode,
      })
    : "";
  const partnerHandoffSummary = getRoutePartnerHandoffSummary("Skyscanner");
  const plannerHandoffSummary = route
    ? getRoutePlannerHandoffSummary({
        originName: route.originName,
        destinationName: route.destinationName,
      })
    : "";

  return (
    <AnimatePresence>
      {route && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-charcoal/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="route-drawer-title"
            aria-describedby="route-drawer-summary"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-lg flex-col overflow-hidden bg-cream shadow-premium-lg sm:max-w-xl"
          >
            <div className="relative h-44 shrink-0 sm:h-52">
              <Image
                src={getPolandImage(route.imageKey, 900)}
                alt={route.destinationName}
                fill
                className="object-cover"
                sizes="480px"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2"
                aria-label="Chiudi dettagli rotta"
              >
                <X className="size-5" aria-hidden />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <Badge
                  className={cn(
                    "mb-2 border-0",
                    route.isDirect
                      ? "bg-emerald-500 text-white"
                      : "bg-white/90 text-charcoal"
                  )}
                >
                  {route.flightTypeLabel}
                </Badge>
                <h2
                  id="route-drawer-title"
                  className="font-heading text-2xl font-semibold text-white"
                >
                  {route.originName} - {route.destinationName}
                </h2>
                <p
                  id="route-drawer-summary"
                  className="mt-1 text-sm leading-relaxed text-white/80"
                >
                  {routeSummary}
                </p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <PriceCalendar months={route.priceCalendar} />

              <div className="mt-8 rounded-2xl border border-gold/30 bg-gold/5 p-5">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-xs font-medium tracking-widest text-gold uppercase">
                      Weekend consigliato
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-charcoal">
                      {route.bestWeekend.label}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {route.bestWeekend.note}
                    </p>
                    <p className="mt-2 text-sm font-medium text-charcoal">
                      Stima: {route.bestWeekend.priceFrom}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium text-charcoal">
                    <MapPin className="size-4 text-gold" aria-hidden />
                    Suggerimenti aeroporto
                  </p>
                  <ul className="space-y-2">
                    {route.airportTips.map((tip) => (
                      <li
                        key={tip}
                        className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <Lightbulb className="mt-0.5 size-4 shrink-0 text-gold/70" aria-hidden />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-muted/60 p-4">
                  <p className="mb-1 flex items-center gap-2 text-sm font-medium text-charcoal">
                    <Luggage className="size-4 text-gold" aria-hidden />
                    Bagaglio
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {route.baggageNote}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {PRICE_DISCLAIMER}
                </p>
              </div>
            </div>

            <div
              className="shrink-0 space-y-4 border-t border-border bg-white p-4 sm:p-6"
              aria-labelledby="route-handoff-title"
              aria-describedby="route-handoff-summary route-planner-handoff-summary"
            >
              <div className="rounded-xl border border-border bg-muted/50 p-4">
                <p
                  id="route-handoff-title"
                  className="flex items-center gap-2 text-sm font-medium text-charcoal"
                >
                  <Info className="size-4 text-gold" aria-hidden />
                  {ROUTE_DRAWER_HANDOFF_TITLE}
                </p>
                <p
                  id="route-handoff-summary"
                  className="mt-2 text-xs leading-relaxed text-muted-foreground"
                >
                  {partnerHandoffSummary}
                </p>
                <p
                  id="route-planner-handoff-summary"
                  className="mt-1 text-xs leading-relaxed text-muted-foreground"
                >
                  {plannerHandoffSummary}
                </p>
              </div>
              <SkyscannerAffiliateLink
                route={route}
                page="/flights"
                variant="gold"
              />
              <Link
                href={buildTripDesignerUrl(route)}
                aria-label={getRoutePlannerHandoffLabel({
                  originName: route.originName,
                  destinationName: route.destinationName,
                })}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "cta-glow w-full rounded-full bg-gold text-charcoal hover:bg-gold/90"
                )}
                onClick={onClose}
              >
                <Sparkles className="size-4" aria-hidden />
                Crea itinerario con questa rotta
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
