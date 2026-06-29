"use client";

import type { MonthPrice } from "@/lib/data/flight-routes";
import { cn } from "@/lib/utils";

interface PriceCalendarProps {
  months: MonthPrice[];
  className?: string;
}

export function PriceCalendar({ months, className }: PriceCalendarProps) {
  const maxPrice = Math.max(...months.map((m) => m.price));

  return (
    <div className={cn("space-y-3", className)}>
      <p className="text-xs font-medium tracking-widest text-gold uppercase">
        Stima mensile
      </p>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
        {months.map((entry) => {
          const height = Math.max(28, (entry.price / maxPrice) * 72);
          return (
            <div
              key={entry.month}
              className="flex flex-col items-center gap-1.5"
            >
              <div className="flex h-20 w-full items-end justify-center">
                <div
                  className={cn(
                    "w-full max-w-8 rounded-t-md transition-colors",
                    entry.isCheapest
                      ? "bg-gold"
                      : "bg-charcoal/15 dark:bg-white/15"
                  )}
                  style={{ height }}
                  title={`${entry.month}: €${entry.price}`}
                />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium sm:text-xs",
                  entry.isCheapest ? "text-gold" : "text-muted-foreground"
                )}
              >
                {entry.month}
              </span>
              <span
                className={cn(
                  "text-[10px] sm:text-xs",
                  entry.isCheapest
                    ? "font-semibold text-charcoal"
                    : "text-muted-foreground"
                )}
              >
                €{entry.price}
              </span>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        Le barre dorate indicano i mesi con tariffe stimate più basse.
      </p>
    </div>
  );
}
