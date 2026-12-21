import { Heart, MessageSquare } from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import type { AnalyticsDashboardData } from "../types/analytics.types";

interface TripTalesAnalyticsProps {
  data: AnalyticsDashboardData;
}

const TripTalesAnalytics = ({ data }: TripTalesAnalyticsProps) => {
  const { tripTalesAnalytics } = data;

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h2 className="text-base font-extrabold text-slate-900">
          TripTales &amp; Community Analytics
        </h2>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
            Published TripTales:{" "}
            <strong className="text-slate-900">
              {tripTalesAnalytics.publishedPosts.toLocaleString("en-IN")}
            </strong>
          </span>

          <span className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
            Total Likes:{" "}
            <strong className="text-[#15803D]">
              {tripTalesAnalytics.totalLikes.toLocaleString("en-IN")}
            </strong>
          </span>

          <span className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
            Total Comments:{" "}
            <strong className="text-blue-600">
              {tripTalesAnalytics.totalComments.toLocaleString("en-IN")}
            </strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* PUBLICATION TRENDS */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900">
            TripTales Publication Trends
          </h3>

          <p className="text-[11px] text-slate-500 mb-4">
            Stories published over the selected period
          </p>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={tripTalesAnalytics.publicationTrends}>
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
                  dataKey="stories"
                  name="Published Stories"
                  stroke="#15803D"
                  strokeWidth={2.5}
                  dot={{
                    r: 3.5,
                    fill: "#ffffff",
                    stroke: "#15803D",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* TRIPTALES OVERVIEW */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900">
            TripTales Overview
          </h3>

          <p className="text-[11px] text-slate-500 mb-5">
            Current publication status
          </p>

          <div className="space-y-4">
            <StatRow
              label="Total TripTales"
              value={tripTalesAnalytics.totalPosts}
              color="bg-blue-600"
            />

            <StatRow
              label="Published"
              value={tripTalesAnalytics.publishedPosts}
              color="bg-[#15803D]"
            />

            <StatRow
              label="Blocked"
              value={tripTalesAnalytics.blockedPosts}
              color="bg-rose-600"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-emerald-50">
              <div className="flex items-center gap-1.5 text-[#15803D]">
                <Heart className="w-3.5 h-3.5" />
                <p className="text-[10px] font-bold">Total Likes</p>
              </div>

              <p className="text-lg font-black text-slate-900 mt-1">
                {tripTalesAnalytics.totalLikes.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-blue-50">
              <div className="flex items-center gap-1.5 text-blue-600">
                <MessageSquare className="w-3.5 h-3.5" />
                <p className="text-[10px] font-bold">Total Comments</p>
              </div>

              <p className="text-lg font-black text-slate-900 mt-1">
                {tripTalesAnalytics.totalComments.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

        {/* BLOCKED POSTS */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900">
              Blocked TripTales
            </h3>

            <span className="text-[11px] font-bold text-rose-600">
              Moderation
            </span>
          </div>

          <div className="flex flex-col items-center justify-center h-44 text-center">
            <p className="text-4xl font-black text-rose-600">
              {tripTalesAnalytics.blockedPosts.toLocaleString("en-IN")}
            </p>

            <p className="text-xs font-semibold text-slate-600 mt-2">
              Blocked TripTales
            </p>

            <p className="text-[11px] text-slate-400 mt-1">
              Blocked post count for the selected period
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

interface StatRowProps {
  label: string;
  value: number;
  color: string;
}

const StatRow = ({ label, value, color }: StatRowProps) => (
  <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-2">
      <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
      <span className="text-xs font-semibold text-slate-600">{label}</span>
    </div>

    <span className="text-sm font-black text-slate-900">
      {value.toLocaleString("en-IN")}
    </span>
  </div>
);

export default TripTalesAnalytics;
