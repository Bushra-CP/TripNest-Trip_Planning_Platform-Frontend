import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "@/app/store";
import { getAdminDashboardThunk } from "../redux/admin-dashboard.thunk";

export const useAdminDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { data, isLoading, error } = useSelector(
    (state: RootState) => state.adminDashboard,
  );

  useEffect(() => {
    dispatch(getAdminDashboardThunk());
  }, [dispatch]);

  return {
    data,
    isLoading,
    error,
  };
};
