import { createSlice } from "@reduxjs/toolkit";

import type { AnalyticsDashboardData } from "../types/analytics.types";
import { getAnalyticsThunk } from "./analytics.thunk";

interface AnalyticsState {
  data: AnalyticsDashboardData | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  data: null,
  isLoading: false,
  error: null,
};

const analyticsSlice = createSlice({
  name: "adminAnalytics",

  initialState,

  reducers: {
    clearAnalyticsError(state) {
      state.error = null;
    },

    clearAnalyticsData(state) {
      state.data = null;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // FETCH ANALYTICS DATA
      .addCase(getAnalyticsThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getAnalyticsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })

      .addCase(getAnalyticsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to fetch analytics data.";
      });
  },
});

export const { clearAnalyticsError, clearAnalyticsData } =
  analyticsSlice.actions;

export default analyticsSlice.reducer;
