export type PublicTransportMode = "BUS" | "TRAIN" | "FLIGHT";

export type PublicTransportPriceStatus = "LISTED" | "ESTIMATED";

export type PublicTransportStatus = "AVAILABLE" | "UNAVAILABLE";

export interface PublicTransportClass {
  name: string;
  price: number;
}

export interface PublicTransportOption {
  mode: PublicTransportMode;
  title: string;
  operator: string | null;

  departure: string | null;
  arrival: string | null;
  duration: number | null;

  // Total price for all passengers.
  price: number | null;

  // Price for one passenger.
  pricePerTicket: number | null;

  // Number of passengers included in the total.
  passengerCount: number | null;

  pricePer: string | null;
  priceStatus: PublicTransportPriceStatus | null;
  priceNote: string | null;

  // Available travel classes and their individual fares.
  classes: PublicTransportClass[];

  source: string | null;
  bookingLinks: string[];
}

export interface PublicTransportSegment {
  plannedFrom: string | null;
  plannedTo: string | null;

  from: string;
  to: string;
  travelDate: string | null;
  status: PublicTransportStatus;
  options: PublicTransportOption[];
}

export interface PublicTransportResponse {
  tripId: string;
  segments: PublicTransportSegment[];
}
