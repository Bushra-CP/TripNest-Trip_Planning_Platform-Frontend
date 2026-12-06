import { axiosInstance } from "@/shared/api/axios";

import type {
  CreateExpenseSettlementPayload,
  ExpenseSettlement,
  GetExpenseSettlementsPayload,
  MarkSettlementPaidPayload,
  MemberBalanceSummary,
  SettlementSuggestion,
} from "../types/expense-settlement.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Get settlement suggestions
export const getSettlementSuggestions = async ({
  tripId,
  threadId,
}: GetExpenseSettlementsPayload): Promise<SettlementSuggestion[]> => {
  const response = await axiosInstance.get<ApiResponse<SettlementSuggestion[]>>(
    `trip-planning/trip-settlements/${tripId}/suggestions`,
    {
      params: { threadId },
    },
  );

  return response.data.data;
};

// Get all settlements for a trip
export const getExpenseSettlements = async ({
  tripId,
  threadId,
}: GetExpenseSettlementsPayload): Promise<ExpenseSettlement[]> => {
  const response = await axiosInstance.get<ApiResponse<ExpenseSettlement[]>>(
    `trip-planning/trip-settlements/${tripId}`,
    {
      params: { threadId },
    },
  );

  return response.data.data;
};

// Create a settlement
export const createExpenseSettlement = async (
  payload: CreateExpenseSettlementPayload,
): Promise<ExpenseSettlement> => {
  const response = await axiosInstance.post<ApiResponse<ExpenseSettlement>>(
    "trip-planning/trip-settlements",
    payload,
  );

  return response.data.data;
};

// Mark a settlement as paid
export const markSettlementAsPaid = async ({
  settlementId,
  tripId,
  threadId,
}: MarkSettlementPaidPayload): Promise<ExpenseSettlement> => {
  const response = await axiosInstance.patch<ApiResponse<ExpenseSettlement>>(
    `trip-planning/trip-settlements/${settlementId}/paid`,
    {
      tripId,
      threadId,
    },
  );

  return response.data.data;
};

// Get member-wise expense and settlement balances
export const getMemberBalances = async ({
  tripId,
  threadId,
}: GetExpenseSettlementsPayload): Promise<MemberBalanceSummary[]> => {
  const response = await axiosInstance.get<ApiResponse<MemberBalanceSummary[]>>(
    `trip-planning/trip-settlements/${tripId}/balances`,
    {
      params: { threadId },
    },
  );

  return response.data.data;
};
