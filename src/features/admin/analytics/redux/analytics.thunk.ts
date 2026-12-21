import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";

import { analyticsApi } from "../api/analytics.api";
import type {
  AnalyticsDashboardData,
  ApiDateRange,
} from "../types/analytics.types";

interface ApiError {
  message: string;
}

export const getAnalyticsThunk = createAsyncThunk<
  AnalyticsDashboardData,
  ApiDateRange,
  { rejectValue: string }
>("admin/analytics", async (range, { rejectWithValue }) => {
  try {
    const response = await analyticsApi.getAnalyticsData(range);

    return response.data;
  } catch (error) {
    const err = error as AxiosError<ApiError>;

    return rejectWithValue(
      err.response?.data?.message ?? "Failed to fetch analytics data.",
    );
  }
});
