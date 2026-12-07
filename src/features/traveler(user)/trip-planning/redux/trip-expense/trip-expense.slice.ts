import { createSlice } from "@reduxjs/toolkit";
import type { TripExpense } from "../../types/trip-expense.types";
import {
  addTripExpenseThunk,
  deleteTripExpenseThunk,
  getTripExpensesByCategoryThunk,
  getTripExpensesThunk,
  updateTripExpenseThunk,
} from "./trip-expense.thunk";

interface TripExpenseState {
  expenses: TripExpense[];
  loading: boolean;
  error: string | null;
}

const initialState: TripExpenseState = {
  expenses: [],
  loading: false,
  error: null,
};

const tripExpenseSlice = createSlice({
  name: "tripExpense",
  initialState,
  reducers: {
    clearTripExpenses: (state) => {
      state.expenses = [];
      state.error = null;
    },

    clearTripExpenseError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // Add expense
    builder
      .addCase(addTripExpenseThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTripExpenseThunk.fulfilled, (state, action) => {
        state.loading = false;

        const expense = action.payload.expense;

        const existingIndex = state.expenses.findIndex(
          (item) => item._id === expense._id,
        );

        if (existingIndex !== -1) {
          state.expenses[existingIndex] = expense;
        } else {
          state.expenses.unshift(expense);
        }
      })
      .addCase(addTripExpenseThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to add expense";
      });

    // Get all expenses
    builder
      .addCase(getTripExpensesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTripExpensesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.expenses = action.payload;
      })
      .addCase(getTripExpensesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch expenses";
      });

    // Get expenses by category
    builder
      .addCase(getTripExpensesByCategoryThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTripExpensesByCategoryThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.expenses = action.payload;
      })
      .addCase(getTripExpensesByCategoryThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch expenses by category";
      });

    // Update expense
    builder
      .addCase(updateTripExpenseThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTripExpenseThunk.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.expenses.findIndex(
          (expense) => expense._id === action.payload._id,
        );

        if (index !== -1) {
          state.expenses[index] = action.payload;
        }
      })
      .addCase(updateTripExpenseThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to update expense";
      });

    // Delete expense
    builder
      .addCase(deleteTripExpenseThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTripExpenseThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.expenses = state.expenses.filter(
          (expense) => expense._id !== action.payload,
        );
      })
      .addCase(deleteTripExpenseThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to delete expense";
      });
  },
});

export const { clearTripExpenses, clearTripExpenseError } =
  tripExpenseSlice.actions;

export default tripExpenseSlice.reducer;
