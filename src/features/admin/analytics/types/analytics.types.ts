export type DateRangeKey = "today" | "7d" | "30d" | "6m" | "1y" | "custom";

export type ApiDateRange = Exclude<DateRangeKey, "custom">;

export interface AnalyticsOverview {
  totalUsers: number;
  activeUsers: number;
  blockedUsers: number;
  totalTrips: number;
  totalItineraries: number;
  totalTripTales: number;
}

export interface TrendData {
  label: string;
  signups?: number;
  trips?: number;
  stories?: number;
  reports?: number;
}

export interface ItineraryAnalytics {
  popularDestinations: {
    name: string;
    count: number;
  }[];

  travelModes: {
    name: string;
    count: number;
  }[];

  tripTypes: {
    name: string;
    count: number;
  }[];
}

export interface TripTalesAnalytics {
  totalPosts: number;
  publishedPosts: number;
  blockedPosts: number;
  totalLikes: number;
  totalComments: number;

  publicationTrends: {
    label: string;
    stories: number;
  }[];
}

export interface ModerationAnalytics {
  totalReports: number;
  pendingReports: number;
  resolvedReports: number;
  rejectedReports: number;

  reportsByReason: {
    reason: string;
    count: number;
  }[];

  reportsOverTime: {
    label: string;
    reports: number;
  }[];
}

export interface AnalyticsDashboardData {
  overview: AnalyticsOverview;

  userRegistrationTrends: {
    label: string;
    signups: number;
  }[];

  tripTrends: {
    label: string;
    trips: number;
  }[];

  itineraryAnalytics: ItineraryAnalytics;

  tripTalesAnalytics: TripTalesAnalytics;

  moderationAnalytics: ModerationAnalytics;
}

export interface AnalyticsDashboardResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: AnalyticsDashboardData;
}
