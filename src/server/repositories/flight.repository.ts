import type { ItalianCityId } from "@/types";
import type { FlightRoute as ContentFlightRoute } from "@/content/flight-routes";
import {
  ALL_FLIGHT_ROUTES,
  getRoutesFromCity,
  getRoutesToDestination,
  getRouteById,
  getBestDepartureCitiesForDestination,
  ITALIAN_CITIES,
  PRICE_DISCLAIMER,
} from "@/content/flight-routes";

export interface IFlightRepository {
  findAll(): Promise<ContentFlightRoute[]>;
  findByOrigin(cityId: ItalianCityId): Promise<ContentFlightRoute[]>;
  findByDestination(guideSlug: string): Promise<ContentFlightRoute[]>;
  findById(routeId: string): Promise<ContentFlightRoute | undefined>;
  findBestDeparturesForDestination(
    guideSlug: string,
    limit?: number
  ): Promise<ContentFlightRoute[]>;
  getItalianCities(): Promise<typeof ITALIAN_CITIES>;
  getPriceDisclaimer(): Promise<string>;
}

export class MockFlightRepository implements IFlightRepository {
  async findAll(): Promise<ContentFlightRoute[]> {
    return ALL_FLIGHT_ROUTES;
  }

  async findByOrigin(cityId: ItalianCityId): Promise<ContentFlightRoute[]> {
    return getRoutesFromCity(cityId);
  }

  async findByDestination(guideSlug: string): Promise<ContentFlightRoute[]> {
    return getRoutesToDestination(guideSlug);
  }

  async findById(routeId: string): Promise<ContentFlightRoute | undefined> {
    return getRouteById(routeId);
  }

  async findBestDeparturesForDestination(
    guideSlug: string,
    limit = 4
  ): Promise<ContentFlightRoute[]> {
    return getBestDepartureCitiesForDestination(guideSlug, limit);
  }

  async getItalianCities() {
    return ITALIAN_CITIES;
  }

  async getPriceDisclaimer() {
    return PRICE_DISCLAIMER;
  }
}

// Re-export content type for consumers
export type { ContentFlightRoute as FlightRoute };
