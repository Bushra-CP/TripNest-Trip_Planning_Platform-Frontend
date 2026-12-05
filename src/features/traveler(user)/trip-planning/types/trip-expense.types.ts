export type TripExpenseCategory =
  | "PRIVATE_TRANSPORT"
  | "PUBLIC_TRANSPORT"
  | "ACCOMMODATION"
  | "FOOD"
  | "ACTIVITIES"
  | "OTHER";

export type TripExpenseType = "ESTIMATED" | "LISTED" | "ACTUAL";

export type TripExpenseStatus = "AVAILABLE" | "UNAVAILABLE";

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
  details: Record<string, unknown>;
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
  details?: Record<string, unknown>;
}

export interface UpdateTripExpensePayload {
  title?: string;
  amount?: number | null;
  currency?: string;
  costType?: TripExpenseType;
  status?: TripExpenseStatus;
  source?: string | null;
  details?: Record<string, unknown>;
}

export interface GetTripExpensesPayload {
  tripId: string;
  threadId: string;
}
