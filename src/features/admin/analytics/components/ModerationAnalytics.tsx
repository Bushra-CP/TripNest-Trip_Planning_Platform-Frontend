import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import type { AnalyticsDashboardData } from "../types/analytics.types";

interface ModerationAnalyticsProps {
  data: AnalyticsDashboardData;
}

const REPORT_COLORS = {
  resolved: "#15803D",
  pending: "#DC2626",
  rejected: "#64748B",
};

const ModerationAnalytics = ({ data }: ModerationAnalyticsProps) => {
  const { moderationAnalytics } = data;

  const {
    totalReports,
    pendingReports,
    resolvedReports,
    rejectedReports,
    reportsByReason,
    reportsOverTime,
  } = moderationAnalytics;

  const reportStatusData = [
    {
      name: "Resolved",
      value: resolvedReports,
      color: REPORT_COLORS.resolved,
    },
    {
      name: "Pending",
      value: pendingReports,
      color: REPORT_COLORS.pending,
    },
    {
      name: "Rejected",
      value: rejectedReports,
      color: REPORT_COLORS.rejected,
    },
  ];

  const maxReasonCount = Math.max(
    ...reportsByReason.map((item) => item.count),
    0,
  );

  return (
    <section className="space-y-4">
      <h2 className="text-base font-extrabold text-slate-900">
        Reports &amp; Moderation Analytics
      </h2>

      {/* REPORT SUMMARY */}

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportCard title="Total Reports Received" value={totalReports} />

        <ReportCard
          title="Pending Reports"
          value={pendingReports}
          valueClass="text-rose-600"
        />

        <ReportCard
          title="Resolved Reports"
          value={resolvedReports}
          valueClass="text-[#15803D]"
        />

        <ReportCard
          title="Rejected Reports"
          value={rejectedReports}
          valueClass="text-slate-700"
        />
      </div>

      {/* MODERATION CHARTS */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* REPORT STATUS */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Reports by Status
            </h3>

            <p className="text-[11px] text-slate-500">Resolution breakdown</p>
          </div>

          <div className="h-44 relative my-2">
            {totalReports > 0 ? (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={reportStatusData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={45}
                      outerRadius={64}
                      paddingAngle={2}
                    >
                      {reportStatusData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-sm font-black text-slate-900">
                    {totalReports.toLocaleString("en-IN")}
                  </span>

                  <span className="text-[10px] font-semibold text-slate-400">
                    Total
                  </span>
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No report data available
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold">
            {reportStatusData.map((item) => (
              <span
                key={item.name}
                className="flex items-center gap-1.5 text-slate-600"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name} ({item.value.toLocaleString("en-IN")})
              </span>
            ))}
          </div>
        </div>

        {/* REPORT REASONS */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900">
            Most Common Report Reasons
          </h3>

          <p className="text-[11px] text-slate-500 mb-4">
            Categorized user reports
          </p>

          <div className="space-y-3">
            {reportsByReason.length > 0 ? (
              reportsByReason.map((item) => (
                <div key={item.reason} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">{item.reason}</span>

                    <span className="text-slate-600">
                      {item.count.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#15803D]"
                      style={{
                        width: `${
                          maxReasonCount > 0
                            ? (item.count / maxReasonCount) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-8 text-center">
                No report reasons available
              </p>
            )}
          </div>
        </div>

        {/* REPORTS OVER TIME */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold text-slate-900">
              Reports Received Over Time
            </h3>
          </div>

          <p className="text-[11px] text-slate-500 mb-4">
            Reports during the selected period
          </p>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reportsOverTime}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E2E8F0"
                  vertical={false}
                />

                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 10, fill: "#64748B" }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10, fill: "#64748B" }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="reports"
                  name="Reports"
                  stroke="#DC2626"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ReportCardProps {
  title: string;
  value: number;
  valueClass?: string;
}

const ReportCard = ({
  title,
  value,
  valueClass = "text-slate-900",
}: ReportCardProps) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
    <p className="text-[11px] font-semibold text-slate-500">{title}</p>

    <p className={`text-2xl font-black mt-1 ${valueClass}`}>
      {value.toLocaleString("en-IN")}
    </p>
  </div>
);

export default ModerationAnalytics;
