"use client";

import { MapPin } from "lucide-react";
import { ITALIAN_CITIES, type ItalianCityId } from "@/lib/data/flight-routes";
import { trackFlightSearch } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface DepartureSelectorProps {
  selected: ItalianCityId;
  onChange: (cityId: ItalianCityId) => void;
  variant?: "light" | "dark";
  className?: string;
}

export function DepartureSelector({
  selected,
  onChange,
  variant = "light",
  className,
}: DepartureSelectorProps) {
  const isDark = variant === "dark";

  return (
    <div className={cn("w-full", className)}>
      <p
        className={cn(
          "mb-3 flex items-center gap-2 text-sm font-medium",
          isDark ? "text-white/70" : "text-muted-foreground"
        )}
      >
        <MapPin className="size-4 text-gold" aria-hidden />
        Città di partenza
      </p>
      <div
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
        role="radiogroup"
        aria-label="Seleziona città di partenza in Italia"
      >
        {ITALIAN_CITIES.map((city) => {
          const isSelected = selected === city.id;
          return (
            <button
              key={city.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => {
                onChange(city.id);
                trackFlightSearch(city.id);
              }}
              className={cn(
                "relative shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300",
                isSelected
                  ? isDark
                    ? "border-gold bg-gold text-charcoal shadow-md"
                    : "border-charcoal bg-charcoal text-white shadow-premium"
                  : isDark
                    ? "border-white/20 bg-white/5 text-white/80 hover:border-gold/50 hover:bg-white/10 hover:text-white"
                    : "border-border bg-white text-muted-foreground hover:border-gold/40 hover:text-charcoal"
              )}
            >
              {city.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
