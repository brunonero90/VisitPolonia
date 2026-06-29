import { z } from "zod";

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email richiesta")
    .email("Inserisci un indirizzo email valido"),
  source: z.string().optional().default("homepage"),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const tripPlannerSchema = z.object({
  travellerId: z.string().min(1),
  duration: z.string().min(1),
  datePreference: z.string().min(1),
  budget: z.string().min(1),
  interests: z.array(z.string()).min(1),
  travelStyle: z.string().min(1),
  prompt: z.string().optional().default(""),
});

export type TripPlannerInput = z.infer<typeof tripPlannerSchema>;

const italianCityIds = [
  "milano",
  "roma",
  "napoli",
  "bari",
  "catania",
  "bologna",
  "venezia",
  "palermo",
] as const;

const polishDestinationIds = [
  "krakow",
  "warsaw",
  "gdansk",
  "wroclaw",
  "poznan",
  "katowice",
] as const;

const travelStyleIds = ["economico", "medio", "comfort"] as const;

export const flightSearchSchema = z.object({
  originId: z.enum(italianCityIds).optional(),
  destinationId: z.enum(polishDestinationIds).optional(),
  month: z.string().optional(),
});

export type FlightSearchInput = z.infer<typeof flightSearchSchema>;

export const destinationParamsSchema = z.object({
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug destinazione non valido"),
});

export type DestinationParamsInput = z.infer<typeof destinationParamsSchema>;

export const budgetEmailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email richiesta")
    .email("Inserisci un indirizzo email valido"),
  origin: z.enum(italianCityIds),
  destination: z.enum(polishDestinationIds),
  days: z.number().int().min(2).max(14),
  style: z.enum(travelStyleIds),
  totalMin: z.number().int().positive(),
  totalMax: z.number().int().positive(),
});

export type BudgetEmailInput = z.infer<typeof budgetEmailSchema>;

export const tripEmailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email richiesta")
    .email("Inserisci un indirizzo email valido"),
  destination: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Destinazione non valida"),
  days: z.number().int().min(2).max(21),
  summary: z.string().min(1).max(500),
  title: z.string().min(1).max(200),
  origin: z.enum(italianCityIds).optional(),
});

export type TripEmailInput = z.infer<typeof tripEmailSchema>;
