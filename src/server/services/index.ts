export type { IDestinationService } from "./destination.service";
export { MockDestinationService } from "./destination.service";

export type { IFlightService } from "./flight.service";
export { MockFlightService } from "./flight.service";

export type { IItineraryService } from "./itinerary.service";
export { MockItineraryService } from "./itinerary.service";

export type { ISearchService } from "./search.service";
export { MockSearchService } from "./search.service";

export type { IImageService } from "./image.service";
export { MockImageService } from "./image.service";

export type { INewsletterService } from "./newsletter.service";
export { MockNewsletterService } from "./newsletter.service";

export {
  BrevoNewsletterService,
  isBrevoConfigured,
  newsletterService,
} from "./brevo-newsletter.service";

export type { IHeroService, HeroContent } from "./hero.service";
export { MockHeroService } from "./hero.service";

import { MockDestinationService } from "./destination.service";
import { MockFlightService } from "./flight.service";
import { MockItineraryService } from "./itinerary.service";
import { MockSearchService } from "./search.service";
import { MockImageService } from "./image.service";
import { MockHeroService } from "./hero.service";

/** Singleton service instances — replace with live API implementations when feature flags enable */
export const destinationService = new MockDestinationService();
export const flightService = new MockFlightService();
export const itineraryService = new MockItineraryService();
export const searchService = new MockSearchService();
export const imageService = new MockImageService();
export const heroService = new MockHeroService();
