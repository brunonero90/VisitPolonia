/** Core domain models — canonical types for the VisitPolonia platform */

export interface Country {
  code: string;
  name: string;
  slug: string;
}

export interface City {
  id: string;
  name: string;
  countryCode: string;
  airports?: string;
}

export interface Airport {
  code: string;
  name: string;
  cityId: string;
}

export interface Destination {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  flightPrice: string;
  bestSeason: string;
  highlights: string[];
  mapPosition: { x: number; y: number };
}

export type ItalianCityId =
  | "milano"
  | "roma"
  | "napoli"
  | "bari"
  | "catania"
  | "bologna"
  | "venezia"
  | "palermo";

export type PolishDestinationId =
  | "krakow"
  | "warsaw"
  | "gdansk"
  | "wroclaw"
  | "poznan"
  | "katowice";

export interface FlightRoute {
  id: string;
  originId: ItalianCityId;
  originName: string;
  destinationId: PolishDestinationId;
  destinationName: string;
  airportCode: string;
  airportName: string;
  imageKey: string;
  priceFrom: string;
  duration: string;
  isDirect: boolean;
  flightTypeLabel: string;
  bestMonths: string[];
  airlines: string[];
  priceCalendar: MonthPrice[];
  cheapestMonth: string;
  bestWeekend: BestWeekend;
  airportTips: string[];
  baggageNote: string;
}

export interface MonthPrice {
  month: string;
  monthIndex: number;
  price: number;
  isCheapest?: boolean;
}

export interface BestWeekend {
  label: string;
  priceFrom: string;
  note: string;
}

export interface PriceHistory {
  routeId: string;
  month: string;
  averagePrice: number;
  lowestPrice: number;
  currency: string;
}

export interface Hotel {
  id: string;
  name: string;
  citySlug: string;
  stars: number;
  pricePerNight: string;
  imageKey: string;
  neighborhood?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  citySlug: string;
  cuisine: string;
  priceRange: string;
  description: string;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface Guide {
  slug: string;
  cityName: string;
  metaTitle: string;
  metaDescription: string;
}

export interface Season {
  id: string;
  label: string;
  eyebrow: string;
  defaultHeroId: string;
}

export interface Trip {
  id: string;
  title: string;
  destinationSlugs: string[];
  durationDays: number;
  budget?: string;
  createdAt: string;
}

export interface Itinerary {
  id: string;
  tripId: string;
  days: ItineraryDay[];
  totalBudget: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  city: string;
  activities: string[];
  image?: string;
}

export interface UserPreference {
  userId?: string;
  preferredCities: ItalianCityId[];
  interests: string[];
  budgetLevel: "economy" | "mid" | "luxury";
  locale: string;
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
  source: string;
  preferences?: string[];
}

export type SearchResultType =
  | "city"
  | "destination"
  | "restaurant"
  | "guide"
  | "flight"
  | "experience";

export interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle?: string;
  href: string;
  score: number;
}
