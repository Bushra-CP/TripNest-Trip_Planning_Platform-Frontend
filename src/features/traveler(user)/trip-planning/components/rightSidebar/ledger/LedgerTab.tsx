import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
  PlusCircle,
  Receipt,
  Pencil,
  Trash2,
  Wallet,
  TrendingUp,
  CircleDollarSign,
} from "lucide-react";

import type { RootState } from "@/app/store";

import { useTripExpense } from "@/features/traveler(user)/trip-planning/hooks/useTripExpense";
import { useExpenseSettlement } from "@/features/traveler(user)/trip-planning/hooks/useExpenseSettlement";

import DeleteExpenseModal from "./DeleteExpenseModal";
import AddEditExpenseModal from "./AddEditExpenseModal";
import BudgetSettlementModal from "./BudgetSettlementModal";

import type {
  TripExpense,
  TripExpenseCategory,
  TripExpenseMemberShare,
  TripExpensePayment,
  TripExpenseSplitType,
  TripExpenseType,
} from "@/features/traveler(user)/trip-planning/types/trip-expense.types";

import useTripMembers from "../../../hooks/useTripMembers";

interface ThemeProps {
  surface?: string;
  border?: string;
  input?: string;
  iconButton?: string;
  divider?: string;
  primaryText?: string;
  secondaryText?: string;
  mutedText?: string;
}

interface LedgerTabProps {
  mobile?: boolean;
  isDarkMode: boolean;
  theme: ThemeProps;
}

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

const categories: { label: string; value: TripExpenseCategory }[] = [
  { label: "Private Transport", value: "PRIVATE_TRANSPORT" },
  { label: "Public Transport", value: "PUBLIC_TRANSPORT" },
  { label: "Accommodation", value: "ACCOMMODATION" },
  { label: "Food", value: "FOOD" },
  { label: "Activities", value: "ACTIVITIES" },
  { label: "Other", value: "OTHER" },
];

const LedgerTab = ({ mobile = false, isDarkMode, theme }: LedgerTabProps) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [editingExpense, setEditingExpense] = useState<TripExpense | null>(
    null,
  );

  const [deletingExpense, setDeletingExpense] = useState<TripExpense | null>(
    null,
  );

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  const [settlementActionId, setSettlementActionId] = useState<string | null>(
    null,
  );

  const [settlementActionError, setSettlementActionError] = useState("");

  const { tripId, threadId } = useSelector(
    (state: RootState) => state.aiPlanning,
  );

  const { members, isLoadingMembers } = useTripMembers();

  // --------------------------------------------------
  // SETTLEMENT HOOK
  // --------------------------------------------------

  const {
    isGroupTrip,
    settlements,
    suggestions,
    memberBalances,
    isLoading: isSettlementLoading,
    error: settlementError,
    fetchSuggestions,
    fetchSettlements,
    fetchMemberBalances,
    createSettlement,
    markAsPaid,
  } = useExpenseSettlement();

  // --------------------------------------------------
  // EXPENSE HOOK
  // --------------------------------------------------

  const {
    expenses,
    loading,
    error,
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useTripExpense();

  // --------------------------------------------------
  // FETCH EXPENSES
  // --------------------------------------------------

  useEffect(() => {
    if (!tripId || !threadId) return;

    getExpenses({ tripId, threadId }).catch((err) => {
      console.error("Failed to fetch trip expenses:", err);
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tripId, threadId]);

  // --------------------------------------------------
  // LEDGER SUMMARY
  // --------------------------------------------------

  const summary = useMemo(() => {
    const availableExpenses = expenses.filter(
      (expense) => expense.status === "AVAILABLE" && expense.amount !== null,
    );

    const totalAmount = availableExpenses.reduce(
      (total, expense) => total + (expense.amount ?? 0),
      0,
    );

    const categoryTotals = categories.map((category) => {
      const categoryExpenses = availableExpenses.filter(
        (expense) => expense.category === category.value,
      );

      const amount = categoryExpenses.reduce(
        (total, expense) => total + (expense.amount ?? 0),
        0,
      );

      return {
        ...category,
        amount,
        count: categoryExpenses.length,
      };
    });

    const costTypeCounts = {
      ESTIMATED: availableExpenses.filter(
        (expense) => expense.costType === "ESTIMATED",
      ).length,

      LISTED: availableExpenses.filter(
        (expense) => expense.costType === "LISTED",
      ).length,

      ACTUAL: availableExpenses.filter(
        (expense) => expense.costType === "ACTUAL",
      ).length,
    };

    return {
      totalAmount,
      expenseCount: expenses.length,
      categoryTotals,
      costTypeCounts,
    };
  }, [expenses]);

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------

  const formatAmount = (amount: number | null, currency = "INR") => {
    if (amount === null) return "Price unavailable";

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatCategory = (category: string) => category.replace(/_/g, " ");

  // --------------------------------------------------
  // ADD EXPENSE
  // --------------------------------------------------

  const handleAddExpense = async (data: ExpenseFormData) => {
    if (!tripId || !threadId) {
      throw new Error("Trip information is not available.");
    }

    await addExpense({
      tripId,
      threadId,
      category: data.category,
      title: data.title,
      amount: data.amount,
      currency: "INR",
      costType: data.costType,
      status: "AVAILABLE",
      source: data.source,
      details: data.details,
      payments: data.payments,
      splitBetween: data.splitBetween,
      splitType: data.splitType,
      memberShares: data.memberShares,
      pricePerPassenger: data.pricePerPassenger,
      passengerCount: data.passengerCount,
    });
  };

  // --------------------------------------------------
  // UPDATE EXPENSE
  // --------------------------------------------------

  const handleUpdateExpense = async (data: ExpenseFormData) => {
    if (!tripId || !threadId || !editingExpense) {
      throw new Error("Expense information is not available.");
    }

    await updateExpense({
      expenseId: editingExpense._id,
      tripId,
      threadId,
      data: {
        title: data.title,
        amount: data.amount,
        costType: data.costType,
        source: data.source,
        details: data.details,
        payments: data.payments,
        splitBetween: data.splitBetween,
        splitType: data.splitType,
        memberShares: data.memberShares,
        pricePerPassenger: data.pricePerPassenger,
        passengerCount: data.passengerCount,
      },
    });

    setEditingExpense(null);
  };

  // --------------------------------------------------
  // DELETE EXPENSE
  // --------------------------------------------------

  const handleDeleteExpense = async () => {
    if (!tripId || !threadId || !deletingExpense) {
      setDeleteError("Trip information is not available.");
      return;
    }

    try {
      setDeleting(true);
      setDeleteError("");

      await deleteExpense({
        expenseId: deletingExpense._id,
        tripId,
        threadId,
      });

      setDeletingExpense(null);
    } catch (err) {
      console.error("Failed to delete expense:", err);

      setDeleteError(
        err instanceof Error ? err.message : "Failed to delete expense.",
      );
    } finally {
      setDeleting(false);
    }
  };

  // --------------------------------------------------
  // BUDGET MODAL
  // --------------------------------------------------

  const handleOpenBudgetModal = async () => {
    if (!tripId || !threadId) return;

    setSettlementActionError("");
    setIsBudgetModalOpen(true);

    const payload = { tripId, threadId };

    try {
      await Promise.all([
        fetchMemberBalances(payload),
        fetchSuggestions(payload),
        fetchSettlements(payload),
      ]);
    } catch (err) {
      console.error("Failed to fetch budget and settlement details:", err);
    }
  };

  // --------------------------------------------------
  // SETTLEMENT OPERATIONS
  // --------------------------------------------------

  const handleCreateSettlement = async (
    paidBy: string,
    paidTo: string,
    amount: number,
  ) => {
    if (!tripId || !threadId) return;

    try {
      setSettlementActionId(`${paidBy}-${paidTo}`);
      setSettlementActionError("");

      await createSettlement({
        tripId,
        threadId,
        paidBy,
        paidTo,
        amount,
        currency: "INR",
      });
    } catch (err) {
      console.error("Failed to create settlement:", err);

      setSettlementActionError(
        err instanceof Error ? err.message : "Failed to record repayment.",
      );
    } finally {
      setSettlementActionId(null);
    }
  };

  const handleMarkAsPaid = async (settlementId: string) => {
    if (!tripId || !threadId) return;

    try {
      setSettlementActionId(settlementId);
      setSettlementActionError("");

      await markAsPaid({
        settlementId,
        tripId,
        threadId,
      });
    } catch (err) {
      console.error("Failed to update settlement:", err);

      setSettlementActionError(
        err instanceof Error ? err.message : "Failed to update settlement.",
      );
    } finally {
      setSettlementActionId(null);
    }
  };

  // --------------------------------------------------
  // MODAL OPERATIONS
  // --------------------------------------------------

  const handleExpenseModalClose = () => {
    setIsAddModalOpen(false);
    setEditingExpense(null);
  };

  //FORMAT TIME
  const formatIndianDateTime = (dateTime: string): string => {
    const date = new Date(dateTime);

    if (isNaN(date.getTime())) {
      return dateTime;
    }

    return date.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <>
      <div
        className={`flex-1 space-y-8 overflow-y-auto p-6 hide-scrollbar ${
          mobile ? "max-h-[calc(80vh-180px)]" : ""
        }`}
      >
        {/* HEADER */}

        <div className="flex items-center justify-between">
          <h3
            className={`text-xs font-black uppercase tracking-[0.2em] ${theme.mutedText}`}
          >
            {isGroupTrip ? "Group Split Ledger" : "Trip Ledger"}
          </h3>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            disabled={!tripId || !threadId || isLoadingMembers}
            className="flex items-center gap-1.5 text-[#10b981] hover:text-[#059669] text-[10px] font-bold uppercase tracking-widest transition-colors disabled:opacity-50"
          >
            <PlusCircle size={14} />
            Add Expense
          </button>
        </div>

        {/* LEDGER SUMMARY */}

        <div className="grid grid-cols-2 gap-4">
          <div
            className={`rounded-2xl border p-5 ${
              isDarkMode
                ? "bg-white/5 border-white/10"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <Wallet size={18} className="text-[#10b981]" />

              <span className={`text-[9px] font-bold ${theme.mutedText}`}>
                TOTAL EXPENSES
              </span>
            </div>

            <h4 className={`text-xl font-black ${theme.primaryText}`}>
              {formatAmount(summary.totalAmount)}
            </h4>
          </div>

          <div
            className={`rounded-2xl border p-5 ${
              isDarkMode
                ? "bg-[#10b981]/5 border-[#10b981]/10"
                : "bg-emerald-50 border-emerald-100"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <Receipt size={18} className="text-[#10b981]" />

              <span className="text-[9px] font-bold text-[#10b981]">
                RECORDED
              </span>
            </div>

            <h4 className={`text-xl font-black ${theme.primaryText}`}>
              {summary.expenseCount}
            </h4>

            <p className={`mt-1 text-[10px] ${theme.secondaryText}`}>
              Expenses
            </p>
          </div>
        </div>

        {/* GROUP BUDGET & SETTLEMENT BUTTON */}

        {isGroupTrip && (
          <button
            type="button"
            onClick={handleOpenBudgetModal}
            disabled={!tripId || !threadId}
            className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
              isDarkMode
                ? "border-[#10b981]/30 bg-[#10b981]/10 hover:bg-[#10b981]/15"
                : "border-emerald-200 bg-emerald-50 hover:bg-emerald-100"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#10b981]/15 p-3">
                <CircleDollarSign size={22} className="text-[#10b981]" />
              </div>

              <div>
                <p className={`text-sm font-bold ${theme.primaryText}`}>
                  View Budget & Settlements
                </p>

                <p className={`mt-1 text-[10px] ${theme.secondaryText}`}>
                  View member contributions, expense splits and repayments.
                </p>
              </div>
            </div>

            <span className="text-[#10b981] text-xl">→</span>
          </button>
        )}

        {/* CATEGORY BREAKDOWN */}

        <div>
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={15} className="text-[#10b981]" />

            <p className={`text-[10px] font-black ${theme.mutedText}`}>
              CATEGORY BREAKDOWN
            </p>
          </div>

          <div className="space-y-4">
            {summary.categoryTotals.map((category) => {
              const percentage =
                summary.totalAmount > 0
                  ? (category.amount / summary.totalAmount) * 100
                  : 0;

              return (
                <div key={category.value}>
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <p className={`text-xs font-bold ${theme.primaryText}`}>
                        {category.label}
                      </p>

                      <p className={`text-[9px] ${theme.mutedText}`}>
                        {category.count} expense
                        {category.count !== 1 ? "s" : ""}
                      </p>
                    </div>

                    <p className={`text-xs font-bold ${theme.primaryText}`}>
                      {formatAmount(category.amount)}
                    </p>
                  </div>

                  <div
                    className={`h-1.5 overflow-hidden rounded-full ${
                      isDarkMode ? "bg-white/10" : "bg-slate-100"
                    }`}
                  >
                    <div
                      className="h-full rounded-full bg-[#10b981] transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* COST TYPE SUMMARY */}

        <div
          className={`rounded-2xl border p-4 ${
            theme.border ?? "border-slate-200"
          }`}
        >
          <p className={`mb-4 text-[10px] font-black ${theme.mutedText}`}>
            EXPENSE TYPE SUMMARY
          </p>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <p className={`text-lg font-black ${theme.primaryText}`}>
                {summary.costTypeCounts.ESTIMATED}
              </p>

              <p className="text-[9px] font-bold uppercase text-amber-500">
                Estimated
              </p>
            </div>

            <div>
              <p className={`text-lg font-black ${theme.primaryText}`}>
                {summary.costTypeCounts.LISTED}
              </p>

              <p className="text-[9px] font-bold uppercase text-blue-500">
                Listed
              </p>
            </div>

            <div>
              <p className={`text-lg font-black ${theme.primaryText}`}>
                {summary.costTypeCounts.ACTUAL}
              </p>

              <p className="text-[9px] font-bold uppercase text-[#10b981]">
                Actual
              </p>
            </div>
          </div>
        </div>

        {/* RECENT EXPENSES */}

        <div>
          <p className={`mb-4 text-[10px] font-black ${theme.mutedText}`}>
            RECENT EXPENSES
          </p>

          {loading && (
            <p className={`text-sm ${theme.secondaryText}`}>
              Loading expenses...
            </p>
          )}

          {!loading && error && (
            <p className="text-sm text-red-500">
              Failed to load expenses: {error}
            </p>
          )}

          {!loading && !error && expenses.length === 0 && (
            <div
              className={`rounded-2xl border p-6 text-center ${
                theme.border ?? "border-slate-200"
              }`}
            >
              <Receipt
                size={28}
                className={`mx-auto mb-3 ${theme.mutedText}`}
              />

              <p className={`text-sm font-bold ${theme.primaryText}`}>
                No expenses yet
              </p>

              <p className={`mt-1 text-xs ${theme.secondaryText}`}>
                Confirm your transport selection or add an expense to see it
                here.
              </p>
            </div>
          )}

          {!loading && expenses.length > 0 && (
            <div className="space-y-4">
              {expenses.map((expense) => {
                const pricePerPassenger =
                  expense.pricePerPassenger ??
                  (typeof expense.details?.pricePerTicket === "number"
                    ? expense.details.pricePerTicket
                    : null);

                const passengerCount =
                  expense.passengerCount ??
                  (typeof expense.details?.passengerCount === "number"
                    ? expense.details.passengerCount
                    : null);

                return (
                  <div
                    key={expense._id}
                    className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors ${
                      theme.surface ?? "bg-slate-50"
                    } ${theme.border ?? "border-slate-200"}`}
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-[#10b981] ${
                        theme.input ?? "bg-white"
                      }`}
                    >
                      <Receipt size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-bold ${theme.primaryText}`}>
                        {expense.title}
                      </p>

                      <p className={`mt-1 text-[10px] ${theme.secondaryText}`}>
                        {formatCategory(expense.category)}
                        {" · "}
                        {expense.costType.toLowerCase()}
                      </p>

                      {expense.source && (
                        <p
                          className={`mt-1 break-all text-[10px] ${theme.mutedText}`}
                        >
                          Source: {expense.source}
                        </p>
                      )}

                      {expense.category === "PUBLIC_TRANSPORT" && (
                        <div
                          className={`mt-2 space-y-1 text-[10px] ${theme.secondaryText}`}
                        >
                          {typeof expense.details?.mode === "string" && (
                            <p>Mode: {expense.details.mode}</p>
                          )}

                          {typeof expense.details?.departure === "string" &&
                            expense.details.departure && (
                              <p>
                                Departure:{" "}
                                {formatIndianDateTime(
                                  expense.details.departure,
                                )}
                              </p>
                            )}

                          {typeof expense.details?.arrival === "string" &&
                            expense.details.arrival && (
                              <p>
                                Arrival:{" "}
                                {formatIndianDateTime(expense.details.arrival)}
                              </p>
                            )}

                          {pricePerPassenger !== null && (
                            <p>
                              Per passenger:{" "}
                              {formatAmount(
                                pricePerPassenger,
                                expense.currency,
                              )}
                            </p>
                          )}

                          {passengerCount !== null && (
                            <p>Passengers: {passengerCount}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="shrink-0 text-right">
                      <p className={`text-sm font-black ${theme.primaryText}`}>
                        {formatAmount(expense.amount, expense.currency)}
                      </p>

                      <div className="mt-2 flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setEditingExpense(expense)}
                          className="text-slate-400 transition-colors hover:text-[#10b981]"
                          title="Edit expense"
                        >
                          <Pencil size={14} />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteError("");
                            setDeletingExpense(expense);
                          }}
                          className="text-slate-400 transition-colors hover:text-red-500"
                          title="Delete expense"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ADD EXPENSE MODAL */}

      <AddEditExpenseModal
        isOpen={isAddModalOpen}
        isDarkMode={isDarkMode}
        isGroupTrip={isGroupTrip}
        members={members}
        onClose={handleExpenseModalClose}
        onSave={handleAddExpense}
      />

      {/* EDIT EXPENSE MODAL */}

      <AddEditExpenseModal
        isOpen={Boolean(editingExpense)}
        isDarkMode={isDarkMode}
        isGroupTrip={isGroupTrip}
        initialExpense={editingExpense}
        members={members}
        onClose={handleExpenseModalClose}
        onSave={handleUpdateExpense}
      />

      {/* DELETE CONFIRMATION MODAL */}

      <DeleteExpenseModal
        isOpen={Boolean(deletingExpense)}
        isDarkMode={isDarkMode}
        expenseTitle={deletingExpense?.title ?? ""}
        deleting={deleting}
        onClose={() => {
          if (!deleting) {
            setDeletingExpense(null);
            setDeleteError("");
          }
        }}
        onConfirm={handleDeleteExpense}
      />

      {/* BUDGET & SETTLEMENT MODAL */}

      <BudgetSettlementModal
        isOpen={isBudgetModalOpen}
        isDarkMode={isDarkMode}
        members={members}
        expenses={expenses}
        memberBalances={memberBalances}
        suggestions={suggestions}
        settlements={settlements}
        isLoading={isSettlementLoading}
        error={settlementError}
        actionId={settlementActionId}
        actionError={settlementActionError}
        onClose={() => setIsBudgetModalOpen(false)}
        onCreateSettlement={handleCreateSettlement}
        onMarkAsPaid={handleMarkAsPaid}
      />

      {/* DELETE ERROR */}

      {deleteError && (
        <div className="fixed bottom-6 right-6 z-[120] rounded-xl bg-red-500 px-4 py-3 text-sm text-white shadow-lg">
          {deleteError}
        </div>
      )}
    </>
  );
};

export default LedgerTab;
