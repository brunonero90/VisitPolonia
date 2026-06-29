export type { IDestinationRepository } from "./destination.repository";
export {
  MockDestinationRepository,
} from "./destination.repository";

export type { IFlightRepository } from "./flight.repository";
export { MockFlightRepository } from "./flight.repository";

export type { IGuideRepository } from "./guide.repository";
export { MockGuideRepository } from "./guide.repository";

export type { IHotelRepository } from "./hotel.repository";
export { MockHotelRepository } from "./hotel.repository";

import { MockDestinationRepository } from "./destination.repository";
import { MockFlightRepository } from "./flight.repository";
import { MockGuideRepository } from "./guide.repository";
import { MockHotelRepository } from "./hotel.repository";

/** Singleton repository instances — swap for API-backed implementations later */
export const destinationRepository = new MockDestinationRepository();
export const flightRepository = new MockFlightRepository();
export const guideRepository = new MockGuideRepository();
export const hotelRepository = new MockHotelRepository();
