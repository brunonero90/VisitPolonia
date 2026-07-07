"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Plane } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  getRouteCardImagePolicy,
  ROUTE_CARD_IMAGE_SIZES,
} from "@/components/flights/route-card-image-policy";
import { getPolandImage, IMAGE_BLUR } from "@/lib/data/images";
import { getRoutePagePath, isLaunchRoute } from "@/lib/data/launch-routes";
import type { FlightRoute } from "@/lib/data/flight-routes";
import {
  getRouteDetailActionLabel,
  getRoutePriceLabel,
  ROUTE_CONFIDENCE_NOTE,
} from "@/lib/route-confidence";
import { cn } from "@/lib/utils";

interface RouteCardProps {
  route: FlightRoute;
  index?: number;
  priority?: boolean;
  onOpenDetail: (route: FlightRoute) => void;
}

export function RouteCard({
  route,
  index = 0,
  priority = false,
  onOpenDetail,
}: RouteCardProps) {
  const imagePolicy = getRouteCardImagePolicy(priority);
  const detailActionLabel = getRouteDetailActionLabel({
    originName: route.originName,
    destinationName: route.destinationName,
  });
  const priceLabel = getRoutePriceLabel({
    originName: route.originName,
    destinationName: route.destinationName,
    priceFrom: route.priceFrom,
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-premium transition-shadow duration-500 hover:shadow-premium-lg"
    >
      <button
        type="button"
        onClick={() => onOpenDetail(route)}
        className="relative aspect-[16/10] w-full overflow-hidden text-left"
        aria-label={detailActionLabel}
      >
        <Image
          src={getPolandImage(route.imageKey, 800)}
          alt={`Vista di ${route.destinationName} per la rotta da ${route.originName}`}
          fill
          priority={imagePolicy.priority}
          loading={imagePolicy.loading}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes={ROUTE_CARD_IMAGE_SIZES}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="font-heading text-xl font-semibold text-white">
            {route.destinationName}
          </p>
          <p className="text-xs text-white/70">
            {route.airportCode} - {route.airportName}
          </p>
        </div>
        <div className="absolute right-3 top-3">
          <Badge
            className={cn(
              "border-0 text-xs font-medium backdrop-blur-sm",
              route.isDirect
                ? "bg-emerald-500/90 text-white"
                : "bg-white/90 text-charcoal"
            )}
          >
            {route.flightTypeLabel}
          </Badge>
        </div>
      </button>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Prezzo stimato</p>
            <p
              className="font-heading text-2xl font-semibold text-charcoal"
              aria-label={priceLabel}
            >
              {route.priceFrom}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="size-4 text-gold" aria-hidden />
            {route.duration}
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex flex-wrap gap-1">
            {route.airlines.map((airline) => (
              <span
                key={airline}
                className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {airline}
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-charcoal">Mesi migliori:</span>{" "}
            {route.bestMonths.join(" - ")}
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {ROUTE_CONFIDENCE_NOTE}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(route)}
          aria-label={detailActionLabel}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "w-full rounded-full border-charcoal/15 text-charcoal hover:border-gold/50 hover:bg-gold/5"
          )}
        >
          <Plane className="size-4" aria-hidden />
          Vedi quando partire
          <ArrowRight className="size-4" aria-hidden />
        </button>

        {isLaunchRoute(route.originId, route.destinationId) && (
          <Link
            href={getRoutePagePath(route.originId, route.destinationId)}
            className="text-center text-xs font-medium text-charcoal underline-offset-2 hover:underline"
          >
            Guida completa rotta
          </Link>
        )}
      </div>
    </motion.article>
  );
}
