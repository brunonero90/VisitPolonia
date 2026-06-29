import type { ItalianCityId, SearchResult } from "@/types";
import type { FlightRoute } from "@/content/flight-routes";
import type { IFlightRepository } from "@/server/repositories/flight.repository";
import { flightRepository } from "@/server/repositories";
import { flightSearchSchema } from "@/lib/validation";

export interface IFlightService {
  getAllRoutes(): Promise<FlightRoute[]>;
  getRoutesFromCity(cityId: ItalianCityId): Promise<FlightRoute[]>;
  getRoutesToDestination(guideSlug: string): Promise<FlightRoute[]>;
  getBestDepartures(guideSlug: string, limit?: number): Promise<FlightRoute[]>;
  searchFlights(input: {
    originId?: ItalianCityId;
    destinationId?: string;
  }): Promise<SearchResult[]>;
  getPriceDisclaimer(): Promise<string>;
}

export class MockFlightService implements IFlightService {
  constructor(private readonly repo: IFlightRepository = flightRepository) {}

  async getAllRoutes(): Promise<FlightRoute[]> {
    return this.repo.findAll();
  }

  async getRoutesFromCity(cityId: ItalianCityId): Promise<FlightRoute[]> {
    return this.repo.findByOrigin(cityId);
  }

  async getRoutesToDestination(guideSlug: string): Promise<FlightRoute[]> {
    return this.repo.findByDestination(guideSlug);
  }

  async getBestDepartures(
    guideSlug: string,
    limit = 4
  ): Promise<FlightRoute[]> {
    return this.repo.findBestDeparturesForDestination(guideSlug, limit);
  }

  async searchFlights(input: {
    originId?: ItalianCityId;
    destinationId?: string;
  }): Promise<SearchResult[]> {
    const parsed = flightSearchSchema.safeParse(input);
    if (!parsed.success) return [];

    let routes = await this.repo.findAll();
    if (parsed.data.originId) {
      routes = routes.filter((r) => r.originId === parsed.data.originId);
    }
    if (parsed.data.destinationId) {
      routes = routes.filter(
        (r) => r.destinationId === parsed.data.destinationId
      );
    }

    return routes.map((r) => ({
      id: r.id,
      type: "flight" as const,
      title: `${r.originName} → ${r.destinationName}`,
      subtitle: `da ${r.priceFrom}`,
      href: `/flights#${r.id}`,
      score: 0.8,
    }));
  }

  async getPriceDisclaimer(): Promise<string> {
    return this.repo.getPriceDisclaimer();
  }
}
