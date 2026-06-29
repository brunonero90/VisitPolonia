import type { DestinationGuide } from "@/content/destination-guides";
import {
  getDestinationGuide,
  getAllGuideSlugs,
  DESTINATION_GUIDES,
} from "@/content/destination-guides";

export interface IGuideRepository {
  findBySlug(slug: string): Promise<DestinationGuide | undefined>;
  findAllSlugs(): Promise<string[]>;
  findAll(): Promise<DestinationGuide[]>;
}

export class MockGuideRepository implements IGuideRepository {
  async findBySlug(slug: string): Promise<DestinationGuide | undefined> {
    return getDestinationGuide(slug);
  }

  async findAllSlugs(): Promise<string[]> {
    return getAllGuideSlugs();
  }

  async findAll(): Promise<DestinationGuide[]> {
    return Object.values(DESTINATION_GUIDES);
  }
}
