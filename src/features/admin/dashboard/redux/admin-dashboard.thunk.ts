import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { adminDashboardApi } from "../api/admin-dashboard.api";
import type { AdminDashboardData } from "../types/admin-dashboard.types";

interface ApiError {
  message: string;
}

export const getAdminDashboardThunk = createAsyncThunk<
  AdminDashboardData,
  void,
  { rejectValue: string }
>("admin/dashboard", async (_, { rejectWithValue }) => {
  try {
    const response = await adminDashboardApi.getDashboardData();

    return response.data;
  } catch (error) {
    const err = error as AxiosError<ApiError>;

    return rejectWithValue(
      err.response?.data?.message ?? "Failed to fetch dashboard data.",
    );
  }
});
