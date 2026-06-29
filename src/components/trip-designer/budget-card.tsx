import type { BudgetBreakdown } from "@/lib/data/mock-itinerary";
import { Plane, Hotel, Utensils, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

interface BudgetCardProps {
  budget: BudgetBreakdown;
  className?: string;
}

const items = [
  { key: "flights" as const, label: "Voli", icon: Plane },
  { key: "hotels" as const, label: "Hotel", icon: Hotel },
  { key: "food" as const, label: "Cibo", icon: Utensils },
  { key: "activities" as const, label: "Attività", icon: Ticket },
];

export function BudgetCard({ budget, className }: BudgetCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-white p-6 shadow-premium",
        className
      )}
    >
      <p className="text-sm font-medium tracking-widest text-gold uppercase">
        Budget stimato
      </p>
      <p className="mt-2 font-heading text-3xl font-semibold text-charcoal">
        {budget.total}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Per tutto il viaggio, voli inclusi
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {items.map(({ key, label, icon: Icon }) => (
          <div key={key} className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
              <Icon className="size-4 text-gold" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-sm font-medium text-charcoal">{budget[key]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
