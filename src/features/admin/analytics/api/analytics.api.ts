import { axiosInstance } from "@/shared/api/axios";
import { SERVER_ROUTES } from "@/shared/constants/routes.constants";

import type {
  AnalyticsDashboardResponse,
  ApiDateRange,
} from "../types/analytics.types";

export const analyticsApi = {
  async getAnalyticsData(
    range: ApiDateRange,
  ): Promise<AnalyticsDashboardResponse> {
    const response = await axiosInstance.get<AnalyticsDashboardResponse>(
      SERVER_ROUTES.ADMIN_ANALYTICS,
      {
        params: { range },
      },
    );
    console.log(response.data);

    return response.data;
  },
};
