import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "@/app/store";

import type {
  AdminPostSortOrder,
  AdminPostStatus,
} from "../types/admin-trip-tales.types";

import {
  blockAdminTripTalesPostThunk,
  fetchAdminTripTalesPostByIdThunk,
  fetchAdminTripTalesStatsThunk,
  fetchAdminTripTalesThunk,
  unblockAdminTripTalesPostThunk,
} from "../redux/admin-trip-tales.thunk";
import { useState } from "react";
import { adminTripTalesApi } from "../api/admin-trip-tales.api";
import { downloadFile } from "@/shared/utils/download-file";
import { toast } from "sonner";

export const useAdminTripTales = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    posts,
    selectedPost,
    stats,
    pagination,
    loading,
    statsLoading,
    detailLoading,
    moderationLoading,
    error,
  } = useSelector((state: RootState) => state.adminTripTales);

  const fetchPosts = (params: {
    page: number;
    limit: number;
    search: string;
    status?: AdminPostStatus;
    sort: AdminPostSortOrder;
  }) => dispatch(fetchAdminTripTalesThunk(params)).unwrap();

  const fetchStats = () => dispatch(fetchAdminTripTalesStatsThunk()).unwrap();

  const fetchPostById = (postId: string) =>
    dispatch(fetchAdminTripTalesPostByIdThunk(postId)).unwrap();

  const blockPost = (postId: string) =>
    dispatch(blockAdminTripTalesPostThunk(postId)).unwrap();

  const unblockPost = (postId: string) =>
    dispatch(unblockAdminTripTalesPostThunk(postId)).unwrap();

  const [exportLoading, setExportLoading] = useState<"csv" | "pdf" | null>(
    null,
  );

  const handleExport = async (
    format: "csv" | "pdf",
    params: {
      search: string;
      status?: AdminPostStatus;
      sort: AdminPostSortOrder;
    },
  ) => {
    if (exportLoading) return;

    try {
      setExportLoading(format);

      const blob =
        format === "csv"
          ? await adminTripTalesApi.exportPostsCSV(params)
          : await adminTripTalesApi.exportPostsPDF(params);

      downloadFile(blob, `triptales.${format}`);

      toast.success(
        `TripTales exported successfully as ${format.toUpperCase()}.`,
      );
    } catch {
      toast.error(`Failed to export TripTales as ${format.toUpperCase()}.`);
    } finally {
      setExportLoading(null);
    }
  };

  return {
    posts,
    selectedPost,
    stats,
    pagination,

    loading,
    statsLoading,
    detailLoading,
    moderationLoading,
    error,

    fetchPosts,
    fetchStats,
    fetchPostById,
    blockPost,
    unblockPost,

    exportLoading,
    handleExport,
  };
};
