import type { AppDispatch, RootState } from "@/app/store";
import { useDispatch, useSelector } from "react-redux";
import {
  addTripExpenseThunk,
  deleteTripExpenseThunk,
  getTripExpensesByCategoryThunk,
  getTripExpensesThunk,
  updateTripExpenseThunk,
} from "../redux/trip-expense/trip-expense.thunk";
import {
  clearTripExpenseError,
  clearTripExpenses,
} from "../redux/trip-expense/trip-expense.slice";
import { setConversationHistory } from "../redux/ai-planning/ai-planning.slice";

export const useTripExpense = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { expenses, loading, error } = useSelector(
    (state: RootState) => state.tripExpense,
  );

  const addExpense = async (
    payload: Parameters<typeof addTripExpenseThunk>[0],
  ) => {
    const result = await dispatch(addTripExpenseThunk(payload)).unwrap();

    if (result.conversationHistory) {
      dispatch(setConversationHistory(result.conversationHistory));
    }

    return result.expense;
  };

  return {
    expenses,
    loading,
    error,

    addExpense,

    getExpenses: (payload: Parameters<typeof getTripExpensesThunk>[0]) =>
      dispatch(getTripExpensesThunk(payload)).unwrap(),

    getExpensesByCategory: (
      payload: Parameters<typeof getTripExpensesByCategoryThunk>[0],
    ) => dispatch(getTripExpensesByCategoryThunk(payload)).unwrap(),

    updateExpense: (payload: Parameters<typeof updateTripExpenseThunk>[0]) =>
      dispatch(updateTripExpenseThunk(payload)).unwrap(),

    deleteExpense: (payload: Parameters<typeof deleteTripExpenseThunk>[0]) =>
      dispatch(deleteTripExpenseThunk(payload)).unwrap(),

    clearExpenses: () => dispatch(clearTripExpenses()),

    clearError: () => dispatch(clearTripExpenseError()),
  };
};
