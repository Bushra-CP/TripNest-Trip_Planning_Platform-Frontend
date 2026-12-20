import { createSlice } from "@reduxjs/toolkit";
import type { AdminDashboardData } from "../types/admin-dashboard.types";
import { getAdminDashboardThunk } from "./admin-dashboard.thunk";

interface AdminDashboardState {
  data: AdminDashboardData | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AdminDashboardState = {
  data: null,
  isLoading: false,
  error: null,
};

const adminDashboardSlice = createSlice({
  name: "adminDashboard",

  initialState,

  reducers: {
    clearDashboardError(state) {
      state.error = null;
    },

    clearDashboardData(state) {
      state.data = null;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH DASHBOARD DATA
      .addCase(getAdminDashboardThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getAdminDashboardThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })

      .addCase(getAdminDashboardThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Failed to fetch dashboard data.";
      });
  },
});

export const { clearDashboardError, clearDashboardData } =
  adminDashboardSlice.actions;

export default adminDashboardSlice.reducer;
