import { FileSpreadsheet, FileText, Flag } from "lucide-react";

interface AdminPostReportsPageHeaderProps {
  onExport: (format: "csv" | "pdf") => void;
  exportLoading: "csv" | "pdf" | null;
}

const AdminPostReportsPageHeader = ({
  onExport,
  exportLoading,
}: AdminPostReportsPageHeaderProps) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Page title and description */}
      <div>
        <div className="mb-2 flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Post Report Management
          </h1>

          <span className="flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
            <Flag size={12} />
            MODERATION ENGINE
          </span>
        </div>

        <p className="text-sm text-gray-500">
          Review reported posts, investigate violations, and manage report
          resolutions.
        </p>
      </div>

      {/* Export buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onExport("csv")}
          disabled={exportLoading !== null}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileSpreadsheet size={16} />

          {exportLoading === "csv" ? "Exporting..." : "Export CSV"}
        </button>

        <button
          type="button"
          onClick={() => onExport("pdf")}
          disabled={exportLoading !== null}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileText size={16} />

          {exportLoading === "pdf" ? "Exporting..." : "Export PDF"}
        </button>
      </div>
    </div>
  );
};

export default AdminPostReportsPageHeader;
