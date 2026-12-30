import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import type { AnalyticsDataset } from "../types/analyticsss.types";

interface RevenueAnalyticsProps {
  data: AnalyticsDataset;
}

const RevenueAnalytics = ({ data }: RevenueAnalyticsProps) => {
  return (
    <section className="space-y-4">
      <h2 className="text-base font-extrabold text-slate-900">
        Revenue Analytics
      </h2>

      {/* REVENUE SUMMARY */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
          <p className="text-[11px] font-semibold text-slate-500">
            Total Revenue
          </p>

          <p className="text-2xl font-black text-slate-900 mt-1">
            {data.overview.totalRevenue}
          </p>

          <p className="text-[11px] font-bold text-[#15803D] mt-1">
            {data.overview.totalRevenueDelta}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
          <p className="text-[11px] font-semibold text-slate-500">
            Successful Payments
          </p>

          <p className="text-2xl font-black text-[#15803D] mt-1">
            4,120{" "}
            <span className="text-sm font-semibold text-slate-400">
              / 96.4%
            </span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
          <p className="text-[11px] font-semibold text-slate-500">
            Failed Payments
          </p>

          <p className="text-2xl font-black text-rose-600 mt-1">
            112{" "}
            <span className="text-sm font-semibold text-slate-400">/ 2.6%</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
          <p className="text-[11px] font-semibold text-slate-500">
            Refunds Processed
          </p>

          <p className="text-2xl font-black text-slate-900 mt-1">
            42{" "}
            <span className="text-sm font-semibold text-slate-400">
              / ₹1,18,500
            </span>
          </p>
        </div>
      </div>

      {/* REVENUE TRENDS */}

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Monthly Revenue Trends (INR)
            </h3>

            <p className="text-[11px] text-slate-500">
              Current period vs. previous period comparison (in Lakhs)
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-bold">
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-[#15803D]" />
              Current Period
            </span>

            <span className="flex items-center gap-1.5 text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              Previous Period
            </span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.revenueTrends}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E2E8F0"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tickFormatter={(val) => `₹${val}L`}
                tick={{ fontSize: 11, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                formatter={(value) => [`₹${Number(value ?? 0)}L`, "Revenue"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              />

              <Line
                type="monotone"
                dataKey="previous"
                stroke="#CBD5E1"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="current"
                stroke="#15803D"
                strokeWidth={2.5}
                dot={{
                  r: 4,
                  fill: "#ffffff",
                  stroke: "#15803D",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default RevenueAnalytics;
