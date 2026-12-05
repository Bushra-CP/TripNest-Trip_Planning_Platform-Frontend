import { AlertTriangle, X } from "lucide-react";

interface DeleteExpenseModalProps {
  isOpen: boolean;
  isDarkMode: boolean;
  expenseTitle: string;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

const DeleteExpenseModal = ({
  isOpen,
  isDarkMode,
  expenseTitle,
  deleting,
  onClose,
  onConfirm,
}: DeleteExpenseModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4"
      onClick={deleting ? undefined : onClose}
    >
      <div
        className={`w-full max-w-sm rounded-3xl border p-6 shadow-xl ${
          isDarkMode
            ? "bg-slate-900 border-white/10"
            : "bg-white border-slate-200"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
            <AlertTriangle size={22} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className={`rounded-xl p-2 ${
              isDarkMode
                ? "text-slate-400 hover:bg-white/10"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            <X size={20} />
          </button>
        </div>

        <h2
          className={`text-lg font-black ${
            isDarkMode ? "text-white" : "text-slate-800"
          }`}
        >
          Delete Expense?
        </h2>

        <p
          className={`text-sm mt-2 ${
            isDarkMode ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Are you sure you want to delete{" "}
          <span className="font-bold">{expenseTitle}</span>? This action cannot
          be undone.
        </p>

        <div className="flex gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className={`flex-1 rounded-xl py-3 text-xs font-bold transition-colors ${
              isDarkMode
                ? "bg-white/5 text-slate-300 hover:bg-white/10"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="flex-1 rounded-xl bg-red-500 hover:bg-red-600 text-white py-3 text-xs font-bold transition-colors disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteExpenseModal;
