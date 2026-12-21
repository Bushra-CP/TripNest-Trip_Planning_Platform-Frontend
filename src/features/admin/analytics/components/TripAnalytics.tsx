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

interface TripAnalyticsProps {
  data: AnalyticsDashboardData;
}

const CHART_COLORS = [
  "#15803D",
  "#1D4ED8",
  "#22C55E",
  "#64748B",
  "#7C3AED",
  "#D97706",
];

const TripAnalytics = ({ data }: TripAnalyticsProps) => {
  const { overview, itineraryAnalytics, tripTrends } = data;

  const { popularDestinations, travelModes, tripTypes } = itineraryAnalytics;

  const maxDestinationCount = Math.max(
    ...popularDestinations.map((item) => item.count),
    0,
  );

  const totalTravelModeCount = travelModes.reduce(
    (total, item) => total + item.count,
    0,
  );

  const topTripType = [...tripTypes].sort((a, b) => b.count - a.count)[0];

  const travelModeChartData = travelModes.map((mode, index) => ({
    ...mode,
    color: CHART_COLORS[index % CHART_COLORS.length],
  }));

  return (
    <section className="space-y-4">
      <h2 className="text-base font-extrabold text-slate-900">
        Trip &amp; Itinerary Analytics
      </h2>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard title="Total Trips Created" value={overview.totalTrips} />

        <SummaryCard
          title="AI-Generated Itineraries"
          value={overview.totalItineraries}
          valueClass="text-blue-600"
        />

        <SummaryCard
          title="Popular Trip Type"
          value={topTripType?.name ?? "N/A"}
          valueClass="text-[#15803D]"
        />

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
          <p className="text-[11px] font-semibold text-slate-500 mb-2">
            Popular Trip Types
          </p>

          {tripTypes.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
              {tripTypes.map((type, index) => (
                <span
                  key={type.name}
                  className={`px-2 py-0.5 rounded-md ${
                    index === 0
                      ? "bg-emerald-50 text-[#15803D]"
                      : index === 1
                        ? "bg-blue-50 text-blue-700"
                        : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {type.name} ({type.count})
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              No trip type data available
            </p>
          )}
        </div>
      </div>

      {/* CHARTS */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* POPULAR DESTINATIONS */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900">
            Most Popular Travel Destinations
          </h3>

          <p className="text-[11px] text-slate-500 mb-4">
            Top destinations by trip count
          </p>

          <div className="space-y-3">
            {popularDestinations.length > 0 ? (
              popularDestinations.map((dest, index) => (
                <div key={dest.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">{dest.name}</span>

                    <span className="text-slate-600">
                      {dest.count.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${
                          maxDestinationCount > 0
                            ? (dest.count / maxDestinationCount) * 100
                            : 0
                        }%`,
                        backgroundColor:
                          CHART_COLORS[index % CHART_COLORS.length],
                      }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-8 text-center">
                No destination data available
              </p>
            )}
          </div>
        </div>

        {/* TRAVEL MODE DISTRIBUTION */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Travel Mode Distribution
            </h3>

            <p className="text-[11px] text-slate-500">
              Transport modes selected in itineraries
            </p>
          </div>

          <div className="h-44 relative my-2">
            {travelModes.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={travelModeChartData}
                      dataKey="count"
                      nameKey="name"
                      innerRadius={48}
                      outerRadius={68}
                      paddingAngle={2}
                    >
                      {travelModeChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-sm font-black text-slate-900">
                    {totalTravelModeCount.toLocaleString("en-IN")}
                  </span>

                  <span className="text-[10px] font-semibold text-slate-400">
                    Records
                  </span>
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No travel mode data available
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold">
            {travelModeChartData.map((mode) => (
              <div key={mode.name} className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: mode.color }}
                />

                <span className="text-slate-600 truncate">
                  {mode.name}{" "}
                  <strong className="text-slate-900">
                    {mode.count.toLocaleString("en-IN")}
                  </strong>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* TRIPS OVER TIME */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold text-slate-900">
              Trips Created Over Time
            </h3>
          </div>

          <p className="text-[11px] text-slate-500 mb-4">
            Trip creation trends for the selected period
          </p>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={tripTrends}>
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
                  dataKey="trips"
                  name="Trips"
                  stroke="#1D4ED8"
                  strokeWidth={2.5}
                  dot={{
                    r: 3.5,
                    fill: "#ffffff",
                    stroke: "#1D4ED8",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

interface SummaryCardProps {
  title: string;
  value: string | number;
  valueClass?: string;
}

const SummaryCard = ({
  title,
  value,
  valueClass = "text-slate-900",
}: SummaryCardProps) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
    <p className="text-[11px] font-semibold text-slate-500">{title}</p>

    <p className={`text-2xl font-black mt-1 ${valueClass}`}>
      {typeof value === "number" ? value.toLocaleString("en-IN") : value}
    </p>
  </div>
);

export default TripAnalytics;
