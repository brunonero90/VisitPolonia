import type { Destination } from "@/types";
import type { DestinationGuide } from "@/content/destination-guides";
import {
  destinations,
  getDestinationBySlug,
} from "@/content/destinations";
import {
  getDestinationGuide,
  getAllGuideSlugs,
} from "@/content/destination-guides";

export interface IDestinationRepository {
  findAll(): Promise<Destination[]>;
  findBySlug(slug: string): Promise<Destination | undefined>;
  findGuideBySlug(slug: string): Promise<DestinationGuide | undefined>;
  findAllGuideSlugs(): Promise<string[]>;
}

export class MockDestinationRepository implements IDestinationRepository {
  async findAll(): Promise<Destination[]> {
    return destinations;
  }

  async findBySlug(slug: string): Promise<Destination | undefined> {
    return getDestinationBySlug(slug);
  }

  async findGuideBySlug(slug: string): Promise<DestinationGuide | undefined> {
    return getDestinationGuide(slug);
  }

  async findAllGuideSlugs(): Promise<string[]> {
    return getAllGuideSlugs();
  }
}
