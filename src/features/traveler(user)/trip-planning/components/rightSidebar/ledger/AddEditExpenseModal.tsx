import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";

import type {
  TripExpense,
  TripExpenseCategory,
  TripExpenseType,
  TripExpensePayment,
  TripExpenseMemberShare,
  TripExpenseSplitType,
} from "@/features/traveler(user)/trip-planning/types/trip-expense.types";

import type { TripMember } from "@/features/traveler(user)/trip-planning/types/member.types";

interface ExpenseFormData {
  category: TripExpenseCategory;
  title: string;
  amount: number;
  costType: TripExpenseType;
  source: string | null;
  details: Record<string, unknown>;
  payments: TripExpensePayment[];
  splitBetween: string[];
  splitType: TripExpenseSplitType;
  memberShares: TripExpenseMemberShare[];
  pricePerPassenger: number | null;
  passengerCount: number | null;
}

interface AddEditExpenseModalProps {
  isOpen: boolean;
  isDarkMode: boolean;
  isGroupTrip: boolean;
  initialExpense?: TripExpense | null;
  members: TripMember[];
  onClose: () => void;
  onSave: (data: ExpenseFormData) => Promise<void>;
}

const categories: { label: string; value: TripExpenseCategory }[] = [
  { label: "Private Transport", value: "PRIVATE_TRANSPORT" },
  { label: "Public Transport", value: "PUBLIC_TRANSPORT" },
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

const AddEditExpenseModal = ({
  isOpen,
  isDarkMode,
  isGroupTrip,
  initialExpense,
  members,
  onClose,
  onSave,
}: AddEditExpenseModalProps) => {
  const isEditing = Boolean(initialExpense);

  const [category, setCategory] = useState<TripExpenseCategory>("OTHER");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [costType, setCostType] = useState<TripExpenseType>("ACTUAL");
  const [source, setSource] = useState("");

  const [pricePerPassenger, setPricePerPassenger] = useState<number | null>(
    null,
  );
  const [passengerCount, setPassengerCount] = useState("1");

  const [selectedPayers, setSelectedPayers] = useState<string[]>([]);
  const [paymentAmounts, setPaymentAmounts] = useState<Record<string, string>>(
    {},
  );

  const [splitBetween, setSplitBetween] = useState<string[]>([]);
  const [splitType, setSplitType] = useState<TripExpenseSplitType>("EQUAL");

  const [customShares, setCustomShares] = useState<Record<string, string>>({});

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (initialExpense) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCategory(initialExpense.category);
      setTitle(initialExpense.title);

      setCostType(initialExpense.costType);
      setSource(initialExpense.source ?? "");

      const existingFare =
        initialExpense.pricePerPassenger ??
        (typeof initialExpense.details?.pricePerTicket === "number"
          ? initialExpense.details.pricePerTicket
          : null);

      const existingPassengerCount =
        initialExpense.passengerCount ??
        (typeof initialExpense.details?.passengerCount === "number"
          ? initialExpense.details.passengerCount
          : 1);

      setPricePerPassenger(existingFare);

      setPassengerCount(String(existingPassengerCount));

      const initialAmount =
        initialExpense.category === "PUBLIC_TRANSPORT" && existingFare !== null
          ? existingFare * existingPassengerCount
          : initialExpense.amount;

      setAmount(initialAmount !== null ? String(initialAmount) : "");

      const existingPayments = initialExpense.payments ?? [];

      setSelectedPayers(existingPayments.map((payment) => payment.userId));

      setPaymentAmounts(
        Object.fromEntries(
          existingPayments.map((payment) => [
            payment.userId,
            String(payment.amount),
          ]),
        ),
      );

      setSplitBetween(initialExpense.splitBetween ?? []);

      setSplitType(initialExpense.splitType ?? "EQUAL");

      setCustomShares(
        Object.fromEntries(
          (initialExpense.memberShares ?? []).map((share) => [
            share.userId,
            String(share.amount),
          ]),
        ),
      );
    } else {
      setCategory("OTHER");
      setTitle("");
      setAmount("");
      setCostType("ACTUAL");
      setSource("");

      setPricePerPassenger(null);
      setPassengerCount("1");

      setSelectedPayers([]);
      setPaymentAmounts({});

      setSplitBetween(members.map((member) => member.user._id));

      setSplitType("EQUAL");
      setCustomShares({});
    }

    setError("");
  }, [isOpen, initialExpense, members]);

  if (!isOpen) return null;

  const parsedAmount = Number(amount);
  const parsedPassengerCount = Number(passengerCount);

  const isPublicTransport = category === "PUBLIC_TRANSPORT";

  const hasPerPassengerFare =
    isPublicTransport &&
    pricePerPassenger !== null &&
    Number.isFinite(pricePerPassenger) &&
    pricePerPassenger > 0;

  const isValidAmount =
    amount.trim() !== "" && Number.isFinite(parsedAmount) && parsedAmount > 0;

  const isValidPassengerCount =
    Number.isInteger(parsedPassengerCount) && parsedPassengerCount >= 1;

  const togglePayer = (userId: string) => {
    setSelectedPayers((previous) =>
      previous.includes(userId)
        ? previous.filter((id) => id !== userId)
        : [...previous, userId],
    );
  };

  const toggleSplitMember = (userId: string) => {
    setSplitBetween((previous) =>
      previous.includes(userId)
        ? previous.filter((id) => id !== userId)
        : [...previous, userId],
    );
  };

  const handlePassengerCountChange = (value: string) => {
    setPassengerCount(value);

    const count = Number(value);

    if (hasPerPassengerFare && Number.isInteger(count) && count >= 1) {
      setAmount(String(Math.round(pricePerPassenger! * count * 100) / 100));
    }
  };

  const calculateEqualShares = (): TripExpenseMemberShare[] => {
    if (!isValidAmount || splitBetween.length === 0) return [];

    const totalPaise = Math.round(parsedAmount * 100);
    const baseShare = Math.floor(totalPaise / splitBetween.length);
    const remainder = totalPaise % splitBetween.length;

    return splitBetween.map((userId, index) => ({
      userId,
      amount: (baseShare + (index < remainder ? 1 : 0)) / 100,
    }));
  };

  const calculateCustomShares = (): TripExpenseMemberShare[] => {
    return splitBetween.map((userId) => ({
      userId,
      amount: Number(customShares[userId] || 0),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter an expense title.");
      return;
    }

    if (isPublicTransport && hasPerPassengerFare && !isValidPassengerCount) {
      setError("Please enter a valid passenger count.");
      return;
    }

    if (!isValidAmount) {
      setError("Please enter a valid amount.");
      return;
    }

    let payments: TripExpensePayment[] = [];
    let memberShares: TripExpenseMemberShare[] = [];
    let finalSplitBetween: string[] = [];
    let finalSplitType: TripExpenseSplitType = "EQUAL";

    if (isGroupTrip) {
      if (members.length === 0) {
        setError("No trip members are available.");
        return;
      }

      if (selectedPayers.length === 0) {
        setError("Please select at least one person who paid.");
        return;
      }

      payments = selectedPayers.map((userId) => ({
        userId,
        amount: Number(paymentAmounts[userId] || 0),
      }));

      if (
        payments.some(
          (payment) => !Number.isFinite(payment.amount) || payment.amount <= 0,
        )
      ) {
        setError("Please enter a valid contribution for every selected payer.");
        return;
      }

      const totalPaid = payments.reduce(
        (total, payment) => total + Math.round(payment.amount * 100),
        0,
      );

      if (totalPaid !== Math.round(parsedAmount * 100)) {
        setError("Total contributions must equal the expense amount.");
        return;
      }

      if (splitBetween.length === 0) {
        setError("Please select at least one member to share the expense.");
        return;
      }

      memberShares =
        splitType === "EQUAL"
          ? calculateEqualShares()
          : calculateCustomShares();

      if (
        memberShares.some(
          (share) => !Number.isFinite(share.amount) || share.amount < 0,
        )
      ) {
        setError("Please enter valid amounts for all member shares.");
        return;
      }

      const totalShares = memberShares.reduce(
        (total, share) => total + Math.round(share.amount * 100),
        0,
      );

      if (totalShares !== Math.round(parsedAmount * 100)) {
        setError("Total member shares must equal the expense amount.");
        return;
      }

      finalSplitBetween = splitBetween;
      finalSplitType = splitType;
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
        payments,
        splitBetween: finalSplitBetween,
        splitType: finalSplitType,
        memberShares,
        pricePerPassenger: isPublicTransport ? pricePerPassenger : null,
        passengerCount:
          isPublicTransport && hasPerPassengerFare
            ? parsedPassengerCount
            : null,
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

  const sectionClass = `rounded-2xl border p-4 space-y-4 ${
    isDarkMode
      ? "border-white/10 bg-white/[0.03]"
      : "border-slate-200 bg-slate-50"
  }`;

  const memberTextClass = isDarkMode ? "text-slate-300" : "text-slate-700";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={saving ? undefined : onClose}
    >
      <div
        className={`w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border p-6 shadow-xl ${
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

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* BASIC EXPENSE DETAILS */}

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

          {/* PUBLIC TRANSPORT PASSENGER DETAILS */}

          {isPublicTransport && (
            <div className={sectionClass}>
              <h3 className="text-sm font-bold text-emerald-500">
                Transportation Fare
              </h3>

              {hasPerPassengerFare ? (
                <>
                  <div>
                    <label className={labelClass}>Fare per passenger (₹)</label>

                    <input
                      type="number"
                      value={pricePerPassenger}
                      readOnly
                      className={`${inputClass} opacity-70`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Number of passengers</label>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={passengerCount}
                      onChange={(event) =>
                        handlePassengerCountChange(event.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <p className="text-xs text-emerald-500">
                    Total fare is automatically calculated based on the
                    passenger count.
                  </p>
                </>
              ) : (
                <p className={`text-xs ${memberTextClass}`}>
                  This transportation fare is not stored as a per-passenger
                  fare. You can edit the total amount below.
                </p>
              )}
            </div>
          )}

          <div>
            <label className={labelClass}>Amount (₹)</label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              readOnly={hasPerPassengerFare}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
              className={`${inputClass} ${
                hasPerPassengerFare ? "opacity-70" : ""
              }`}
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

          {/* GROUP EXPENSE DETAILS */}

          {isGroupTrip && (
            <>
              {/* WHO PAID */}

              <div className={sectionClass}>
                <div>
                  <h3 className="text-sm font-bold text-emerald-500">
                    Who paid?
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Select the members who contributed money.
                  </p>
                </div>

                {members.map((member) => {
                  const userId = member.user._id;
                  const isSelected = selectedPayers.includes(userId);

                  return (
                    <div key={userId} className="space-y-2">
                      <label
                        className={`flex items-center gap-3 text-sm ${memberTextClass}`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => togglePayer(userId)}
                          className="accent-emerald-500"
                        />

                        <span>{member.user.name}</span>
                      </label>

                      {isSelected && (
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={paymentAmounts[userId] ?? ""}
                          onChange={(event) =>
                            setPaymentAmounts((previous) => ({
                              ...previous,
                              [userId]: event.target.value,
                            }))
                          }
                          placeholder="Contribution amount (₹)"
                          className={inputClass}
                        />
                      )}
                    </div>
                  );
                })}

                <p className="text-xs text-slate-500">
                  Total paid: ₹
                  {selectedPayers
                    .reduce(
                      (total, userId) =>
                        total + Number(paymentAmounts[userId] || 0),
                      0,
                    )
                    .toFixed(2)}
                </p>
              </div>

              {/* WHO SHARES THE EXPENSE */}

              <div className={sectionClass}>
                <div>
                  <h3 className="text-sm font-bold text-emerald-500">
                    Split expense between
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Select the members responsible for this expense.
                  </p>
                </div>

                {members.map((member) => (
                  <label
                    key={member.user._id}
                    className={`flex items-center gap-3 text-sm ${memberTextClass}`}
                  >
                    <input
                      type="checkbox"
                      checked={splitBetween.includes(member.user._id)}
                      onChange={() => toggleSplitMember(member.user._id)}
                      className="accent-emerald-500"
                    />

                    <span>{member.user.name}</span>
                  </label>
                ))}
              </div>

              {/* SPLIT TYPE */}

              <div className={sectionClass}>
                <h3 className="text-sm font-bold text-emerald-500">
                  Split type
                </h3>

                <select
                  value={splitType}
                  onChange={(event) =>
                    setSplitType(event.target.value as TripExpenseSplitType)
                  }
                  className={inputClass}
                >
                  <option value="EQUAL">Split Equally</option>
                  <option value="CUSTOM">Custom Split</option>
                </select>

                {splitType === "EQUAL" ? (
                  <div className="space-y-2">
                    {calculateEqualShares().map((share) => {
                      const member = members.find(
                        (item) => item.user._id === share.userId,
                      );

                      return (
                        <div
                          key={share.userId}
                          className={`flex justify-between text-sm ${memberTextClass}`}
                        >
                          <span>{member?.user.name ?? "Member"}</span>

                          <span className="font-bold">
                            ₹{share.amount.toFixed(2)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {splitBetween.map((userId) => {
                      const member = members.find(
                        (item) => item.user._id === userId,
                      );

                      return (
                        <div key={userId}>
                          <label className={labelClass}>
                            {member?.user.name ?? "Member"}
                          </label>

                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={customShares[userId] ?? ""}
                            onChange={(event) =>
                              setCustomShares((previous) => ({
                                ...previous,
                                [userId]: event.target.value,
                              }))
                            }
                            placeholder="Share amount (₹)"
                            className={inputClass}
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}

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

export default AddEditExpenseModal;
