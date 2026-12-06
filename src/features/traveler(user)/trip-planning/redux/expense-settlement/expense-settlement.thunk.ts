import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import {
  getSettlementSuggestions,
  getExpenseSettlements,
  createExpenseSettlement,
  markSettlementAsPaid,
  getMemberBalances,
} from "../../api/expense-settlement.api";

import type {
  CreateExpenseSettlementPayload,
  ExpenseSettlement,
  GetExpenseSettlementsPayload,
  MarkSettlementPaidPayload,
  MemberBalanceSummary,
  SettlementSuggestion,
} from "../../types/expense-settlement.types";

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message;
  }

  return error instanceof Error ? error.message : "Something went wrong";
};

// Fetch settlement suggestions
export const fetchSettlementSuggestionsThunk = createAsyncThunk<
  SettlementSuggestion[],
  GetExpenseSettlementsPayload,
  { rejectValue: string }
>(
  "expenseSettlement/fetchSuggestions",
  async (payload, { rejectWithValue }) => {
    try {
      return await getSettlementSuggestions(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Fetch settlement history
export const fetchExpenseSettlementsThunk = createAsyncThunk<
  ExpenseSettlement[],
  GetExpenseSettlementsPayload,
  { rejectValue: string }
>(
  "expenseSettlement/fetchSettlements",
  async (payload, { rejectWithValue }) => {
    try {
      return await getExpenseSettlements(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Create a settlement
export const createExpenseSettlementThunk = createAsyncThunk<
  ExpenseSettlement,
  CreateExpenseSettlementPayload,
  { rejectValue: string }
>(
  "expenseSettlement/createSettlement",
  async (payload, { rejectWithValue }) => {
    try {
      return await createExpenseSettlement(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Mark a settlement as paid
export const markSettlementAsPaidThunk = createAsyncThunk<
  ExpenseSettlement,
  MarkSettlementPaidPayload,
  { rejectValue: string }
>("expenseSettlement/markAsPaid", async (payload, { rejectWithValue }) => {
  try {
    return await markSettlementAsPaid(payload);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// Fetch member-wise expense and settlement balances
export const fetchMemberBalancesThunk = createAsyncThunk<
  MemberBalanceSummary[],
  GetExpenseSettlementsPayload,
  { rejectValue: string }
>(
  "expenseSettlement/fetchMemberBalances",
  async (payload, { rejectWithValue }) => {
    try {
      return await getMemberBalances(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
