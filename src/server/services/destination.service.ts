import type { Destination, SearchResult } from "@/types";
import type { IDestinationRepository } from "@/server/repositories/destination.repository";
import { destinationRepository } from "@/server/repositories";

export interface IDestinationService {
  listDestinations(): Promise<Destination[]>;
  getDestination(slug: string): Promise<Destination | undefined>;
  searchDestinations(query: string): Promise<SearchResult[]>;
}

export class MockDestinationService implements IDestinationService {
  constructor(
    private readonly repo: IDestinationRepository = destinationRepository
  ) {}

  async listDestinations(): Promise<Destination[]> {
    return this.repo.findAll();
  }

  async getDestination(slug: string): Promise<Destination | undefined> {
    return this.repo.findBySlug(slug);
  }

  async searchDestinations(query: string): Promise<SearchResult[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const all = await this.repo.findAll();
    return all
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      )
      .map((d) => ({
        id: d.slug,
        type: "destination" as const,
        title: d.name,
        subtitle: d.description,
        href: `/destinations/${d.slug}`,
        score: d.name.toLowerCase().startsWith(q) ? 1 : 0.5,
      }));
  }
}
