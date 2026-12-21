import { useState } from "react";
import {
  Download,
  ChevronDown,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
} from "lucide-react";

import type { ApiDateRange } from "../types/analytics.types";

interface AnalyticsHeaderProps {
  dateRange: ApiDateRange;
  onDateRangeChange: (range: ApiDateRange) => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
  isExportDisabled: boolean;
}

const AnalyticsHeader = ({
  dateRange,
  onDateRangeChange,
  onExportCSV,
  onExportPDF,
  isExportDisabled,
}: AnalyticsHeaderProps) => {
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  const handleCSVExport = () => {
    setExportMenuOpen(false);
    onExportCSV();

    setExportFeedback("CSV report downloaded successfully.");

    setTimeout(() => setExportFeedback(null), 3500);
  };

  const handlePDFExport = () => {
    setExportMenuOpen(false);
    onExportPDF();
  };

  const dateRanges: { key: ApiDateRange; label: string }[] = [
    { key: "today", label: "Today" },
    { key: "7d", label: "Last 7 Days" },
    { key: "30d", label: "Last 30 Days" },
    { key: "6m", label: "Last 6 Months" },
    { key: "1y", label: "This Year" },
  ];

  return (
    <>
      {exportFeedback && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{exportFeedback}</span>
        </div>
      )}

      <section className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Analytics
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            Insights into TripNest users, trips, itineraries, community
            engagement, and moderation.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3">
          <div className="inline-flex flex-wrap items-center bg-white border border-slate-200 rounded-xl p-1 shadow-2xs gap-1">
            {dateRanges.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => onDateRangeChange(item.key)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                  dateRange === item.key
                    ? "bg-[#15803D] text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <button
              type="button"
              disabled={isExportDisabled}
              onClick={() => setExportMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Analytics</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {exportMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl border border-slate-200 shadow-lg py-1.5 z-30">
                <button
                  type="button"
                  onClick={handleCSVExport}
                  className="w-full px-3.5 py-2 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <FileSpreadsheet className="w-4 h-4 text-[#15803D]" />
                  <span>Export as CSV</span>
                </button>

                <button
                  type="button"
                  onClick={handlePDFExport}
                  className="w-full px-3.5 py-2 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-rose-600" />
                  <span>Export as PDF</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default AnalyticsHeader;
