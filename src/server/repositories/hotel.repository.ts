import type { Hotel } from "@/types";
import {
  HOTEL_IMAGE_KEYS,
  getPolandImage,
  type PolandImageKey,
} from "@/content/images";

/** Mock hotels derived from itinerary data — replace with API later */
const MOCK_HOTELS: Hotel[] = [
  {
    id: "hotel-stary",
    name: "Hotel Stary Kraków",
    citySlug: "krakow",
    stars: 5,
    pricePerNight: "da €140",
    imageKey: "krakowWawel",
    neighborhood: "Stare Miasto",
  },
  {
    id: "raffles-europejski",
    name: "Raffles Europejski",
    citySlug: "warsaw",
    stars: 5,
    pricePerNight: "da €180",
    imageKey: "warsawLazienki",
    neighborhood: "Śródmieście",
  },
  {
    id: "gdańsk-boutique",
    name: "Boutique Hotel Gdańsk",
    citySlug: "gdansk",
    stars: 4,
    pricePerNight: "da €95",
    imageKey: "gdanskWaterfront",
    neighborhood: "Main Town",
  },
];

export interface IHotelRepository {
  findAll(): Promise<Hotel[]>;
  findByCity(citySlug: string): Promise<Hotel[]>;
  findById(id: string): Promise<Hotel | undefined>;
  getImageUrl(hotel: Hotel, width?: number): string;
}

export class MockHotelRepository implements IHotelRepository {
  async findAll(): Promise<Hotel[]> {
    return MOCK_HOTELS;
  }

  async findByCity(citySlug: string): Promise<Hotel[]> {
    return MOCK_HOTELS.filter((h) => h.citySlug === citySlug);
  }

  async findById(id: string): Promise<Hotel | undefined> {
    return MOCK_HOTELS.find((h) => h.id === id);
  }

  getImageUrl(hotel: Hotel, width = 800): string {
    const key: PolandImageKey =
      HOTEL_IMAGE_KEYS[hotel.citySlug] ??
      (hotel.imageKey as PolandImageKey);
    return getPolandImage(key, width);
  }
}
