import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";

import {
  addTripExpense,
  getTripExpenses,
  getTripExpensesByCategory,
  updateTripExpense,
  deleteTripExpense,
} from "../../api/trip-expense.api";

import type {
  TripExpense,
  CreateTripExpensePayload,
  UpdateTripExpensePayload,
  GetTripExpensesPayload,
  TripExpenseCategory,
} from "../../types/trip-expense.types";
import type { ChatMessage } from "../../interfaces/ai-planning.interfaces";

interface ApiError {
  message: string;
}

interface AddTripExpenseResult {
  expense: TripExpense;
  conversationHistory?: ChatMessage[];
}

// Add expense
export const addTripExpenseThunk = createAsyncThunk<
  AddTripExpenseResult,
  CreateTripExpensePayload,
  { rejectValue: string }
>("tripExpense/add", async (payload, { rejectWithValue }) => {
  try {
    const result = await addTripExpense(payload);

    if ("expense" in result) {
      return {
        expense: result.expense,
        conversationHistory: result.conversationHistory,
      };
    }

    return {
      expense: result,
    };
  } catch (error) {
    const err = error as AxiosError<ApiError>;

    return rejectWithValue(
      err.response?.data?.message ?? "Failed to add expense",
    );
  }
});

// Get all expenses
export const getTripExpensesThunk = createAsyncThunk<
  TripExpense[],
  GetTripExpensesPayload,
  { rejectValue: string }
>("tripExpense/getAll", async ({ tripId, threadId }, { rejectWithValue }) => {
  try {
    return await getTripExpenses(tripId, threadId);
  } catch (error) {
    const err = error as AxiosError<ApiError>;
    return rejectWithValue(
      err.response?.data?.message ?? "Failed to fetch expenses",
    );
  }
});

// Get expenses by category
export const getTripExpensesByCategoryThunk = createAsyncThunk<
  TripExpense[],
  GetTripExpensesPayload & { category: TripExpenseCategory },
  { rejectValue: string }
>(
  "tripExpense/getByCategory",
  async ({ tripId, threadId, category }, { rejectWithValue }) => {
    try {
      return await getTripExpensesByCategory(tripId, threadId, category);
    } catch (error) {
      const err = error as AxiosError<ApiError>;
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to fetch expenses by category",
      );
    }
  },
);

// Update expense
interface UpdateExpenseThunkPayload {
  expenseId: string;
  tripId: string;
  threadId: string;
  data: UpdateTripExpensePayload;
}

export const updateTripExpenseThunk = createAsyncThunk<
  TripExpense,
  UpdateExpenseThunkPayload,
  { rejectValue: string }
>(
  "tripExpense/update",
  async ({ expenseId, tripId, threadId, data }, { rejectWithValue }) => {
    try {
      return await updateTripExpense(expenseId, tripId, threadId, data);
    } catch (error) {
      const err = error as AxiosError<ApiError>;
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to update expense",
      );
    }
  },
);

// Delete expense
interface DeleteExpenseThunkPayload {
  expenseId: string;
  tripId: string;
  threadId: string;
}

export const deleteTripExpenseThunk = createAsyncThunk<
  string,
  DeleteExpenseThunkPayload,
  { rejectValue: string }
>(
  "tripExpense/delete",
  async ({ expenseId, tripId, threadId }, { rejectWithValue }) => {
    try {
      await deleteTripExpense(expenseId, tripId, threadId);
      return expenseId;
    } catch (error) {
      const err = error as AxiosError<ApiError>;
      return rejectWithValue(
        err.response?.data?.message ?? "Failed to delete expense",
      );
    }
  },
);
