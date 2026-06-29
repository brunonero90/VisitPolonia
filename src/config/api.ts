/**
 * API endpoint configuration — used by future API clients.
 * Values are placeholders until live integrations ship.
 */
export const apiConfig = {
  amadeus: {
    baseUrl: process.env.AMADEUS_API_URL ?? "https://api.amadeus.com",
    clientId: process.env.AMADEUS_CLIENT_ID ?? "",
    clientSecret: process.env.AMADEUS_CLIENT_SECRET ?? "",
  },
  skyscanner: {
    baseUrl: process.env.SKYSCANNER_API_URL ?? "https://partners.api.skyscanner.net",
    apiKey: process.env.SKYSCANNER_API_KEY ?? "",
  },
  googlePlaces: {
    baseUrl: "https://maps.googleapis.com/maps/api",
    apiKey: process.env.GOOGLE_PLACES_API_KEY ?? "",
  },
  openai: {
    baseUrl: process.env.OPENAI_API_URL ?? "https://api.openai.com/v1",
    apiKey: process.env.OPENAI_API_KEY ?? "",
  },
  weather: {
    baseUrl: process.env.WEATHER_API_URL ?? "https://api.openweathermap.org/data/2.5",
    apiKey: process.env.WEATHER_API_KEY ?? "",
  },
} as const;
