import { createSlice } from "@reduxjs/toolkit";

import type {
  ExpenseSettlement,
  MemberBalanceSummary,
  SettlementSuggestion,
} from "../../types/expense-settlement.types";

import {
  fetchSettlementSuggestionsThunk,
  fetchExpenseSettlementsThunk,
  createExpenseSettlementThunk,
  markSettlementAsPaidThunk,
  fetchMemberBalancesThunk,
} from "./expense-settlement.thunk";

interface ExpenseSettlementState {
  settlements: ExpenseSettlement[];
  suggestions: SettlementSuggestion[];
  memberBalances: MemberBalanceSummary[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ExpenseSettlementState = {
  settlements: [],
  suggestions: [],
  memberBalances: [],
  isLoading: false,
  error: null,
};

const expenseSettlementSlice = createSlice({
  name: "expenseSettlement",
  initialState,
  reducers: {
    clearSettlementError: (state) => {
      state.error = null;
    },
    clearSettlementState: (state) => {
      state.settlements = [];
      state.suggestions = [];
      state.memberBalances = [];
      state.error = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch settlement suggestions
      .addCase(fetchSettlementSuggestionsThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSettlementSuggestionsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.suggestions = action.payload;
      })
      .addCase(fetchSettlementSuggestionsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to fetch suggestions";
      })

      // Fetch settlement history
      .addCase(fetchExpenseSettlementsThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchExpenseSettlementsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.settlements = action.payload;
      })
      .addCase(fetchExpenseSettlementsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to fetch settlements";
      })

      // Create settlement
      .addCase(createExpenseSettlementThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createExpenseSettlementThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.settlements.unshift(action.payload);
      })
      .addCase(createExpenseSettlementThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to create settlement";
      })

      // Mark settlement as paid
      .addCase(markSettlementAsPaidThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(markSettlementAsPaidThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        const index = state.settlements.findIndex(
          (settlement) => settlement._id === action.payload._id,
        );

        if (index !== -1) {
          state.settlements[index] = action.payload;
        }
      })
      .addCase(markSettlementAsPaidThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to update settlement";
      })

      // Fetch member balances
      .addCase(fetchMemberBalancesThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMemberBalancesThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.memberBalances = action.payload;
      })
      .addCase(fetchMemberBalancesThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to fetch member balances";
      });
  },
});

export const { clearSettlementError, clearSettlementState } =
  expenseSettlementSlice.actions;

export default expenseSettlementSlice.reducer;
