export type SettlementStatus = "PENDING" | "PAID";

// A suggested repayment between two members.
export interface SettlementSuggestion {
  paidBy: string;
  paidTo: string;
  amount: number;
}

// A saved settlement record.
export interface ExpenseSettlement {
  _id: string;
  tripId: string;
  paidBy: string;
  paidTo: string;
  amount: number;
  currency: string;
  status: SettlementStatus;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// Payload for creating a settlement.
export interface CreateExpenseSettlementPayload {
  tripId: string;
  threadId: string;
  paidBy: string;
  paidTo: string;
  amount: number;
  currency?: string;
}

// Payload for fetching settlements and suggestions.
export interface GetExpenseSettlementsPayload {
  tripId: string;
  threadId: string;
}

// Payload for marking a settlement as paid.
export interface MarkSettlementPaidPayload {
  settlementId: string;
  tripId: string;
  threadId: string;
}

export interface MemberBalanceSummary {
  userId: string;
  totalPaid: number;
  totalShare: number;
  settlementPaid: number;
  settlementReceived: number;
  balance: number;
}
