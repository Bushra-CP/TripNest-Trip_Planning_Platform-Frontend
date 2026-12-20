import {
  Users,
  Plane,
  BookOpen,
  Heart,
  MessageCircle,
  MapPin,
  CalendarDays,
  FileText,
  Activity,
} from "lucide-react";

import { useAdminDashboard } from "../hooks/useAdminDashboard";
import UserRow from "../components/UserRow";

const AdminDashboardPage = () => {
  const { data, isLoading, error } = useAdminDashboard();

  if (isLoading && !data) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-green-100 border-t-green-700 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="bg-red-50 border border-red-100 text-red-600 p-6 rounded-2xl">
        {error}
      </div>
    );
  }

  if (!data) return null;

  const tripStatuses = [
    {
      label: "Planning",
      value: data.trips.planningTrips,
      color: "#3b82f6",
    },
    {
      label: "Ready",
      value: data.trips.readyTrips,
      color: "#10b981",
    },
    {
      label: "Completed",
      value: data.trips.completedTrips,
      color: "#8b5cf6",
    },
    {
      label: "Cancelled",
      value: data.trips.cancelledTrips,
      color: "#f87171",
    },
  ];

  const totalTripsByStatus = tripStatuses.reduce(
    (total, status) => total + status.value,
    0,
  );

  let currentPercentage = 0;

  const tripChartGradient =
    totalTripsByStatus > 0
      ? `conic-gradient(${tripStatuses
          .map((status) => {
            const percentage = (status.value / totalTripsByStatus) * 100;

            const start = currentPercentage;
            currentPercentage += percentage;

            return `${status.color} ${start}% ${currentPercentage}%`;
          })
          .join(", ")})`
      : "#e2e8f0";

  return (
    <div className="max-w-[1500px] mx-auto space-y-8 pb-10">
      {/* HEADER */}

      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-700 mb-2">
            TRIPNEST ADMINISTRATION
          </p>

          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Welcome back, Admin
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Monitor your platform, manage users and explore community activity.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
          <CalendarDays size={17} className="text-emerald-600" />
          <span>
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
      </section>

      {/* SECONDARY STATISTICS */}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600">
              <Activity size={19} />
            </div>
            <div>
              <p className="text-xs text-emerald-700 font-medium">
                Active Users
              </p>
              <h3 className="text-xl font-bold text-slate-900">
                {data.users.activeUsers}
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600">
              <Plane size={19} />
            </div>
            <div>
              <p className="text-xs text-blue-700 font-medium">
                Planning Trips
              </p>
              <h3 className="text-xl font-bold text-slate-900">
                {data.trips.planningTrips}
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-violet-50/70 border border-violet-100 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-violet-600">
              <FileText size={19} />
            </div>
            <div>
              <p className="text-xs text-violet-700 font-medium">
                Published Posts
              </p>
              <h3 className="text-xl font-bold text-slate-900">
                {data.tripTales.publishedPosts}
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-rose-50/70 border border-rose-100 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-rose-600">
              <Heart size={19} />
            </div>
            <div>
              <p className="text-xs text-rose-700 font-medium">Blocked Posts</p>
              <h3 className="text-xl font-bold text-slate-900">
                {data.tripTales.blockedPosts}
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* RECENT REGISTRATIONS */}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Recent Registrations
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Latest users who joined TripNest
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Users size={19} />
            </div>
          </div>

          {data.recentRegistrations.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              No recent registrations found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">
                      USER
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500">
                      JOINED
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500">
                      STATUS
                    </th>
                    <th />
                  </tr>
                </thead>

                <tbody>
                  {data.recentRegistrations.map((user) => (
                    <UserRow
                      key={user.id}
                      name={user.fullName}
                      email={user.email}
                      date={new Date(user.createdAt).toLocaleDateString(
                        "en-IN",
                      )}
                      status={user.isActive ? "Active" : "Blocked"}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* TRIPTALES OVERVIEW */}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                TripTales Overview
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Community publishing activity
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600">
              <BookOpen size={19} />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-4">
            <div className="relative w-40 h-40 shrink-0">
              <div
                className="w-full h-full rounded-full"
                style={{
                  background:
                    data.tripTales.totalPosts > 0
                      ? `conic-gradient(#10b981 0% ${
                          (data.tripTales.publishedPosts /
                            data.tripTales.totalPosts) *
                          100
                        }%, #f87171 ${
                          (data.tripTales.publishedPosts /
                            data.tripTales.totalPosts) *
                          100
                        }% 100%)`
                      : "#e2e8f0",
                }}
              />

              <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">
                  {data.tripTales.totalPosts}
                </span>
                <span className="text-xs text-slate-400 mt-1">Total Posts</span>
              </div>
            </div>

            <div className="space-y-5 w-full sm:w-auto">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-sm text-slate-500">Published</span>
                </div>
                <div className="flex items-baseline gap-2 mt-1 ml-5">
                  <span className="text-2xl font-bold text-slate-900">
                    {data.tripTales.publishedPosts}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="text-sm text-slate-500">Blocked</span>
                </div>
                <div className="flex items-baseline gap-2 mt-1 ml-5">
                  <span className="text-2xl font-bold text-slate-900">
                    {data.tripTales.blockedPosts}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Activity size={16} className="text-emerald-600" />
              Community activity
            </div>

            <span className="text-sm font-semibold text-emerald-700">
              {data.tripTales.totalPosts} total posts
            </span>
          </div>
        </div>
      </section>

      {/* RECENT TRIPTALES + TRIP STATUS OVERVIEW */}

      <section className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* RECENT TRIPTALES ACTIVITY */}

        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Recent TripTales Activity
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Latest stories shared by the community
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500">
              <Heart size={19} />
            </div>
          </div>

          {data.recentTripTales.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              No TripTales activity found.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.recentTripTales.slice(0, 5).map((post) => (
                <div
                  key={post.id}
                  className="flex items-center gap-3 px-5 py-4 hover:bg-slate-50/70 transition-colors"
                >
                  {post.profileImageUrl ? (
                    <img
                      src={post.profileImageUrl}
                      alt={post.author}
                      className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold shrink-0">
                      {post.author?.charAt(0)?.toUpperCase() ?? "U"}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 truncate">
                        {post.title}
                      </h3>

                      <span
                        className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                          post.status === "PUBLISHED"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {post.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mt-1">
                      By{" "}
                      <span className="font-semibold text-slate-700">
                        {post.author}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {post.destination}
                    </span>

                    <span className="flex items-center gap-1">
                      <CalendarDays size={12} />
                      {new Date(post.createdAt).toLocaleDateString("en-IN")}
                    </span>

                    <span className="flex items-center gap-1">
                      <Heart size={12} />
                      {post.likesCount}
                    </span>

                    <span className="flex items-center gap-1">
                      <MessageCircle size={12} />
                      {post.commentsCount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* TRIP STATUS OVERVIEW */}

        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Trip Status Overview
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Current status of all trips
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Plane size={19} />
            </div>
          </div>

          {/* TRIP DOUGHNUT CHART */}

          <div className="flex items-center justify-center py-4">
            <div className="relative w-40 h-40 shrink-0">
              <div
                className="w-full h-full rounded-full"
                style={{ background: tripChartGradient }}
              />

              <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">
                  {data.trips.totalTrips}
                </span>
                <span className="text-xs text-slate-400 mt-1">Total Trips</span>
              </div>
            </div>
          </div>

          {/* TRIP STATUS DETAILS */}

          <div className="grid grid-cols-2 gap-x-4 gap-y-5 mt-5">
            {tripStatuses.map((status) => (
              <div key={status.label} className="flex items-start gap-2">
                <span
                  className="w-3 h-3 rounded-full mt-1 shrink-0"
                  style={{ backgroundColor: status.color }}
                />

                <div>
                  <p className="text-xs text-slate-500">{status.label}</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">
                    {status.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-sm text-slate-500">Total trips</span>
            <span className="text-sm font-semibold text-blue-600">
              {data.trips.totalTrips}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;
