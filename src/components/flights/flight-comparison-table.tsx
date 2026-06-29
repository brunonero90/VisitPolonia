"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { FlightRoute } from "@/lib/data/flight-routes";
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
      <div className="overflow-x-auto">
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
                Mese più economico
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
                  <span className="font-heading text-lg font-semibold text-charcoal">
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
                  <span className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-charcoal sm:opacity-0 sm:transition-all sm:group-hover:opacity-100">
                    Dettagli
                    <ArrowRight className="size-3" />
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
