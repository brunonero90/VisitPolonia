import type { SearchResult } from "@/types";
import type { IDestinationService } from "./destination.service";
import type { IFlightService } from "./flight.service";
import type { IGuideRepository } from "@/server/repositories/guide.repository";
import { guideRepository } from "@/server/repositories";
import { experiences } from "@/content/experiences";
import { foodItems } from "@/content/food";
import { destinations } from "@/content/destinations";
import { MockDestinationService } from "./destination.service";
import { MockFlightService } from "./flight.service";

export interface ISearchService {
  search(query: string): Promise<SearchResult[]>;
  searchCities(query: string): Promise<SearchResult[]>;
  searchRestaurants(query: string): Promise<SearchResult[]>;
  searchGuides(query: string): Promise<SearchResult[]>;
  searchFlights(query: string): Promise<SearchResult[]>;
  searchExperiences(query: string): Promise<SearchResult[]>;
}

export class MockSearchService implements ISearchService {
  constructor(
    private readonly destinationService: IDestinationService = new MockDestinationService(),
    private readonly flightService: IFlightService = new MockFlightService(),
    private readonly guides: IGuideRepository = guideRepository
  ) {}

  async search(query: string): Promise<SearchResult[]> {
    const [cities, restaurants, guides, flights, experiences] =
      await Promise.all([
        this.searchCities(query),
        this.searchRestaurants(query),
        this.searchGuides(query),
        this.searchFlights(query),
        this.searchExperiences(query),
      ]);

    return [...cities, ...restaurants, ...guides, ...flights, ...experiences]
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
  }

  async searchCities(query: string): Promise<SearchResult[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return destinations
      .filter((d) => d.name.toLowerCase().includes(q))
      .map((d) => ({
        id: `city-${d.slug}`,
        type: "city" as const,
        title: d.name,
        subtitle: "Destinazione in Polonia",
        href: `/destinations/${d.slug}`,
        score: 0.9,
      }));
  }

  async searchRestaurants(query: string): Promise<SearchResult[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return foodItems
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q)
      )
      .map((f) => ({
        id: `food-${f.name}`,
        type: "restaurant" as const,
        title: f.name,
        subtitle: f.description,
        href: "/#cucina",
        score: 0.6,
      }));
  }

  async searchGuides(query: string): Promise<SearchResult[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const all = await this.guides.findAll();
    return all
      .filter(
        (g) =>
          g.cityName.toLowerCase().includes(q) ||
          g.metaTitle.toLowerCase().includes(q)
      )
      .map((g) => ({
        id: `guide-${g.slug}`,
        type: "guide" as const,
        title: g.cityName,
        subtitle: "Guida completa",
        href: `/destinations/${g.slug}`,
        score: 0.85,
      }));
  }

  async searchFlights(query: string): Promise<SearchResult[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const routes = await this.flightService.getAllRoutes();
    return routes
      .filter(
        (r) =>
          r.originName.toLowerCase().includes(q) ||
          r.destinationName.toLowerCase().includes(q)
      )
      .slice(0, 8)
      .map((r) => ({
        id: r.id,
        type: "flight" as const,
        title: `${r.originName} → ${r.destinationName}`,
        subtitle: `da ${r.priceFrom}`,
        href: `/flights#${r.id}`,
        score: 0.7,
      }));
  }

  async searchExperiences(query: string): Promise<SearchResult[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return experiences
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q)
      )
      .map((e) => ({
        id: `exp-${e.title}`,
        type: "experience" as const,
        title: e.title,
        subtitle: e.category,
        href: "/#esperienze",
        score: 0.65,
      }));
  }
}