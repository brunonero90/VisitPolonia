import {
  Banknote,
  Bus,
  CloudSun,
  Languages,
  Plane,
  Shield,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import type { DestinationGuide } from "@/lib/data/destination-guides";

interface PracticalTipsProps {
  guide: DestinationGuide;
}

const TIP_ICONS = {
  airportTransfer: Plane,
  payment: Banknote,
  language: Languages,
  safety: Shield,
  weather: CloudSun,
  transport: Bus,
} as const;

const TIP_LABELS: Record<keyof DestinationGuide["practicalTips"], string> = {
  airportTransfer: "Transfer aeroporto",
  payment: "Carte e contanti",
  language: "Lingua",
  safety: "Sicurezza",
  weather: "Meteo",
  transport: "Trasporti in città",
};

export function PracticalTips({ guide }: PracticalTipsProps) {
  const tips = guide.practicalTips;

  return (
    <section
      className="bg-charcoal py-16 text-white md:py-20"
      aria-labelledby="tips-heading"
    >
      <Container>
        <h2
          id="tips-heading"
          className="font-heading text-3xl font-semibold md:text-4xl"
        >
          Consigli pratici per italiani
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Tutto quello che ti serve sapere prima di atterrare a{" "}
          {guide.cityName}.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(tips) as (keyof typeof tips)[]).map((key) => {
            const Icon = TIP_ICONS[key];
            return (
              <div
                key={key}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <Icon className="size-5 text-gold" />
                <h3 className="mt-3 font-heading text-lg font-semibold">
                  {TIP_LABELS[key]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {tips[key]}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
