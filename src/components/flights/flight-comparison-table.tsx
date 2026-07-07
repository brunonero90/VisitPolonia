"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { FlightRoute } from "@/lib/data/flight-routes";
import {
  getRouteDetailActionLabel,
  getRoutePriceLabel,
} from "@/lib/route-confidence";
import { cn } from "@/lib/utils";

interface FlightComparisonTableProps {
  routes: FlightRoute[];
  onSelectRoute: (route: FlightRoute) => void;
  className?: string;
}

export function FlightComparisonTable({
  routes,
  onSelectRoute,
  className,
}: FlightComparisonTableProps) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-border bg-white shadow-premium", className)}>
      <div className="divide-y divide-border md:hidden">
        {routes.map((route, i) => (
          <motion.button
            key={route.id}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            onClick={() => onSelectRoute(route)}
            className="block w-full p-4 text-left transition-colors hover:bg-gold/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            aria-label={getRouteDetailActionLabel({
              originName: route.originName,
              destinationName: route.destinationName,
            })}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-charcoal">
                  {route.destinationName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {route.airportCode}
                </p>
              </div>
              <span className="shrink-0 text-right">
                <span className="block text-[11px] font-medium text-muted-foreground">
                  Stima
                </span>
                <span
                  className="block font-heading text-lg font-semibold text-charcoal"
                  aria-label={getRoutePriceLabel({
                    originName: route.originName,
                    destinationName: route.destinationName,
                    priceFrom: route.priceFrom,
                  })}
                >
                  {route.priceFrom}
                </span>
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <div>
                <dt className="text-muted-foreground">Durata</dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {route.duration}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tipo</dt>
                <dd className="mt-1">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 font-medium",
                      route.isDirect
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {route.flightTypeLabel}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Mese economico</dt>
                <dd className="mt-1 font-medium text-gold">
                  {route.cheapestMonth}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Compagnie</dt>
                <dd className="mt-1 truncate font-medium text-charcoal">
                  {route.airlines.join(", ")}
                </dd>
              </div>
            </dl>

            <span className="mt-4 inline-flex min-h-10 items-center gap-1 rounded-full text-sm font-medium text-charcoal">
              Dettagli
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </motion.button>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-5 py-4 font-medium text-muted-foreground">
                Destinazione
              </th>
              <th className="px-5 py-4 font-medium text-muted-foreground">
                Prezzo stimato
              </th>
              <th className="px-5 py-4 font-medium text-muted-foreground">
                Durata
              </th>
              <th className="px-5 py-4 font-medium text-muted-foreground">
                Tipo
              </th>
              <th className="px-5 py-4 font-medium text-muted-foreground">
                Mese piu economico
              </th>
              <th className="px-5 py-4 font-medium text-muted-foreground">
                Compagnie
              </th>
              <th className="px-5 py-4" />
            </tr>
          </thead>
          <tbody>
            {routes.map((route, i) => (
              <motion.tr
                key={route.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                className="group cursor-pointer border-b border-border/60 last:border-0 hover:bg-gold/5"
                onClick={() => onSelectRoute(route)}
              >
                <td className="px-5 py-4">
                  <div>
                    <p className="font-medium text-charcoal">
                      {route.destinationName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {route.airportCode}
                    </p>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span
                    className="font-heading text-lg font-semibold text-charcoal"
                    aria-label={getRoutePriceLabel({
                      originName: route.originName,
                      destinationName: route.destinationName,
                      priceFrom: route.priceFrom,
                    })}
                  >
                    {route.priceFrom}
                  </span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {route.duration}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                      route.isDirect
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {route.flightTypeLabel}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className="font-medium text-gold">
                    {route.cheapestMonth}
                  </span>
                </td>
                <td className="px-5 py-4 text-xs text-muted-foreground">
                  {route.airlines.join(", ")}
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelectRoute(route);
                    }}
                    aria-label={getRouteDetailActionLabel({
                      originName: route.originName,
                      destinationName: route.destinationName,
                    })}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-charcoal sm:opacity-0 sm:transition-all sm:group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    Dettagli
                    <ArrowRight className="size-3" aria-hidden />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
