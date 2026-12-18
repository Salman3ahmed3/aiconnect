export type Cabin = "economy" | "premium" | "business" | "first";

export type FlightQuery = {
  from: string;
  to: string;
  depart: string; // YYYY-MM-DD
  return?: string;
  adults: number;
  children: number;
  infants: number;
  cabin: Cabin;
  nonstop?: boolean;
};

export type Segment = {
  from: string;
  to: string;
  departAt: string; // local ISO without zone: YYYY-MM-DDTHH:mm
  arriveAt: string;
  carrier: string;
  flightNumber: string;
  durationMin: number;
  aircraft?: string;
};

export type Slice = {
  segments: Segment[];
  durationMin: number;
  stops: number;
  /** false when the provider only gives a summary (no per-leg detail, e.g. cached fares). */
  detailed?: boolean;
};

export type Offer = {
  id: string;
  slices: Slice[];
  priceUsd: number;
  /** "total" = all passengers; "per-adult" = cached lowest fare for one adult. */
  priceBasis: "total" | "per-adult";
  validatingCarrier: string;
  cabin: Cabin;
  /** Omitted when the provider doesn't report baggage. */
  baggage?: { cabin: boolean; checked: number };
  refundable: boolean;
  seatsLeft?: number;
  source: "sample" | "amadeus" | "travelpayouts";
  /** ISO time the fare was last seen (cached providers). */
  foundAt?: string;
  deepLink: string;
};

export type SearchResult = {
  query: FlightQuery;
  offers: Offer[];
  live: boolean;
  provider: string;
  /** Data quality notice shown above results. */
  notice?: "sample" | "cached";
  /** Partner search link when the provider has no fare for these exact dates. */
  fallbackUrl?: string;
  currency: "USD";
  generatedAt: string;
};
