import { Container } from "@/components/ui/container";
import type { DestinationGuide } from "@/lib/data/destination-guides";

interface CostBreakdownProps {
  guide: DestinationGuide;
}

export function CostBreakdown({ guide }: CostBreakdownProps) {
  const { costs } = guide;
  const items = [
    { label: "Hotel (2 notti, media)", value: costs.hotel },
    { label: "Ristoranti e caffè", value: costs.food },
    { label: "Trasporti locali", value: costs.transport },
    { label: "Attrazioni e musei", value: costs.attractions },
  ];

  return (
    <section className="py-16 md:py-20" aria-labelledby="costs-heading">
      <Container>
        <h2
          id="costs-heading"
          className="font-heading text-3xl font-semibold text-charcoal md:text-4xl"
        >
          Quanto costa un weekend a {guide.cityName}
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Stima per coppia, escluso volo. I prezzi sono indicativi e dipendono
          dalla stagione.
        </p>

        <div className="mt-10 max-w-2xl rounded-2xl border border-border bg-white shadow-premium">
          <ul className="divide-y divide-border">
            {items.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between px-6 py-4"
              >
                <span className="text-sm text-muted-foreground">{item.label}</span>
                <span className="font-medium text-charcoal">{item.value}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between rounded-b-2xl bg-gold/10 px-6 py-5">
            <span className="font-heading text-lg font-semibold text-charcoal">
              Totale stimato
            </span>
            <span className="font-heading text-2xl font-semibold text-charcoal">
              {costs.total}
            </span>
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-xs text-muted-foreground">
          {costs.note}
        </p>
      </Container>
    </section>
  );
}
