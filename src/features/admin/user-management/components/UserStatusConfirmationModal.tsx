import { AlertTriangle, ShieldBan, ShieldCheck, X } from "lucide-react";

import type { User } from "../types/user.types";

interface UserStatusConfirmationModalProps {
  user: User | null;
  action: "block" | "unblock" | null;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

const UserStatusConfirmationModal = ({
  user,
  action,
  onClose,
  onConfirm,
  loading = false,
}: UserStatusConfirmationModalProps) => {
  if (!user || !action) {
    return null;
  }

  const isBlocking = action === "block";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-800">
            {isBlocking ? "Block User" : "Unblock User"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                isBlocking ? "bg-red-50" : "bg-green-50"
              }`}
            >
              {isBlocking ? (
                <AlertTriangle size={21} className="text-red-500" />
              ) : (
                <ShieldCheck size={21} className="text-green-600" />
              )}
            </div>

            <div>
              <p className="text-sm font-medium text-slate-700">
                {isBlocking
                  ? "Are you sure you want to block this user?"
                  : "Are you sure you want to unblock this user?"}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                <span className="font-semibold text-slate-700">
                  {user.fullName}
                </span>

                {isBlocking
                  ? " will no longer be able to access their account."
                  : " will be able to access their account again."}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
              isBlocking
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {isBlocking ? <ShieldBan size={16} /> : <ShieldCheck size={16} />}

            {loading
              ? isBlocking
                ? "Blocking..."
                : "Unblocking..."
              : isBlocking
                ? "Block User"
                : "Unblock User"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserStatusConfirmationModal;
