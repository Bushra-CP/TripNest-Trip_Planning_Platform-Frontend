import { useRef, useState } from "react";

import AnalyticsHeader from "../components/AnalyticsHeader";
import AnalyticsOverview from "../components/AnalyticsOverview";
import UserAnalytics from "../components/UserAnalytics";
import TripAnalytics from "../components/TripAnalytics";
import TripTalesAnalytics from "../components/TripTalesAnalytics";
import ModerationAnalytics from "../components/ModerationAnalytics";

import { useAdminAnalytics } from "../hooks/useAdminAnalytics";
import { useAnalyticsExport } from "../hooks/useAnalyticsExport";

import type { ApiDateRange } from "../types/analytics.types";

const AdminAnalyticsPage = () => {
  const [dateRange, setDateRange] = useState<ApiDateRange>("30d");

  const reportRef = useRef<HTMLDivElement>(null);

  const { data, isLoading, error } = useAdminAnalytics(dateRange);

  const { exportCSV, exportPDF } = useAnalyticsExport();

  const handleExportCSV = () => {
    if (!data) return;
    exportCSV(data, dateRange);
  };

  const handleExportPDF = async () => {
    if (!reportRef.current || !data) return;

    try {
      await exportPDF(reportRef.current, dateRange);
    } catch (error) {
      console.error("PDF export failed:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-['Plus_Jakarta_Sans',sans-serif]">
      <main className="p-4 sm:p-8 w-full mx-auto space-y-8">
        <AnalyticsHeader
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          onExportCSV={handleExportCSV}
          onExportPDF={handleExportPDF}
          isExportDisabled={!data || isLoading}
        />

        {isLoading && (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 flex flex-col items-center justify-center">
            <div className="w-8 h-8 border-4 border-emerald-100 border-t-[#15803D] rounded-full animate-spin" />

            <p className="text-sm font-semibold text-slate-600 mt-4">
              Loading analytics data...
            </p>
          </div>
        )}

        {!isLoading && error && (
          <div className="bg-white rounded-2xl border border-red-200 p-6 text-center">
            <p className="text-sm font-bold text-red-600">
              Failed to load analytics
            </p>

            <p className="text-xs text-slate-500 mt-2">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 rounded-lg bg-[#15803D] text-white text-xs font-bold hover:bg-[#166534]"
            >
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !error && data && (
          <div ref={reportRef} className="space-y-8">
            {/* PDF Report Heading */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h1 className="text-2xl font-bold text-slate-900">
                TripNest Analytics Report
              </h1>

              <p className="text-sm text-slate-500 mt-2">
                Reporting Period: {dateRange}
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Generated on: {new Date().toLocaleString("en-IN")}
              </p>
            </div>

            <AnalyticsOverview data={data.overview} />

            <UserAnalytics data={data} />

            <TripAnalytics data={data} />

            <TripTalesAnalytics data={data} />

            <ModerationAnalytics data={data} />
          </div>
        )}

        {!isLoading && !error && !data && (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-sm font-semibold text-slate-500">
              No analytics data available.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminAnalyticsPage;
