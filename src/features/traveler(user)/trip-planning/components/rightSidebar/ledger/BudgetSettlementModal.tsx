import { useMemo } from "react";
import {
  X,
  Wallet,
  Users,
  HandCoins,
  History,
  Receipt,
  ArrowRight,
  CheckCircle,
  CircleDollarSign,
} from "lucide-react";

import type {
  ExpenseSettlement,
  SettlementSuggestion,
  MemberBalanceSummary,
} from "@/features/traveler(user)/trip-planning/types/expense-settlement.types";

import type { TripExpense } from "@/features/traveler(user)/trip-planning/types/trip-expense.types";

import useTripMembers from "../../../hooks/useTripMembers";

type TripMember = ReturnType<typeof useTripMembers>["members"][number];

interface BudgetSettlementModalProps {
  isOpen: boolean;
  isDarkMode: boolean;
  members: TripMember[];
  expenses: TripExpense[];
  memberBalances: MemberBalanceSummary[];
  suggestions: SettlementSuggestion[];
  settlements: ExpenseSettlement[];
  isLoading: boolean;
  error: string | null;
  actionId: string | null;
  actionError: string;
  onClose: () => void;
  onCreateSettlement: (paidBy: string, paidTo: string, amount: number) => void;
  onMarkAsPaid: (settlementId: string) => void;
}

const BudgetSettlementModal = ({
  isOpen,
  isDarkMode,
  members,
  expenses,
  memberBalances,
  suggestions,
  settlements,
  isLoading,
  error,
  actionId,
  actionError,
  onClose,
  onCreateSettlement,
  onMarkAsPaid,
}: BudgetSettlementModalProps) => {
  const theme = {
    background: isDarkMode ? "bg-[#111827]" : "bg-white",
    surface: isDarkMode ? "bg-white/5" : "bg-slate-50",
    border: isDarkMode ? "border-white/10" : "border-slate-200",
    primaryText: isDarkMode ? "text-white" : "text-slate-900",
    secondaryText: isDarkMode ? "text-slate-400" : "text-slate-600",
    mutedText: isDarkMode ? "text-slate-500" : "text-slate-400",
  };

  const getMemberName = (userId: string) => {
    const member = members.find(
      (item) => item.user._id.toLowerCase() === userId.toLowerCase(),
    );

    if (!member) return "Unknown member";

    const user = member.user as unknown as Record<string, unknown>;

    const firstName = typeof user.firstName === "string" ? user.firstName : "";

    const lastName = typeof user.lastName === "string" ? user.lastName : "";

    const fullName = `${firstName} ${lastName}`.trim();

    if (fullName) return fullName;

    if (typeof user.name === "string") return user.name;

    if (typeof user.email === "string") return user.email;

    return "Trip member";
  };

  const formatAmount = (amount: number, currency = "INR") => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const availableExpenses = useMemo(
    () =>
      expenses.filter(
        (expense) => expense.status === "AVAILABLE" && expense.amount !== null,
      ),
    [expenses],
  );

  const totalExpense = availableExpenses.reduce(
    (total, expense) => total + (expense.amount ?? 0),
    0,
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 p-3 sm:p-6">
      <div
        className={`flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${theme.background} ${theme.border}`}
      >
        {/* HEADER */}

        <div
          className={`flex items-center justify-between border-b p-5 ${theme.border}`}
        >
          <div>
            <div className="flex items-center gap-2">
              <CircleDollarSign size={20} className="text-[#10b981]" />

              <h2 className={`text-lg font-black ${theme.primaryText}`}>
                Budget & Settlements
              </h2>
            </div>

            <p className={`mt-1 text-xs ${theme.secondaryText}`}>
              Review group expenses, contributions and repayments.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`rounded-xl p-2 transition-colors ${
              isDarkMode
                ? "text-slate-400 hover:bg-white/10"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTENT */}

        <div className="flex-1 space-y-8 overflow-y-auto p-5 sm:p-6">
          {/* TOTAL EXPENSE SUMMARY */}

          <div className="grid grid-cols-2 gap-3">
            <div
              className={`rounded-2xl border p-4 ${theme.surface} ${theme.border}`}
            >
              <Wallet size={18} className="mb-3 text-[#10b981]" />

              <p className={`text-[10px] font-bold ${theme.mutedText}`}>
                TOTAL GROUP EXPENSES
              </p>

              <h3 className={`mt-1 text-xl font-black ${theme.primaryText}`}>
                {formatAmount(totalExpense)}
              </h3>
            </div>

            <div
              className={`rounded-2xl border p-4 ${theme.surface} ${theme.border}`}
            >
              <Users size={18} className="mb-3 text-[#10b981]" />

              <p className={`text-[10px] font-bold ${theme.mutedText}`}>
                GROUP MEMBERS
              </p>

              <h3 className={`mt-1 text-xl font-black ${theme.primaryText}`}>
                {members.length}
              </h3>
            </div>
          </div>

          {/* MEMBER-WISE BREAKDOWN */}

          <section>
            <div className="mb-4 flex items-center gap-2">
              <Users size={17} className="text-[#10b981]" />

              <h3 className={`text-xs font-black ${theme.primaryText}`}>
                MEMBER-WISE BUDGET BREAKDOWN
              </h3>
            </div>

            {isLoading && memberBalances.length === 0 ? (
              <p className={`text-sm ${theme.secondaryText}`}>
                Loading member balances...
              </p>
            ) : memberBalances.length === 0 ? (
              <p className={`text-sm ${theme.secondaryText}`}>
                No member balance information available yet.
              </p>
            ) : (
              <div
                className={`overflow-x-auto rounded-2xl border ${theme.border}`}
              >
                <table className="w-full min-w-[560px] text-left">
                  <thead
                    className={`${theme.surface} ${theme.mutedText} text-[10px] uppercase`}
                  >
                    <tr>
                      <th className="p-3">Member</th>
                      <th className="p-3">Amount Paid</th>
                      <th className="p-3">Expense Share</th>
                      <th className="p-3">Balance</th>
                    </tr>
                  </thead>

                  <tbody>
                    {memberBalances.map((balance) => (
                      <tr
                        key={balance.userId}
                        className={`border-t ${theme.border}`}
                      >
                        <td
                          className={`p-3 text-xs font-bold ${theme.primaryText}`}
                        >
                          {getMemberName(balance.userId)}
                        </td>

                        <td className={`p-3 text-xs ${theme.secondaryText}`}>
                          {formatAmount(balance.totalPaid)}
                        </td>

                        <td className={`p-3 text-xs ${theme.secondaryText}`}>
                          {formatAmount(balance.totalShare)}
                        </td>

                        <td className="p-3">
                          <span
                            className={`text-xs font-black ${
                              balance.balance > 0.01
                                ? "text-emerald-500"
                                : balance.balance < -0.01
                                  ? "text-red-500"
                                  : "text-slate-400"
                            }`}
                          >
                            {formatAmount(Math.abs(balance.balance))}

                            <span className="ml-1 text-[9px]">
                              {balance.balance > 0.01
                                ? "TO RECEIVE"
                                : balance.balance < -0.01
                                  ? "OWES"
                                  : "SETTLED"}
                            </span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <p className={`mt-2 text-[10px] ${theme.mutedText}`}>
              Positive balance means the member should receive money. Negative
              balance means the member owes money.
            </p>
          </section>

          {/* SETTLEMENT SUGGESTIONS */}

          <section>
            <div className="mb-4 flex items-center gap-2">
              <HandCoins size={17} className="text-[#10b981]" />

              <h3 className={`text-xs font-black ${theme.primaryText}`}>
                SETTLEMENT SUGGESTIONS
              </h3>
            </div>

            {suggestions.length === 0 && !isLoading ? (
              <div
                className={`rounded-2xl border p-5 text-center ${theme.surface} ${theme.border}`}
              >
                <CheckCircle
                  size={25}
                  className="mx-auto mb-2 text-[#10b981]"
                />

                <p className={`text-sm font-bold ${theme.primaryText}`}>
                  Everyone is settled!
                </p>

                <p className={`mt-1 text-xs ${theme.secondaryText}`}>
                  There are currently no outstanding repayments.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => {
                  const currentActionId = `${suggestion.paidBy}-${suggestion.paidTo}`;

                  return (
                    <div
                      key={`${currentActionId}-${index}`}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${theme.surface} ${theme.border}`}
                    >
                      <div className="min-w-0">
                        <p className={`text-sm font-bold ${theme.primaryText}`}>
                          {getMemberName(suggestion.paidBy)}
                        </p>

                        <div
                          className={`my-1 flex items-center gap-2 text-xs ${theme.secondaryText}`}
                        >
                          <ArrowRight size={13} className="text-[#10b981]" />
                          Pays {getMemberName(suggestion.paidTo)}
                        </div>

                        <p className="text-sm font-black text-[#10b981]">
                          {formatAmount(suggestion.amount)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onCreateSettlement(
                            suggestion.paidBy,
                            suggestion.paidTo,
                            suggestion.amount,
                          )
                        }
                        disabled={actionId !== null}
                        className="shrink-0 rounded-xl bg-[#10b981] px-3 py-2 text-[10px] font-bold text-white hover:bg-[#059669] disabled:opacity-50"
                      >
                        {actionId === currentActionId
                          ? "Recording..."
                          : "Record Repayment"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* SETTLEMENT HISTORY */}

          <section>
            <div className="mb-4 flex items-center gap-2">
              <History size={17} className="text-[#10b981]" />

              <h3 className={`text-xs font-black ${theme.primaryText}`}>
                SETTLEMENT HISTORY
              </h3>
            </div>

            {settlements.length === 0 ? (
              <p className={`text-sm ${theme.secondaryText}`}>
                No repayments recorded yet.
              </p>
            ) : (
              <div className="space-y-3">
                {settlements.map((settlement) => (
                  <div
                    key={settlement._id}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${theme.surface} ${theme.border}`}
                  >
                    <div>
                      <p className={`text-sm font-bold ${theme.primaryText}`}>
                        {getMemberName(settlement.paidBy)}
                      </p>

                      <p className={`my-1 text-xs ${theme.secondaryText}`}>
                        Paid to {getMemberName(settlement.paidTo)}
                      </p>

                      <p className={`text-sm font-black ${theme.primaryText}`}>
                        {formatAmount(settlement.amount, settlement.currency)}
                      </p>

                      <p
                        className={`mt-2 text-[9px] font-bold ${
                          settlement.status === "PAID"
                            ? "text-[#10b981]"
                            : "text-amber-500"
                        }`}
                      >
                        {settlement.status}
                      </p>
                    </div>

                    {settlement.status === "PENDING" ? (
                      <button
                        type="button"
                        onClick={() => onMarkAsPaid(settlement._id)}
                        disabled={actionId !== null}
                        className="shrink-0 rounded-xl border border-[#10b981] px-3 py-2 text-[10px] font-bold text-[#10b981] hover:bg-[#10b981] hover:text-white disabled:opacity-50"
                      >
                        {actionId === settlement._id
                          ? "Updating..."
                          : "Mark as Paid"}
                      </button>
                    ) : (
                      <CheckCircle
                        size={19}
                        className="shrink-0 text-[#10b981]"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* EXPENSE CONTRIBUTIONS */}

          <section>
            <div className="mb-4 flex items-center gap-2">
              <Receipt size={17} className="text-[#10b981]" />

              <h3 className={`text-xs font-black ${theme.primaryText}`}>
                EXPENSE CONTRIBUTIONS
              </h3>
            </div>

            {availableExpenses.length === 0 ? (
              <p className={`text-sm ${theme.secondaryText}`}>
                No expenses available.
              </p>
            ) : (
              <div className="space-y-3">
                {availableExpenses.map((expense) => (
                  <div
                    key={expense._id}
                    className={`rounded-2xl border p-4 ${theme.surface} ${theme.border}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className={`text-sm font-bold ${theme.primaryText}`}>
                          {expense.title}
                        </p>

                        <p className={`mt-1 text-[10px] ${theme.mutedText}`}>
                          {expense.category.replace(/_/g, " ")}
                        </p>
                      </div>

                      <p className={`text-sm font-black ${theme.primaryText}`}>
                        {formatAmount(expense.amount ?? 0, expense.currency)}
                      </p>
                    </div>

                    {/* WHO PAID */}

                    <div className="mt-4">
                      <p
                        className={`mb-2 text-[10px] font-bold ${theme.mutedText}`}
                      >
                        CONTRIBUTIONS
                      </p>

                      {expense.payments?.length ? (
                        <div className="space-y-2">
                          {expense.payments.map((payment, index) => (
                            <div
                              key={`${payment.userId}-${index}`}
                              className="flex justify-between gap-3"
                            >
                              <p className={`text-xs ${theme.secondaryText}`}>
                                {getMemberName(payment.userId)}
                              </p>

                              <p
                                className={`text-xs font-bold ${theme.primaryText}`}
                              >
                                {formatAmount(payment.amount, expense.currency)}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className={`text-xs ${theme.mutedText}`}>
                          No contribution details recorded.
                        </p>
                      )}
                    </div>

                    {/* WHO SHARES THE EXPENSE */}

                    <div className={`mt-4 border-t pt-3 ${theme.border}`}>
                      <p
                        className={`mb-2 text-[10px] font-bold ${theme.mutedText}`}
                      >
                        EXPENSE SPLIT
                      </p>

                      {expense.memberShares?.length ? (
                        <div className="space-y-2">
                          {expense.memberShares.map((share, index) => (
                            <div
                              key={`${share.userId}-${index}`}
                              className="flex justify-between gap-3"
                            >
                              <p className={`text-xs ${theme.secondaryText}`}>
                                {getMemberName(share.userId)}
                              </p>

                              <p
                                className={`text-xs font-bold ${theme.primaryText}`}
                              >
                                {formatAmount(share.amount, expense.currency)}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className={`text-xs ${theme.mutedText}`}>
                          No split details recorded.
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ERRORS */}

          {(error || actionError) && (
            <div className="rounded-xl bg-red-500/10 p-3 text-xs text-red-500">
              {actionError || error}
            </div>
          )}

          <p className={`text-[10px] ${theme.mutedText}`}>
            TripNest tracks repayments. Actual money transfers must be completed
            outside the application.
          </p>
        </div>

        {/* FOOTER */}

        <div className={`border-t p-4 ${theme.border}`}>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-[#10b981] py-3 text-xs font-bold text-white hover:bg-[#059669]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetSettlementModal;
