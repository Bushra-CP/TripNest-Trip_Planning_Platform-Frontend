import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "@/app/store";

import { getAnalyticsThunk } from "../redux/analytics.thunk";
import type { ApiDateRange } from "../types/analytics.types";

export const useAdminAnalytics = (range: ApiDateRange) => {
  const dispatch = useDispatch<AppDispatch>();

  const { data, isLoading, error } = useSelector(
    (state: RootState) => state.adminAnalytics,
  );

  useEffect(() => {
    dispatch(getAnalyticsThunk(range));
  }, [dispatch, range]);

  return {
    data,
    isLoading,
    error,
  };
};
