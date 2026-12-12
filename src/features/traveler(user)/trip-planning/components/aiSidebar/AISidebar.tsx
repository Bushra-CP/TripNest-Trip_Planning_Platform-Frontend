import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import { MoreHorizontal, Navigation } from "lucide-react";

import type { AppDispatch } from "@/app/store";

import AIConversation from "./AIConversation";
import AIInput from "./AIInput";

import { useAIPlanning } from "../../hooks/useAIPlanning";
import { useTripExpense } from "../../hooks/useTripExpense";

import { getTripExpensesThunk } from "../../redux/trip-expense/trip-expense.thunk";

interface AIContentProps {
  theme: {
    page: string;
    surface: string;
    surfaceSecondary: string;
    card: string;
    border: string;
    divider: string;
    primaryText: string;
    secondaryText: string;
    mutedText: string;
    input: string;
    secondaryButton: string;
    iconButton: string;
  };

  isDarkMode: boolean;
  mobile?: boolean;
}

const AISidebar = ({ theme, mobile = false }: AIContentProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    messages,
    loading,
    handleSend,
    handleSkipPublicTransport,
    handleSelectTransportationTerminals,
    handleRetryTransportationSearch,
    terminalSelection,
    tripId,
    threadId,
    tripMode,
  } = useAIPlanning();

  const { addExpense, expenses } = useTripExpense();

  const [showTerminalSelection, setShowTerminalSelection] = useState(true);

  // Prevent fetching the same trip expenses repeatedly.
  const fetchedTripRef = useRef<string | null>(null);

  useEffect(() => {
    if (!tripId || !threadId) {
      return;
    }

    const fetchKey = `${tripId}-${threadId}`;

    if (fetchedTripRef.current === fetchKey) {
      return;
    }

    fetchedTripRef.current = fetchKey;

    const fetchExpenses = async () => {
      try {
        await dispatch(
          getTripExpensesThunk({
            tripId,
            threadId,
          }),
        ).unwrap();

        console.log("Trip expenses restored successfully.");
      } catch (error) {
        console.error("Failed to restore trip expenses:", error);

        // Allow another attempt if the request fails.
        fetchedTripRef.current = null;
      }
    };

    fetchExpenses();
  }, [tripId, threadId, dispatch]);

  useEffect(() => {
    if (
      terminalSelection?.status === "PENDING" ||
      terminalSelection?.status === "COMPLETED"
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowTerminalSelection(true);
    }
  }, [terminalSelection]);

  const handleSendMessage = (message: string) => {
    setShowTerminalSelection(false);
    return handleSend(message);
  };

  const handleConfirmTransport = async (
    payload: Parameters<typeof addExpense>[0],
  ) => {
    await addExpense(payload);
    setShowTerminalSelection(false);
  };

  const handleSkipTransport = async () => {
    await handleSkipPublicTransport();
    setShowTerminalSelection(false);
  };

  return (
    <div className="flex min-h-0 flex-col">
      {!mobile && (
        <div
          className={`flex h-[54px] items-center justify-between border-b px-4 ${theme.divider}`}
        >
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/10">
              <Navigation size={15} className="text-[#60A5FA]" />
            </div>

            <span className={`text-xs font-bold ${theme.primaryText}`}>
              AI Assistant
            </span>
          </div>

          <button
            type="button"
            className={theme.iconButton}
            aria-label="AI assistant options"
          >
            <MoreHorizontal size={18} />
          </button>
        </div>
      )}

      <AIConversation
        theme={theme}
        messages={messages}
        mobile={mobile}
        tripId={tripId}
        threadId={threadId}
        expenses={expenses}
        tripMode={tripMode}
        onConfirmTransport={handleConfirmTransport}
        onSkipTransport={handleSkipTransport}
        onSelectTransportationTerminals={handleSelectTransportationTerminals}
        onRetryTransportationSearch={handleRetryTransportationSearch}
        terminalSelection={showTerminalSelection ? terminalSelection : null}
      />

      {loading && (
        <div className={`px-4 pb-2 text-[9px] ${theme.mutedText}`}>
          AI is typing...
        </div>
      )}

      <AIInput theme={theme} onSend={handleSendMessage} disabled={loading} />
    </div>
  );
};

export default AISidebar;
