import {
  Calendar,
  Clock,
  Plane,
  Wallet,
  Users,
  Heart,
  Utensils,
  Trees,
} from "lucide-react";
import type { DestinationGuide } from "@/lib/data/destination-guides";
import { getDestinationQuickFactsLabel } from "@/lib/destination-wayfinding";

interface QuickFactsProps {
  guide: DestinationGuide;
}

export function QuickFacts({ guide }: QuickFactsProps) {
  const { quickFacts: f } = guide;

  const audience = [
    { key: "families", label: "Famiglie", icon: Users, active: f.goodFor.families },
    { key: "couples", label: "Coppie", icon: Heart, active: f.goodFor.couples },
    { key: "food", label: "Amanti del cibo", icon: Utensils, active: f.goodFor.food },
    { key: "nature", label: "Natura", icon: Trees, active: f.goodFor.nature },
  ];

  return (
    <aside
      className="rounded-2xl border border-border bg-white p-6 shadow-premium md:p-8"
      aria-labelledby="destination-quick-facts-heading"
      aria-label={getDestinationQuickFactsLabel(guide.cityName)}
    >
      <h2
        id="destination-quick-facts-heading"
        className="font-heading text-xl font-semibold text-charcoal"
      >
        In sintesi
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Dati indicativi per pianificare il viaggio
      </p>

      <dl className="mt-6 space-y-5">
        <div className="flex gap-3">
          <Calendar className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
          <div>
            <dt className="text-xs text-muted-foreground">Stagione ideale</dt>
            <dd className="text-sm font-medium text-charcoal">{f.bestSeason}</dd>
          </div>
        </div>
        <div className="flex gap-3">
          <Clock className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
          <div>
            <dt className="text-xs text-muted-foreground">Durata consigliata</dt>
            <dd className="text-sm font-medium text-charcoal">{f.idealDuration}</dd>
          </div>
        </div>
        <div className="flex gap-3">
          <Plane className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
          <div>
            <dt className="text-xs text-muted-foreground">Aeroporto</dt>
            <dd className="text-sm font-medium text-charcoal">{f.airport}</dd>
            {f.airportNote && (
              <dd className="mt-0.5 text-xs text-muted-foreground">{f.airportNote}</dd>
            )}
          </div>
        </div>
        <div className="flex gap-3">
          <Wallet className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
          <div>
            <dt className="text-xs text-muted-foreground">Budget weekend (coppia)</dt>
            <dd className="text-sm font-medium text-charcoal">{f.weekendBudget}</dd>
          </div>
        </div>
        <div className="flex gap-3">
          <Plane className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
          <div>
            <dt className="text-xs text-muted-foreground">Volo dall&apos;Italia</dt>
            <dd className="text-sm font-medium text-charcoal">{f.flightDistance}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-6 border-t border-border pt-6">
        <p className="mb-3 text-xs font-medium tracking-widest text-gold uppercase">
          Perfetta per
        </p>
        <div className="flex flex-wrap gap-2">
          {audience
            .filter((a) => a.active)
            .map(({ key, label, icon: Icon }) => (
              <span
                key={key}
                className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-charcoal"
              >
                <Icon className="size-3.5 text-gold" aria-hidden />
                {label}
              </span>
            ))}
        </div>
      </div>
    </aside>
  );
}
