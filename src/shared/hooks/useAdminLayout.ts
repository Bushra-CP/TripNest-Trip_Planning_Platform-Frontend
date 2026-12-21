import type { AppDispatch } from "@/app/store";
import { clearAuth } from "@/features/traveler(user)/auth/redux/authSlice";
import { logoutThunk } from "@/features/traveler(user)/auth/redux/authThunk";
import { clearAIPlanning } from "@/features/traveler(user)/trip-planning/redux/ai-planning/ai-planning.slice";
import { clearChat } from "@/features/traveler(user)/trip-planning/redux/chat/chat.slice";
import { clearTripExpenses } from "@/features/traveler(user)/trip-planning/redux/trip-expense/trip-expense.slice";
import { clearTripPlanning } from "@/features/traveler(user)/trip-planning/redux/trip-planning/trip-planning.slice";
import { clearTripVehicles } from "@/features/traveler(user)/trip-planning/redux/trip-vehicle/trip-vehicle.slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export const useAdminLayout = () => {
  const [search, setSearch] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const notificationCount = 2;

  const admin = {
    name: "Admin User",
    email: "admin@tripnest.com",
    avatar: "https://i.pravatar.cc/150?u=admin",
  };

  const handleLogout = () => {
    console.log("Logout");

    dispatch(clearAIPlanning());

    dispatch(clearTripPlanning());

    dispatch(clearChat());

    dispatch(clearTripVehicles());

    dispatch(clearTripExpenses());

    dispatch(logoutThunk());

    dispatch(clearAuth());

    navigate("/");
  };

  return {
    search,
    setSearch,
    notificationCount,
    admin,
    handleLogout,
  };
};
