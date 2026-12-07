import type { ChatMessage } from "../interfaces/ai-planning.interfaces";

export type TripExpenseCategory =
  | "PRIVATE_TRANSPORT"
  | "PUBLIC_TRANSPORT"
  | "ACCOMMODATION"
  | "FOOD"
  | "ACTIVITIES"
  | "OTHER";

export type TripExpenseType = "ESTIMATED" | "LISTED" | "ACTUAL";

export type TripExpenseStatus = "AVAILABLE" | "UNAVAILABLE";

export type TripExpenseSplitType = "EQUAL" | "CUSTOM";

// Who contributed money towards an expense.
export interface TripExpensePayment {
  userId: string;
  amount: number;
}

// How much each member is responsible for.
export interface TripExpenseMemberShare {
  userId: string;
  amount: number;
}

export interface TripExpense {
  _id: string;
  tripId: string;
  category: TripExpenseCategory;
  title: string;
  amount: number | null;
  currency: string;
  costType: TripExpenseType;
  status: TripExpenseStatus;
  source: string | null;

  // Public transportation fare information.
  pricePerPassenger?: number | null;
  passengerCount?: number | null;

  details: Record<string, unknown>;

  // Group expense splitting information.
  payments?: TripExpensePayment[];
  splitBetween?: string[];
  splitType?: TripExpenseSplitType;
  memberShares?: TripExpenseMemberShare[];

  createdAt: string;
  updatedAt: string;
}

export interface CreateTripExpensePayload {
  tripId: string;
  threadId: string;
  category: TripExpenseCategory;
  title: string;
  amount: number | null;
  currency?: string;
  costType: TripExpenseType;
  status?: TripExpenseStatus;
  source?: string | null;
  pricePerPassenger?: number | null;
  passengerCount?: number | null;
  details?: Record<string, unknown>;

  // Group expense splitting information.
  payments?: TripExpensePayment[];
  splitBetween?: string[];
  splitType?: TripExpenseSplitType;
  memberShares?: TripExpenseMemberShare[];
}

export interface UpdateTripExpensePayload {
  title?: string;
  amount?: number | null;
  currency?: string;
  costType?: TripExpenseType;
  status?: TripExpenseStatus;
  source?: string | null;
  details?: Record<string, unknown>;

  pricePerPassenger?: number | null;
  passengerCount?: number | null;

  // Group expense splitting information.
  payments?: TripExpensePayment[];
  splitBetween?: string[];
  splitType?: TripExpenseSplitType;
  memberShares?: TripExpenseMemberShare[];
}

export interface GetTripExpensesPayload {
  tripId: string;
  threadId: string;
}

export interface AddTripExpenseResponse {
  expense: TripExpense;
  conversationHistory: ChatMessage[];
}
