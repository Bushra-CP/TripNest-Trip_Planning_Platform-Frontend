import { axiosInstance } from "@/shared/api/axios";

import type {
  AddTripExpenseResponse,
  CreateTripExpensePayload,
  TripExpense,
  TripExpenseCategory,
} from "../types/trip-expense.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export type UpdateTripExpensePayload = Partial<
  Pick<
    CreateTripExpensePayload,
    | "title"
    | "amount"
    | "currency"
    | "costType"
    | "status"
    | "source"
    | "details"
  >
>;

// Add expense
export const addTripExpense = async (
  payload: CreateTripExpensePayload,
): Promise<TripExpense | AddTripExpenseResponse> => {
  if (payload.category === "PUBLIC_TRANSPORT") {
    const response = await axiosInstance.post<
      ApiResponse<AddTripExpenseResponse>
    >("trip-planning/trip-expenses", payload);

    return response.data.data;
  }

  const response = await axiosInstance.post<ApiResponse<TripExpense>>(
    "trip-planning/trip-expenses",
    payload,
  );

  return response.data.data;
};

// Get all expenses for a trip
export const getTripExpenses = async (
  tripId: string,
  threadId: string,
): Promise<TripExpense[]> => {
  const response = await axiosInstance.get<ApiResponse<TripExpense[]>>(
    `trip-planning/trip-expenses/${tripId}`,
    {
      params: { threadId },
    },
  );

  return response.data.data;
};

// Get expenses by category
export const getTripExpensesByCategory = async (
  tripId: string,
  threadId: string,
  category: TripExpenseCategory,
): Promise<TripExpense[]> => {
  const response = await axiosInstance.get<ApiResponse<TripExpense[]>>(
    `trip-planning/trip-expenses/${tripId}/category/${category}`,
    {
      params: { threadId },
    },
  );

  return response.data.data;
};

// Update expense
export const updateTripExpense = async (
  expenseId: string,
  tripId: string,
  threadId: string,
  payload: UpdateTripExpensePayload,
): Promise<TripExpense> => {
  const response = await axiosInstance.patch<ApiResponse<TripExpense>>(
    `trip-planning/trip-expenses/${expenseId}`,
    {
      tripId,
      threadId,
      ...payload,
    },
  );

  return response.data.data;
};

// Delete expense
export const deleteTripExpense = async (
  expenseId: string,
  tripId: string,
  threadId: string,
): Promise<void> => {
  await axiosInstance.delete<ApiResponse<null>>(
    `trip-planning/trip-expenses/${expenseId}`,
    {
      params: {
        tripId,
        threadId,
      },
    },
  );
};
