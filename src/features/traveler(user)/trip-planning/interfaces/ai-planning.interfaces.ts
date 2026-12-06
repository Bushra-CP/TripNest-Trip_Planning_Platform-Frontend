import type { RagSource } from "../types/ai-planning.types";
import type { PublicTransportResponse } from "../types/public-transport.types";

export type MessageRole = "user" | "assistant";

export interface PublicTransportMessageSegment {
  from: string;
  to: string;
  travelDate: string | null;
  modes: ("BUS" | "TRAIN" | "FLIGHT")[];
}

export interface PublicTransportMessageContext {
  segments: PublicTransportMessageSegment[];
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  ragSources?: RagSource[];
  publicTransport?: PublicTransportResponse | null;
  publicTransportContext?: PublicTransportMessageContext;
}
