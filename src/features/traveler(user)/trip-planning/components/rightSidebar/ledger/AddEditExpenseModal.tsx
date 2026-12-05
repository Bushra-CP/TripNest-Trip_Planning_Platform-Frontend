import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";

import type {
  TripExpense,
  TripExpenseCategory,
  TripExpenseType,
} from "@/features/traveler(user)/trip-planning/types/trip-expense.types";

interface ExpenseFormData {
  category: TripExpenseCategory;
  title: string;
  amount: number;
  costType: TripExpenseType;
  source: string | null;
  details: Record<string, unknown>;
}

interface AddExpenseModalProps {
  isOpen: boolean;
  isDarkMode: boolean;
  initialExpense?: TripExpense | null;
  onClose: () => void;
  onSave: (data: ExpenseFormData) => Promise<void>;
}

const categories: { label: string; value: TripExpenseCategory }[] = [
  { label: "Private Transport", value: "PRIVATE_TRANSPORT" },
  { label: "Accommodation", value: "ACCOMMODATION" },
  { label: "Food", value: "FOOD" },
  { label: "Activities", value: "ACTIVITIES" },
  { label: "Other", value: "OTHER" },
];

const costTypes: { label: string; value: TripExpenseType }[] = [
  { label: "Estimated", value: "ESTIMATED" },
  { label: "Listed", value: "LISTED" },
  { label: "Actual", value: "ACTUAL" },
];

const AddExpenseModal = ({
  isOpen,
  isDarkMode,
  initialExpense,
  onClose,
  onSave,
}: AddExpenseModalProps) => {
  const isEditing = Boolean(initialExpense);

  const [category, setCategory] = useState<TripExpenseCategory>("OTHER");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [costType, setCostType] = useState<TripExpenseType>("ACTUAL");
  const [source, setSource] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (initialExpense) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCategory(initialExpense.category);
      setTitle(initialExpense.title);
      setAmount(
        initialExpense.amount !== null ? String(initialExpense.amount) : "",
      );
      setCostType(initialExpense.costType);
      setSource(initialExpense.source ?? "");
    } else {
      setCategory("OTHER");
      setTitle("");
      setAmount("");
      setCostType("ACTUAL");
      setSource("");
    }

    setError("");
  }, [isOpen, initialExpense]);

  if (!isOpen) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const parsedAmount = Number(amount);

    if (!title.trim()) {
      setError("Please enter an expense title.");
      return;
    }

    if (!amount.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    try {
      setSaving(true);

      await onSave({
        category,
        title: title.trim(),
        amount: parsedAmount,
        costType,
        source: source.trim() || null,
        details: initialExpense?.details ?? {},
      });

      onClose();
    } catch (err) {
      console.error("Failed to save expense:", err);
      setError("Unable to save the expense. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
    isDarkMode
      ? "bg-white/5 border-white/10 text-white focus:border-emerald-500"
      : "bg-white border-slate-200 text-slate-800 focus:border-emerald-500"
  }`;

  const labelClass = `block text-xs font-bold mb-2 ${
    isDarkMode ? "text-slate-300" : "text-slate-600"
  }`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={saving ? undefined : onClose}
    >
      <div
        className={`w-full max-w-md rounded-3xl border p-6 shadow-xl ${
          isDarkMode
            ? "bg-slate-900 border-white/10"
            : "bg-white border-slate-200"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2
              className={`text-lg font-black ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}
            >
              {isEditing ? "Edit Expense" : "Add Expense"}
            </h2>

            <p
              className={`text-xs mt-1 ${
                isDarkMode ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {isEditing
                ? "Update your expense details."
                : "Add a new expense to your trip ledger."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className={`rounded-xl p-2 ${
              isDarkMode
                ? "text-slate-400 hover:bg-white/10"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Expense Category</label>

            <select
              value={category}
              disabled={isEditing}
              onChange={(event) =>
                setCategory(event.target.value as TripExpenseCategory)
              }
              className={`${inputClass} disabled:opacity-60`}
            >
              {categories.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Expense Title</label>

            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Hotel booking"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Amount (₹)</label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Cost Type</label>

            <select
              value={costType}
              onChange={(event) =>
                setCostType(event.target.value as TripExpenseType)
              }
              className={inputClass}
            >
              {costTypes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Source (Optional)</label>

            <input
              type="text"
              value={source}
              onChange={(event) => setSource(event.target.value)}
              placeholder="e.g. Booking website"
              className={inputClass}
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className={`flex-1 rounded-xl py-3 text-xs font-bold transition-colors ${
                isDarkMode
                  ? "bg-white/5 text-slate-300 hover:bg-white/10"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white py-3 text-xs font-bold transition-colors disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : isEditing
                  ? "Update Expense"
                  : "Save Expense"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpenseModal;
