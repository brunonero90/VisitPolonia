import type { Itinerary, Trip } from "@/types";
import {
  generateMockItinerary,
  type GeneratedItinerary,
} from "@/content/mock-itinerary";
import type { TripFormState } from "@/content/trip-options";
import { tripPlannerSchema } from "@/lib/validation";

export interface IItineraryService {
  generateFromForm(form: TripFormState): Promise<GeneratedItinerary>;
  saveTrip(trip: Trip): Promise<Trip>;
  getItinerary(tripId: string): Promise<Itinerary | undefined>;
}

export class MockItineraryService implements IItineraryService {
  private readonly store = new Map<string, Itinerary>();

  async generateFromForm(form: TripFormState): Promise<GeneratedItinerary> {
    const parsed = tripPlannerSchema.safeParse(form);
    if (!parsed.success) {
      throw new Error("Dati del trip planner non validi");
    }
    return generateMockItinerary(form);
  }

  async saveTrip(trip: Trip): Promise<Trip> {
    return trip;
  }

  async getItinerary(tripId: string): Promise<Itinerary | undefined> {
    return this.store.get(tripId);
  }
}
