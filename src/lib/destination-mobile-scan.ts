import type { DestinationGuide } from "@/lib/data/destination-guides";

export interface DestinationMobileScanFact {
  label: string;
  value: string;
}

export function getDestinationMobileScanLabel(cityName: string) {
  return `Dati essenziali per visitare ${cityName}`;
}

export function getDestinationMobileScanFacts(
  guide: DestinationGuide
): DestinationMobileScanFact[] {
  return [
    {
      label: "Durata",
      value: guide.quickFacts.idealDuration,
    },
    {
      label: "Volo",
      value: guide.quickFacts.flightDistance,
    },
    {
      label: "Budget",
      value: guide.quickFacts.weekendBudget,
    },
  ];
}
