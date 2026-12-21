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

interface UserAnalyticsProps {
  data: AnalyticsDashboardData;
}

const USER_COLORS = {
  active: "#15803D",
  blocked: "#DC2626",
};

const UserAnalytics = ({ data }: UserAnalyticsProps) => {
  const { overview, userRegistrationTrends } = data;

  const totalAccounts = overview.activeUsers + overview.blockedUsers;

  const activePercentage =
    totalAccounts > 0
      ? ((overview.activeUsers / totalAccounts) * 100).toFixed(1)
      : "0.0";

  const totalRegistrations = userRegistrationTrends.reduce(
    (total, item) => total + item.signups,
    0,
  );

  const userStatusData = [
    {
      name: "Active Users",
      value: overview.activeUsers,
      color: USER_COLORS.active,
    },
    {
      name: "Blocked Users",
      value: overview.blockedUsers,
      color: USER_COLORS.blocked,
    },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-extrabold text-slate-900">
          User Analytics
        </h2>

        <span className="text-[11px] font-medium text-slate-400">
          Selected period
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* REGISTRATION TRENDS */}

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                User Registration Trends
              </h3>

              <p className="text-[11px] text-slate-500">
                New registrations over the selected period
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-[#15803D]" />
              <span>New Registrations</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userRegistrationTrends}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E2E8F0"
                  vertical={false}
                />

                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: "#64748B" }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "#64748B" }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="signups"
                  name="Registrations"
                  stroke="#15803D"
                  strokeWidth={2.5}
                  dot={{
                    r: 4,
                    fill: "#ffffff",
                    stroke: "#15803D",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ACTIVE VS BLOCKED USERS */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Active vs. Blocked Users
            </h3>

            <p className="text-[11px] text-slate-500">Current account status</p>
          </div>

          <div className="flex items-center gap-4 my-4">
            <div className="w-36 h-36 relative shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userStatusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={44}
                    outerRadius={62}
                    paddingAngle={2}
                  >
                    {userStatusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-base font-black text-slate-900">
                  {activePercentage}%
                </span>

                <span className="text-[10px] font-semibold text-slate-400">
                  Active
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#15803D] mt-1 shrink-0" />

                <div>
                  <p className="text-slate-500 font-medium">Active Users</p>

                  <p className="font-black text-slate-900">
                    {overview.activeUsers.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 mt-1 shrink-0" />

                <div>
                  <p className="text-slate-500 font-medium">Blocked Users</p>

                  <p className="font-black text-slate-900">
                    {overview.blockedUsers.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <div>
              <p className="text-[10px] text-slate-500 font-semibold">
                New Registrations
              </p>

              <p className="text-sm font-black text-[#15803D]">
                {totalRegistrations.toLocaleString("en-IN")}
              </p>

              <p className="text-[10px] text-slate-400">selected period</p>
            </div>

            <div>
              <p className="text-[10px] text-slate-500 font-semibold">
                Total Users
              </p>

              <p className="text-sm font-black text-slate-900">
                {overview.totalUsers.toLocaleString("en-IN")}
              </p>

              <p className="text-[10px] text-slate-400">registered accounts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserAnalytics;
