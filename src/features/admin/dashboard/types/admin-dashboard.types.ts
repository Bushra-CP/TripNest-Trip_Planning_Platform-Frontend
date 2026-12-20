export interface DashboardUserStats {
  totalUsers: number;
  activeUsers: number;
  blockedUsers: number;
}

export interface DashboardTripStats {
  totalTrips: number;
  planningTrips: number;
  readyTrips: number;
  completedTrips: number;
  cancelledTrips: number;
}

export interface DashboardRecentRegistration {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
  isActive: boolean;
}

export interface DashboardTripTalesStats {
  totalPosts: number;
  publishedPosts: number;
  blockedPosts: number;
}

export interface DashboardRecentTripTale {
  id: string;
  title: string;
  destination: string;
  author: string;
  profileImageUrl: string;
  status: string;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
}

export interface AdminDashboardData {
  users: DashboardUserStats;
  trips: DashboardTripStats;
  recentRegistrations: DashboardRecentRegistration[];
  tripTales: DashboardTripTalesStats;
  recentTripTales: DashboardRecentTripTale[];
}

export interface AdminDashboardResponse {
  success: boolean;
  message: string;
  data: AdminDashboardData;
}
