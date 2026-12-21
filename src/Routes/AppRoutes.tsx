import { BrowserRouter, Routes, Route } from "react-router-dom";

import OtpPage from "@/features/traveler(user)/otp/pages/OtpPage";
import RegisterPage from "@/features/traveler(user)/register/pages/RegisterPage";
import LoginPage from "@/features/traveler(user)/auth/pages/LoginPage";
import HomePage from "@/features/traveler(user)/home/pages/HomePage";
import ForgotPasswordPage from "@/features/traveler(user)/forgot-password/pages/ForgotPasswordPage";
import ProtectedRoute from "@/Routes/ProtectedRoute";
import UnauthorizedPage from "@/features/traveler(user)/error-pages/pages/UnauthorizedPage";
import NotFoundPage from "@/features/traveler(user)/error-pages/pages/NotFoundPage";
import ResetPasswordPage from "@/features/traveler(user)/forgot-password/pages/ResetPasswordPage";
import UserProfile from "@/features/traveler(user)/dashboard/edit-profile/pages/UserProfile";
import UserLayout from "@/layouts/UserLayout";
import PrivacySettingsPage from "@/features/traveler(user)/dashboard/privacy-settings/pages/PrivacySettingsPage";
import ChangePasswordPage from "@/features/traveler(user)/dashboard/privacy-settings/pages/ChangePasswordPage";
import ChangeEmailPage from "@/features/traveler(user)/dashboard/privacy-settings/pages/ChangeEmailPage";
import AdminLoginPage from "@/features/admin/login/pages/AdminLoginPage";
import AdminDashboardPage from "@/features/admin/dashboard/pages/AdminDashboardPage";
import AdminLayout from "@/layouts/AdminLayout";
import UserManagement from "@/features/admin/user-management/pages/UserManagement";
import PublicRoute from "@/Routes/PublicRoute";
import { APP_ROUTES } from "@/shared/constants/routes.constants";
import RightSidebar from "@/features/traveler(user)/trip-planning/components/rightSidebar/RightSidebar";
import TripPlanningPage from "@/features/traveler(user)/trip-planning/pages/TripPlanningPage";
import AIKnowledgeBase from "@/features/admin/ai-knowledge-docs-management/pages/AIKnowledgeBase";
import PostsFeedPage from "@/features/traveler(user)/tripTales/pages/PostsFeedPage";
import PostDetailPage from "@/features/traveler(user)/tripTales/pages/PostDetailPage";
import MyTripsPage from "@/features/traveler(user)/dashboard/my-trips/pages/MyTripsPage";
import AdminTripTalesManagement from "@/features/admin/tripTales-management/pages/AdminTripTalesManagement";
import MyTripTalesProfile from "@/features/traveler(user)/profile/pages/MyTripTalesProfile";
import MyReportsPage from "@/features/traveler(user)/post-reports/pages/MyReportsPage";
import AdminPostReportsPage from "@/features/admin/post-reports/pages/AdminPostReportsPage";
import AdminAnalyticsPage from "@/features/admin/analytics/pages/AdminAnalyticsPage";

export default function AppRoutes() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* OTP VERIFICATION - Accessible to authenticated and unauthenticated users */}
          <Route path={APP_ROUTES.OTP_VERIFICATION} element={<OtpPage />} />
          /*----------------------- PUBLIC ROUTES ------------------------*/
          <Route element={<PublicRoute />}>
            <Route path={APP_ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={APP_ROUTES.REGISTER} element={<RegisterPage />} />
            <Route
              path={APP_ROUTES.FORGOT_PASSWORD}
              element={<ForgotPasswordPage />}
            />
            <Route
              path={APP_ROUTES.RESET_PASSWORD}
              element={<ResetPasswordPage />}
            />
            <Route path={APP_ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />
          </Route>
          //
          <Route element={<UserLayout />}>
            <Route path={APP_ROUTES.HOME_PAGE} element={<HomePage />} />
            <Route
              path={APP_ROUTES.POST_DETAILS}
              element={<PostDetailPage />}
            />
            <Route path={APP_ROUTES.TRIPTALES} element={<PostsFeedPage />} />
            /*----------------------- USER ROUTES ------------------------*/
            <Route element={<ProtectedRoute allowedRoles={["TRAVELER"]} />}>
              <Route path="/edit-profile" element={<UserProfile />} />

              <Route
                path={APP_ROUTES.SETTINGS}
                element={<PrivacySettingsPage />}
              />
              <Route
                path={APP_ROUTES.CHANGE_PASSWORD}
                element={<ChangePasswordPage />}
              />
              <Route
                path={APP_ROUTES.CHANGE_EMAIL}
                element={<ChangeEmailPage />}
              />
              <Route path={APP_ROUTES.MY_TRIPS} element={<MyTripsPage />} />
              <Route
                path={APP_ROUTES.PROFILE}
                element={<MyTripTalesProfile />}
              />
              <Route path={APP_ROUTES.MY_REPORTS} element={<MyReportsPage />} />
            </Route>
          </Route>
          <Route path={APP_ROUTES.TRIP_PLAN} element={<TripPlanningPage />} />
          // /*----------------------- ADMIN ROUTES ------------------------*/
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route element={<AdminLayout />}>
              <Route
                path={APP_ROUTES.ADMIN_DASHBOARD}
                element={<AdminDashboardPage />}
              />
              <Route
                path={APP_ROUTES.ADMIN_USER_MANAGEMENT}
                element={<UserManagement />}
              />
              <Route
                path="/admin/knowledge-base"
                element={<AIKnowledgeBase />}
              />
              <Route
                path={APP_ROUTES.ADMIN_TRIP_TALES_MANAGEMENT}
                element={<AdminTripTalesManagement />}
              />
              <Route
                path={APP_ROUTES.ADMIN_POST_REPORTS}
                element={<AdminPostReportsPage />}
              />
              <Route
                path={APP_ROUTES.ADMIN_ANALYTICS}
                element={<AdminAnalyticsPage />}
              />
            </Route>
          </Route>
          /*----------------------- ERROR ROUTES ------------------------*/
          {/* Forbidden */}
          <Route
            path={APP_ROUTES.UNAUTHERISED_PAGE}
            element={<UnauthorizedPage />}
          />
          {/* Not Found */}
          <Route path={APP_ROUTES.NOT_FOUND_PAGE} element={<NotFoundPage />} />
          <Route
            path={APP_ROUTES.PLAN}
            element={
              <RightSidebar
                isDarkMode={false}
                theme={{
                  surface: undefined,
                  border: undefined,
                  input: undefined,
                  iconButton: undefined,
                  divider: undefined,
                  primaryText: undefined,
                  secondaryText: undefined,
                  mutedText: undefined,
                }}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}
