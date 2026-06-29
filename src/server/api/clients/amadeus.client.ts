/** Amadeus flight & hotel API — interface only */
export interface AmadeusFlightOffer {
  id: string;
  origin: string;
  destination: string;
  price: { amount: number; currency: string };
  departureAt: string;
}

export interface AmadeusClient {
  searchFlights(params: {
    origin: string;
    destination: string;
    departureDate: string;
    adults?: number;
  }): Promise<AmadeusFlightOffer[]>;
  searchHotels(params: {
    cityCode: string;
    checkIn: string;
    checkOut: string;
  }): Promise<unknown[]>;
}
