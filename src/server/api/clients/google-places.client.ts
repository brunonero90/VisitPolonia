export interface PlaceResult {
  placeId: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface GooglePlacesClient {
  searchPlaces(query: string, region?: string): Promise<PlaceResult[]>;
  getPlaceDetails(placeId: string): Promise<PlaceResult | null>;
}
