import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "@/app/store";

import {
  fetchSettlementSuggestionsThunk,
  fetchExpenseSettlementsThunk,
  createExpenseSettlementThunk,
  markSettlementAsPaidThunk,
  fetchMemberBalancesThunk,
} from "../redux/expense-settlement/expense-settlement.thunk";

import type {
  CreateExpenseSettlementPayload,
  GetExpenseSettlementsPayload,
  MarkSettlementPaidPayload,
  MemberBalanceSummary,
} from "../types/expense-settlement.types";

export const useExpenseSettlement = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { settlements, suggestions, memberBalances, isLoading, error } =
    useSelector((state: RootState) => state.expenseSettlement);

  const tripMode = useSelector((state: RootState) => state.tripPlanning.mode);
  const isGroupTrip = tripMode === "group";

  const fetchSuggestions = async (payload: GetExpenseSettlementsPayload) => {
    return await dispatch(fetchSettlementSuggestionsThunk(payload)).unwrap();
  };

  const fetchSettlements = async (payload: GetExpenseSettlementsPayload) => {
    return await dispatch(fetchExpenseSettlementsThunk(payload)).unwrap();
  };

  const fetchMemberBalances = async (
    payload: GetExpenseSettlementsPayload,
  ): Promise<MemberBalanceSummary[]> => {
    return await dispatch(fetchMemberBalancesThunk(payload)).unwrap();
  };

  const createSettlement = async (payload: CreateExpenseSettlementPayload) => {
    const result = await dispatch(
      createExpenseSettlementThunk(payload),
    ).unwrap();

    // Refresh suggestions and member balances after creating a settlement.
    await Promise.all([
      dispatch(
        fetchSettlementSuggestionsThunk({
          tripId: payload.tripId,
          threadId: payload.threadId,
        }),
      ),
      dispatch(
        fetchMemberBalancesThunk({
          tripId: payload.tripId,
          threadId: payload.threadId,
        }),
      ),
    ]);

    return result;
  };

  const markAsPaid = async (payload: MarkSettlementPaidPayload) => {
    const result = await dispatch(markSettlementAsPaidThunk(payload)).unwrap();

    // Refresh suggestions and member balances after creating a settlement.
    await Promise.all([
      dispatch(
        fetchSettlementSuggestionsThunk({
          tripId: payload.tripId,
          threadId: payload.threadId,
        }),
      ),
      dispatch(
        fetchMemberBalancesThunk({
          tripId: payload.tripId,
          threadId: payload.threadId,
        }),
      ),
    ]);

    return result;
  };

  return {
    settlements,
    suggestions,
    memberBalances,
    isLoading,
    error,
    fetchSuggestions,
    fetchSettlements,
    fetchMemberBalances,
    createSettlement,
    markAsPaid,
    isGroupTrip,
  };
};
