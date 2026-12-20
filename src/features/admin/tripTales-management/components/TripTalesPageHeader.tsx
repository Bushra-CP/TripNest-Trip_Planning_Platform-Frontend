import { FileSpreadsheet, FileText } from "lucide-react";

interface Props {
  onExport: (format: "csv" | "pdf") => void;
  exportLoading: "csv" | "pdf" | null;
}

export default function TripTalesPageHeader({
  onExport,
  exportLoading,
}: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            TripTales Management
          </h1>

          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200">
            MODERATION ENGINE
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
          Review and manage travel stories shared by the community.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Export CSV */}
        <button
          type="button"
          onClick={() => onExport("csv")}
          disabled={exportLoading !== null}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />

          <span>{exportLoading === "csv" ? "Exporting..." : "Export CSV"}</span>
        </button>

        {/* Export PDF */}
        <button
          type="button"
          onClick={() => onExport("pdf")}
          disabled={exportLoading !== null}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <FileText className="w-4 h-4 text-red-500" />

          <span>{exportLoading === "pdf" ? "Exporting..." : "Export PDF"}</span>
        </button>
      </div>
    </div>
  );
}
