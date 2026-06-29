export interface SkyscannerQuote {
  quoteId: string;
  minPrice: number;
  currency: string;
  outboundLeg: { origin: string; destination: string };
}

export interface SkyscannerClient {
  browseQuotes(params: {
    country: string;
    currency: string;
    locale: string;
    originPlace: string;
    destinationPlace: string;
  }): Promise<SkyscannerQuote[]>;
  createLiveSearchSession(params: Record<string, string>): Promise<string>;
}
