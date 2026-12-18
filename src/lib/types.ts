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
};

export type Offer = {
  id: string;
  slices: Slice[];
  priceUsd: number; // total for all passengers
  validatingCarrier: string;
  cabin: Cabin;
  baggage: { cabin: boolean; checked: number };
  refundable: boolean;
  seatsLeft?: number;
  source: "sample" | "amadeus";
  deepLink: string;
};

export type SearchResult = {
  query: FlightQuery;
  offers: Offer[];
  live: boolean;
  provider: string;
  currency: "USD";
  generatedAt: string;
};
