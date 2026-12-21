import { Users, TrendingUp, Map, Sparkles, BookOpen, Ban } from "lucide-react";

import type { AnalyticsOverview as AnalyticsOverviewData } from "../types/analytics.types";

interface AnalyticsOverviewProps {
  data: AnalyticsOverviewData;
}

const AnalyticsOverview = ({ data }: AnalyticsOverviewProps) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <KpiCard
        title="Total Registered Users"
        value={data.totalUsers}
        icon={<Users className="w-4 h-4 text-[#15803D]" />}
        iconBg="bg-emerald-50"
      />

      <KpiCard
        title="Active Users"
        value={data.activeUsers}
        icon={<TrendingUp className="w-4 h-4 text-[#15803D]" />}
        iconBg="bg-emerald-50"
      />

      <KpiCard
        title="Blocked Users"
        value={data.blockedUsers}
        icon={<Ban className="w-4 h-4 text-red-600" />}
        iconBg="bg-red-50"
      />

      <KpiCard
        title="Total Trips Created"
        value={data.totalTrips}
        icon={<Map className="w-4 h-4 text-blue-600" />}
        iconBg="bg-blue-50"
      />

      <KpiCard
        title="AI Itineraries Generated"
        value={data.totalItineraries}
        icon={<Sparkles className="w-4 h-4 text-blue-600" />}
        iconBg="bg-blue-50"
      />

      <KpiCard
        title="Total TripTales"
        value={data.totalTripTales}
        icon={<BookOpen className="w-4 h-4 text-emerald-700" />}
        iconBg="bg-emerald-50"
      />
    </section>
  );
};

interface KpiCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  iconBg: string;
}

const KpiCard = ({ title, value, icon, iconBg }: KpiCardProps) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between">
    <div className="flex items-start justify-between gap-2">
      <span className="text-[11px] font-semibold text-slate-500 leading-tight">
        {title}
      </span>

      <div
        className={`w-7 h-7 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}
      >
        {icon}
      </div>
    </div>

    <div className="mt-3 space-y-1.5">
      <p className="text-xl font-black text-slate-900 tracking-tight">
        {value.toLocaleString("en-IN")}
      </p>
    </div>
  </div>
);

export default AnalyticsOverview;
