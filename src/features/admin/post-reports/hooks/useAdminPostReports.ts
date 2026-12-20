import { useCallback, useState } from "react";
import {
  fetchAdminPostReports,
  fetchAdminPostReportsStats,
  fetchAdminPostReportById,
  updateAdminPostReportStatus,
} from "../redux/admin-post-reports.thunk";

import {
  clearSelectedReport,
  clearAdminPostReportsError,
} from "../redux/admin-post-reports.slice";

import type {
  AdminPostReportReason,
  AdminPostReportSortOrder,
  AdminPostReportsQuery,
  AdminPostReportStatus,
} from "../types/admin-post-reports.types";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/app/store";
import { adminPostReportsApi } from "../api/admin-post-reports.api";
import { downloadFile } from "@/shared/utils/download-file";
import { toast } from "sonner";

export const useAdminPostReports = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Get the post reports state from Redux.
  const {
    reports,
    selectedReport,
    stats,
    pagination,
    isLoading,
    isStatsLoading,
    isDetailLoading,
    isUpdatingStatus,
    error,
  } = useSelector((state: RootState) => state.adminPostReports);

  // Fetch reports with filters and pagination.
  const fetchReports = useCallback(
    async (query: AdminPostReportsQuery) => {
      return dispatch(fetchAdminPostReports(query)).unwrap();
    },
    [dispatch],
  );

  // Fetch report statistics.
  const fetchStats = useCallback(async () => {
    return dispatch(fetchAdminPostReportsStats()).unwrap();
  }, [dispatch]);

  // Fetch a single report.
  const fetchReportById = useCallback(
    async (reportId: string) => {
      return dispatch(fetchAdminPostReportById(reportId)).unwrap();
    },
    [dispatch],
  );

  // Update report status.
  const updateReportStatus = useCallback(
    async (reportId: string, status: AdminPostReportStatus) => {
      const updatedReport = await dispatch(
        updateAdminPostReportStatus({ reportId, status }),
      ).unwrap();

      // Refresh statistics after a successful status update.
      await dispatch(fetchAdminPostReportsStats());

      return updatedReport;
    },
    [dispatch],
  );

  // Clear selected report.
  const clearReport = useCallback(() => {
    dispatch(clearSelectedReport());
  }, [dispatch]);

  // Clear errors.
  const clearError = useCallback(() => {
    dispatch(clearAdminPostReportsError());
  }, [dispatch]);

  const [exportLoading, setExportLoading] = useState<"csv" | "pdf" | null>(
    null,
  );

  const handleExport = useCallback(
    async (
      format: "csv" | "pdf",
      params: {
        search: string;
        status?: AdminPostReportStatus;
        reason?: AdminPostReportReason;
        sort: AdminPostReportSortOrder;
      },
    ) => {
      if (exportLoading !== null) return;

      try {
        setExportLoading(format);

        const blob =
          format === "csv"
            ? await adminPostReportsApi.exportReportsCSV(params)
            : await adminPostReportsApi.exportReportsPDF(params);

        downloadFile(blob, `admin-post-reports.${format}`);

        toast.success(
          `Post reports exported successfully as ${format.toUpperCase()}.`,
        );
      } catch {
        toast.error(
          `Failed to export post reports as ${format.toUpperCase()}.`,
        );
      } finally {
        setExportLoading(null);
      }
    },
    [exportLoading],
  );

  return {
    reports,
    selectedReport,
    stats,
    pagination,

    isLoading,
    isStatsLoading,
    isDetailLoading,
    isUpdatingStatus,

    error,

    fetchReports,
    fetchStats,
    fetchReportById,
    updateReportStatus,

    clearReport,
    clearError,

    exportLoading,
    handleExport,
  };
};
