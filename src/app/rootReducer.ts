import { combineReducers } from "@reduxjs/toolkit";
import registerReducer from "../features/traveler(user)/register/redux/register.slice";
import authReducer from "../features/traveler(user)/auth/redux/authSlice";
import storage from "redux-persist/es/storage";
import { persistReducer } from "redux-persist";
import forgotPasswordSlice from "../features/traveler(user)/forgot-password/redux/forgot-password.slice";
import otpSlice from "../features/traveler(user)/otp/redux/otp.slice";
import userSlice from "../features/admin/user-management/redux/users.slice";
import chatSlice from "../features/traveler(user)/trip-planning/redux/chat/chat.slice";
import aiPlanningSlice from "../features/traveler(user)/trip-planning/redux/ai-planning/ai-planning.slice";
import knowledgeDocumentSlice from "../features/admin/ai-knowledge-docs-management/redux/knowledge-document.slice";
import tripTalesSlice from "../features/traveler(user)/tripTales/redux/trip-tales.slice";
import myTripsSlice from "../features/traveler(user)/dashboard/my-trips/redux/my-trips.slice";
import vehicleSlice from "../features/traveler(user)/trip-planning/redux/vehicle/vehicle.slice";
import tripPlanningSlice from "../features/traveler(user)/trip-planning/redux/trip-planning/trip-planning.slice";
import memberSlice from "../features/traveler(user)/trip-planning/redux/member/member.slice";
import tripVehicleSlice from "../features/traveler(user)/trip-planning/redux/trip-vehicle/trip-vehicle.slice";
import tripCostSlice from "../features/traveler(user)/trip-planning/redux/trip-cost/trip-cost.slice";
import adminTripTalesSlice from "@/features/admin/tripTales-management/redux/admin-trip-tales.slice";
import tripTalesLikesSlice from "@/features/traveler(user)/tripTales/redux/trip-tales-likes.slice";
import tripTalesCommentsSlice from "../features/traveler(user)/tripTales/redux/trip-tales-comments.slice";
import postReportSlice from "../features/traveler(user)/post-reports/redux/post-report.slice";
import adminPostReportsSlice from "@/features/admin/post-reports/redux/admin-post-reports.slice";
import tripExpenseSlice from "@/features/traveler(user)/trip-planning/redux/trip-expense/trip-expense.slice";
import expenseSettlementSlice from "@/features/traveler(user)/trip-planning/redux/expense-settlement/expense-settlement.slice";
import adminDashboardSlice from "../features/admin/dashboard/redux/admin-dashboard.slice";
import analyticsSlice from "../features/admin/analytics/redux/analytics.slice";

const authPersistConfig = {
  key: "auth",
  storage,
  blacklist: ["accessToken", "isLoading", "error"],
};

const aiPlanningPersistConfig = {
  key: "aiPlanning",
  storage,
  whitelist: ["threadId"],
};

export const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  register: registerReducer,
  forgotPassword: forgotPasswordSlice,
  otp: otpSlice,
  user: userSlice, //admin user management related
  tripPlanning: tripPlanningSlice,
  chat: chatSlice,
  aiPlanning: persistReducer(aiPlanningPersistConfig, aiPlanningSlice),
  knowledgeDocuments: knowledgeDocumentSlice,
  tripTales: tripTalesSlice,
  myTrips: myTripsSlice,
  vehicle: vehicleSlice,
  member: memberSlice,
  tripVehicle: tripVehicleSlice,
  tripCost: tripCostSlice,
  adminTripTales: adminTripTalesSlice,
  tripTalesLikes: tripTalesLikesSlice,
  tripTalesComments: tripTalesCommentsSlice,
  postReport: postReportSlice,
  adminPostReports: adminPostReportsSlice, //admin post reports management related
  tripExpense: tripExpenseSlice,
  expenseSettlement: expenseSettlementSlice,
  adminDashboard: adminDashboardSlice,
  adminAnalytics: analyticsSlice,
});
