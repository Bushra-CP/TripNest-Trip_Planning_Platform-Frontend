import { axiosInstance } from "@/shared/api/axios";
import { SERVER_ROUTES } from "@/shared/constants/routes.constants";
import type { AdminDashboardResponse } from "../types/admin-dashboard.types";

export const adminDashboardApi = {
  async getDashboardData(): Promise<AdminDashboardResponse> {
    const response = await axiosInstance.get<AdminDashboardResponse>(
      SERVER_ROUTES.ADMIN_DASHBOARD,
    );
    console.log(response.data);
    return response.data;
  },
};
