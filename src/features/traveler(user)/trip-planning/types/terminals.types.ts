export type TerminalType = "AIRPORT" | "RAILWAY_STATION" | "BUS_STATION";

export type TerminalOperationalStatus = "OPERATIONAL" | "UNKNOWN";

export interface Terminal {
  googlePlaceId: string;
  name: string;

  city: string;
  state: string;

  type: TerminalType;

  address: string | null;

  location: {
    latitude: number;
    longitude: number;
  };

  googleMapsUri: string | null;

  locationCategory: "SAME_CITY" | "NEARBY_CITY";

  approximateDistanceKm: number | null;

  isMajorPassengerTerminal: boolean;

  operationalStatus: TerminalOperationalStatus;
}

export interface TerminalLocationOptions {
  city: string | null;
  terminals: Terminal[];
  selectedTerminal: Terminal | null;
}

export interface TerminalSelectionState {
  status: "NOT_STARTED" | "PENDING" | "COMPLETED";
  source: TerminalLocationOptions;
  destination: TerminalLocationOptions;
}
