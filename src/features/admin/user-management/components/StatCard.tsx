import { UserCheck, Users, UserX } from "lucide-react";
import { type ReactNode } from "react";
import { useSelector } from "react-redux";
import { selectUsers } from "../redux/users.selectors";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  color: string;
}

export default function StatCard() {
  const users = useSelector(selectUsers);
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const blockedUsers = users.filter((user) => user.status !== "Active").length;

  return (
    <>
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-10">
        <StatCards
          label="Total Users"
          value={totalUsers}
          icon={<Users size={20} />}
          color="#2e7d32"
        />

        <StatCards
          label="Active Users"
          value={activeUsers}
          icon={<UserCheck size={20} />}
          color="#2e7d32"
        />

        <StatCards
          label="Blocked Users"
          value={blockedUsers}
          icon={<UserX size={20} />}
          color="#ef4444"
        />
      </section>
    </>
  );
}

// Reusable Stat Card Component
const StatCards = ({ label, value, icon, color }: StatCardProps) => (
  <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300">
    <div className="flex items-center justify-between">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center"
        style={{ color, backgroundColor: `${color}15` }}
      >
        {icon}
      </div>

      <div
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>

    <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
      {value.toLocaleString()}
    </h3>

    <p className="mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider">
      {label}
    </p>
  </div>
);
