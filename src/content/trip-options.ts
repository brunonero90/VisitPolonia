export interface TripOption {
  id: string;
  label: string;
  icon?: string;
}

export const travellerOptions = [
  { id: "solo", label: "Solo", adults: 1, children: 0 },
  { id: "couple", label: "Coppia", adults: 2, children: 0 },
  { id: "family-small", label: "Famiglia (2 adulti + 1 bambino)", adults: 2, children: 1 },
  { id: "family", label: "Famiglia (2 adulti + 2 bambini)", adults: 2, children: 2 },
  { id: "friends", label: "Gruppo di amici", adults: 4, children: 0 },
  { id: "custom", label: "Personalizzato", adults: 2, children: 0 },
] as const;

export const durationOptions: TripOption[] = [
  { id: "3", label: "3 giorni — Weekend lungo" },
  { id: "5", label: "5 giorni — Settimana breve" },
  { id: "7", label: "7 giorni — Una settimana" },
  { id: "10", label: "10 giorni — Immersione totale" },
  { id: "14", label: "14 giorni — Grand tour" },
];

export const datePreferences: TripOption[] = [
  { id: "spring", label: "Primavera (apr–mag)" },
  { id: "summer", label: "Estate (giu–ago)" },
  { id: "autumn", label: "Autunno (set–ott)" },
  { id: "winter", label: "Inverno / Natale (nov–gen)" },
  { id: "flexible", label: "Date flessibili" },
];

export const budgetOptions: TripOption[] = [
  { id: "500", label: "Fino a €500" },
  { id: "800", label: "Fino a €800" },
  { id: "1200", label: "Fino a €1.200" },
  { id: "2000", label: "Fino a €2.000" },
  { id: "3000", label: "Fino a €3.000" },
  { id: "unlimited", label: "Nessun limite" },
];

export const interestOptions: TripOption[] = [
  { id: "history", label: "Storia e cultura" },
  { id: "food", label: "Cibo e ristoranti" },
  { id: "nature", label: "Natura e montagne" },
  { id: "christmas", label: "Mercatini di Natale" },
  { id: "nightlife", label: "Vita notturna" },
  { id: "family", label: "Attività per famiglie" },
  { id: "spa", label: "Spa e relax" },
  { id: "photography", label: "Fotografia" },
  { id: "romantic", label: "Romantico" },
  { id: "adventure", label: "Avventura" },
];

export const travelStyleOptions: TripOption[] = [
  { id: "relaxed", label: "Rilassato — pochi spostamenti" },
  { id: "balanced", label: "Equilibrato — città e natura" },
  { id: "active", label: "Attivo — tante esperienze" },
  { id: "luxury", label: "Lusso — hotel e ristoranti top" },
  { id: "budget", label: "Economico — massimo risparmio" },
];

export const homepagePromptChips = [
  "Siamo una famiglia con due bambini",
  "Weekend romantico",
  "Budget €1.200",
  "Natura e buon cibo",
  "Mercatini di Natale",
];

export const generationMessages = [
  "Sto cercando le migliori città...",
  "Sto creando il percorso...",
  "Sto ottimizzando il budget...",
  "Sto preparando il tuo itinerario...",
];

export const defaultTripForm = {
  travellerId: "couple",
  adults: 2,
  children: 0,
  duration: "7",
  datePreference: "flexible",
  budget: "1200",
  interests: [] as string[],
  travelStyle: "balanced",
  prompt: "",
};

export type TripFormState = typeof defaultTripForm;
