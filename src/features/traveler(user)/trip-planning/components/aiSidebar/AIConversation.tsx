import { useEffect, useRef, useState } from "react";

import {
  Navigation,
  ExternalLink,
  Bus,
  Train,
  Plane,
  Check,
  Loader2,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import { useNavigate } from "react-router-dom";

import type {
  ChatMessage,
  PublicTransportMessageSegment,
} from "../../interfaces/ai-planning.interfaces";

import type {
  PublicTransportOption,
  PublicTransportSegment,
} from "../../types/public-transport.types";

import type {
  CreateTripExpensePayload,
  TripExpense,
} from "../../types/trip-expense.types";

import type { TripPlanningMode } from "../../interfaces/trip-planning.interfaces";
import type { TerminalSelectionState } from "../../types/terminals.types";

interface AIConversationProps {
  theme: {
    card: string;
    primaryText: string;
    secondaryText: string;
  };

  messages: ChatMessage[];
  mobile?: boolean;

  tripId: string | null;
  threadId: string | null;
  tripMode: TripPlanningMode | null;
  expenses: TripExpense[];

  onConfirmTransport: (payload: CreateTripExpensePayload) => Promise<unknown>;

  onSkipTransport: () => Promise<void>;

  terminalSelection: TerminalSelectionState | null;

  onSelectTransportationTerminals: (
    sourceTerminalId: string,
    destinationTerminalId: string,
  ) => Promise<void>;

  onRetryTransportationSearch: (
    sourceTerminalId: string,
    destinationTerminalId: string,
  ) => Promise<void>;
}

interface TransportSegmentCardProps {
  segment: PublicTransportSegment;
  theme: AIConversationProps["theme"];

  tripId: string | null;
  threadId: string | null;

  onConfirmTransport: AIConversationProps["onConfirmTransport"];

  onSkipTransport: AIConversationProps["onSkipTransport"];
}

/* ---------------------------------------------------------
   Transport helpers
--------------------------------------------------------- */

const getModeIcon = (mode: PublicTransportOption["mode"]) => {
  switch (mode) {
    case "BUS":
      return <Bus size={14} />;

    case "TRAIN":
      return <Train size={14} />;

    case "FLIGHT":
      return <Plane size={14} />;

    default:
      return <Navigation size={14} />;
  }
};

const formatDuration = (duration: number | null) => {
  if (duration === null) return "Duration unavailable";

  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;

  if (hours === 0) return `${minutes} min`;

  return minutes === 0 ? `${hours} hr` : `${hours} hr ${minutes} min`;
};

const formatTransportModes = (modes: string[]) => {
  return modes
    .map((mode) => {
      switch (mode) {
        case "BUS":
          return "bus";

        case "TRAIN":
          return "train";

        case "FLIGHT":
          return "flight";

        default:
          return mode.toLowerCase();
      }
    })
    .join(", ");
};

/* ---------------------------------------------------------
   Match saved transport expense with conversation context
--------------------------------------------------------- */

const getMatchingTransportExpense = (
  segment: PublicTransportMessageSegment,
  expenses: TripExpense[],
): TripExpense | undefined => {
  return expenses.find((expense) => {
    if (expense.category !== "PUBLIC_TRANSPORT") {
      return false;
    }

    const details = expense.details;

    const from = details.from;
    const to = details.to;
    const mode = details.mode;
    const travelDate = details.travelDate;

    if (
      typeof from !== "string" ||
      typeof to !== "string" ||
      typeof mode !== "string"
    ) {
      return false;
    }

    const sameRoute =
      from.trim().toLowerCase() === segment.from.trim().toLowerCase() &&
      to.trim().toLowerCase() === segment.to.trim().toLowerCase();

    const sameMode = segment.modes.some(
      (segmentMode) => segmentMode.toUpperCase() === mode.toUpperCase(),
    );

    const sameDate =
      segment.travelDate === null || travelDate === segment.travelDate;

    return sameRoute && sameMode && sameDate;
  });
};

/* ---------------------------------------------------------
   Saved transport card
--------------------------------------------------------- */

const SavedTransportCard = ({
  expense,
  theme,
}: {
  expense: TripExpense;
  theme: AIConversationProps["theme"];
}) => {
  const details = expense.details;

  const mode =
    typeof details.mode === "string" ? details.mode.toUpperCase() : "";

  const operator =
    typeof details.operator === "string" ? details.operator : null;

  const departure =
    typeof details.departure === "string" ? details.departure : null;

  const arrival = typeof details.arrival === "string" ? details.arrival : null;

  const duration =
    typeof details.duration === "number" ? details.duration : null;

  const pricePerTicket =
    expense.pricePerPassenger ??
    (typeof details.pricePerTicket === "number"
      ? details.pricePerTicket
      : null);

  const passengerCount =
    expense.passengerCount ??
    (typeof details.passengerCount === "number"
      ? details.passengerCount
      : null);

  const selectedClass =
    details.selectedClass &&
    typeof details.selectedClass === "object" &&
    "name" in details.selectedClass &&
    typeof details.selectedClass.name === "string"
      ? details.selectedClass.name
      : null;

  const priceNote =
    typeof details.priceNote === "string" ? details.priceNote : null;

  const bookingLinks = Array.isArray(details.bookingLinks)
    ? details.bookingLinks.filter(
        (link): link is string => typeof link === "string",
      )
    : [];

  const pricePer = details.pricePer;

  //FORMAT TIME
  const formatIndianDateTime = (dateTime: string | null): string => {
    if (!dateTime) {
      return "Not available";
    }

    const date = new Date(dateTime);

    if (isNaN(date.getTime())) {
      return "Not available";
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

  return (
    <div
      className={`mt-3 rounded-lg border border-green-500/30 p-3 ${theme.card}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
            {mode === "BUS" ? (
              <Bus size={14} />
            ) : mode === "TRAIN" ? (
              <Train size={14} />
            ) : mode === "FLIGHT" ? (
              <Plane size={14} />
            ) : (
              <Navigation size={14} />
            )}
          </div>

          <div className="min-w-0">
            <p className={`text-xs font-semibold ${theme.primaryText}`}>
              {expense.title}
            </p>

            {operator && (
              <p className={`mt-0.5 text-[10px] ${theme.secondaryText}`}>
                {operator}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-md bg-green-500/10 px-2 py-1 text-[9px] font-semibold text-green-600">
          <Check size={12} />
          Saved to Ledger
        </div>
      </div>

      {selectedClass && (
        <p className={`mt-2 text-xs font-medium ${theme.primaryText}`}>
          Travel class: {selectedClass}
        </p>
      )}

      <div
        className={`mt-3 grid grid-cols-2 gap-2 text-[10px] ${theme.secondaryText}`}
      >
        <div>
          <p className="font-medium">Departure</p>
          <p className={`mt-0.5 ${theme.primaryText}`}>
            {formatIndianDateTime(departure)}
          </p>
        </div>

        <div>
          <p className="font-medium">Arrival</p>
          <p className={`mt-0.5 ${theme.primaryText}`}>
            {formatIndianDateTime(arrival)}
          </p>
        </div>

        <div>
          <p className="font-medium">Duration</p>
          <p className={`mt-0.5 ${theme.primaryText}`}>
            {formatDuration(duration)}
          </p>
        </div>

        <div>
          <p className="font-medium">Fare type</p>
          <p className={`mt-0.5 ${theme.primaryText}`}>
            {pricePer === "total"
              ? "Total for passengers"
              : pricePer === "vehicle"
                ? "Per vehicle"
                : "Not specified"}
          </p>
        </div>
      </div>

      {priceNote && (
        <p className={`mt-2 text-[10px] ${theme.secondaryText}`}>{priceNote}</p>
      )}

      <div className="mt-3 space-y-1 border-t border-gray-200/20 pt-3">
        {pricePerTicket !== null && (
          <p className={`text-xs ${theme.secondaryText}`}>
            Fare per passenger: ₹{pricePerTicket.toLocaleString("en-IN")}
          </p>
        )}

        {passengerCount !== null && (
          <p className={`text-xs ${theme.secondaryText}`}>
            Passengers: {passengerCount}
          </p>
        )}

        <p className={`text-sm font-bold ${theme.primaryText}`}>
          Total:{" "}
          {expense.amount !== null
            ? `₹${expense.amount.toLocaleString("en-IN")}`
            : "Amount unavailable"}
        </p>
      </div>

      {bookingLinks.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 border-t border-gray-200/20 pt-3">
          {bookingLinks.map((link, index) => (
            <a
              key={`${link}-${index}`}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-[#3B82F6] px-2.5 py-1.5 text-[10px] font-medium text-white transition hover:bg-blue-600"
            >
              Book / View
              <ExternalLink size={10} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------------------------------------------------------
   Transport option selection card
--------------------------------------------------------- */

const TransportSegmentCard = ({
  segment,
  theme,
  tripId,
  threadId,
  onConfirmTransport,
  onSkipTransport,
}: TransportSegmentCardProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [confirmedIndex, setConfirmedIndex] = useState<number | null>(null);

  // Store the selected class separately for each transportation option.
  const [selectedClasses, setSelectedClasses] = useState<
    Record<number, string>
  >({});

  const [saving, setSaving] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* Confirm selected transport option */

  const handleConfirm = async () => {
    console.log("HANDLE CONFIRM FUNCTION CALLED");

    if (selectedIndex === null || !tripId || !threadId || saving || skipping) {
      console.log("CONFIRMATION BLOCKED:", {
        selectedIndex,
        tripId,
        threadId,
        saving,
        skipping,
      });
      return;
    }

    if (selectedIndex === null || !tripId || !threadId || saving || skipping) {
      return;
    }

    const selectedOption = segment.options[selectedIndex];

    if (!selectedOption) {
      return;
    }

    const selectedClassName = selectedClasses[selectedIndex] ?? "";
    const selectedClass = selectedOption.classes.find(
      (item) => item.name === selectedClassName,
    );

    // A class must be selected when the provider supplies class-wise fares.
    if (selectedOption.classes.length > 0 && !selectedClass) {
      setError("Please select a travel class before confirming.");
      return;
    }

    const selectedPrice =
      selectedClass?.price ??
      selectedOption.pricePerTicket ??
      selectedOption.price;

    const selectedPricePerPassenger =
      selectedClass?.price ?? selectedOption.pricePerTicket;

    setSaving(true);
    setError(null);

    try {
      const payload: CreateTripExpensePayload = {
        tripId,
        threadId,

        category: "PUBLIC_TRANSPORT",

        title: `${segment.from} → ${segment.to} (${selectedOption.title}${
          selectedClass ? ` - ${selectedClass.name}` : ""
        })`,

        amount: selectedPrice,

        currency: "INR",

        costType:
          selectedOption.priceStatus === "LISTED" ? "LISTED" : "ESTIMATED",

        status: "AVAILABLE",

        source: selectedOption.source,

        pricePerPassenger: selectedPricePerPassenger,
        passengerCount: selectedPricePerPassenger !== null ? 1 : null,

        details: {
          mode: selectedOption.mode,
          plannedFrom: segment.plannedFrom,
          plannedTo: segment.plannedTo,
          from: segment.from,
          to: segment.to,
          travelDate: segment.travelDate,
          operator: selectedOption.operator,
          departure: selectedOption.departure,
          arrival: selectedOption.arrival,
          duration: selectedOption.duration,

          // Save the selected class and its fare for the Ledger.
          selectedClass: selectedClass
            ? {
                name: selectedClass.name,
                price: selectedClass.price,
              }
            : null,

          pricePerTicket: selectedPricePerPassenger,
          pricePer: selectedOption.pricePer,

          priceNote: selectedOption.priceNote,
          bookingLinks: selectedOption.bookingLinks,
        },
      };

      await onConfirmTransport(payload);

      // Show confirmation only after successful database persistence.
      setConfirmedIndex(selectedIndex);
    } catch (error) {
      console.error("Failed to save public transport expense:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to save your transport selection. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  /* Skip public transportation and continue trip planning */

  const handleSkip = async () => {
    if (skipping || saving || !threadId) {
      return;
    }

    setSkipping(true);
    setError(null);

    try {
      await onSkipTransport();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to skip public transportation. Please try again.",
      );
    } finally {
      setSkipping(false);
    }
  };

  if (segment.status === "UNAVAILABLE" || segment.options.length === 0) {
    return (
      <p className={`mt-2 text-xs ${theme.secondaryText}`}>
        No public transportation options were found for this route.
      </p>
    );
  }

  const visibleOptions =
    confirmedIndex !== null
      ? [segment.options[confirmedIndex]]
      : segment.options;

  //FORMAT TIME
  const formatIndianDateTime = (dateTime: string | null): string => {
    if (!dateTime) {
      return "Not available";
    }

    const date = new Date(dateTime);

    if (isNaN(date.getTime())) {
      return "Not available";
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

  return (
    <div className="mt-3 space-y-3">
      {visibleOptions.map((option, index) => {
        const originalIndex = confirmedIndex !== null ? confirmedIndex : index;

        const isSelected = selectedIndex === originalIndex;
        const isConfirmed = confirmedIndex === originalIndex;

        const selectedClassName = selectedClasses[originalIndex] ?? "";
        const selectedClass = option.classes.find(
          (item) => item.name === selectedClassName,
        );

        const displayedPrice =
          selectedClass?.price ??
          (option.classes.length === 0 ? option.pricePerTicket : null);

        return (
          <div
            key={`${option.mode}-${option.title}-${originalIndex}`}
            className={`rounded-lg border p-3 transition ${
              isSelected
                ? "border-[#3B82F6] ring-1 ring-[#3B82F6]"
                : "border-gray-200/30"
            } ${theme.card}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6]">
                  {getModeIcon(option.mode)}
                </div>

                <div className="min-w-0">
                  <p className={`text-xs font-semibold ${theme.primaryText}`}>
                    {option.title}
                  </p>

                  {option.operator && (
                    <p className={`mt-0.5 text-[10px] ${theme.secondaryText}`}>
                      {option.operator}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 text-right">
                {displayedPrice !== null && (
                  <p className={`text-xs font-bold ${theme.primaryText}`}>
                    Per ticket: ₹{displayedPrice.toLocaleString("en-IN")}
                  </p>
                )}

                {option.classes.length > 0 && !selectedClass && (
                  <p className={`text-[9px] ${theme.secondaryText}`}>
                    Select a class to view its fare
                  </p>
                )}

                {option.price !== null && (
                  <p className={`text-[9px] ${theme.secondaryText}`}>
                    {option.priceStatus === "LISTED"
                      ? "Listed fare"
                      : "Estimated fare"}
                  </p>
                )}
              </div>
            </div>

            {/* Travel class selection */}
            {option.classes.length > 0 && (
              <div className="mt-3">
                <label
                  htmlFor={`travel-class-${originalIndex}`}
                  className={`mb-1.5 block text-xs font-medium ${theme.primaryText}`}
                >
                  Select travel class
                </label>

                <select
                  id={`travel-class-${originalIndex}`}
                  value={selectedClassName}
                  onChange={(event) =>
                    setSelectedClasses((previous) => ({
                      ...previous,
                      [originalIndex]: event.target.value,
                    }))
                  }
                  disabled={saving || skipping || confirmedIndex !== null}
                  className={`w-full rounded-lg border border-gray-300/30 bg-transparent p-2.5 text-xs outline-none focus:border-[#3B82F6] ${theme.primaryText}`}
                >
                  <option value="">Choose a class</option>

                  {option.classes.map((travelClass) => (
                    <option key={travelClass.name} value={travelClass.name}>
                      {travelClass.name} — ₹
                      {travelClass.price.toLocaleString("en-IN")}
                    </option>
                  ))}
                </select>

                {selectedClass && (
                  <p
                    className={`mt-1.5 text-xs font-semibold ${theme.primaryText}`}
                  >
                    Selected fare: ₹
                    {selectedClass.price.toLocaleString("en-IN")}
                  </p>
                )}
              </div>
            )}

            <div
              className={`mt-3 grid grid-cols-2 gap-2 text-[10px] ${theme.secondaryText}`}
            >
              <div>
                <p className="font-medium">Departure</p>
                <p className={`mt-0.5 ${theme.primaryText}`}>
                  {formatIndianDateTime(option.departure) ?? "Not available"}
                </p>
              </div>

              <div>
                <p className="font-medium">Arrival</p>
                <p className={`mt-0.5 ${theme.primaryText}`}>
                  {formatIndianDateTime(option.arrival) ?? "Not available"}
                </p>
              </div>

              <div>
                <p className="font-medium">Duration</p>
                <p className={`mt-0.5 ${theme.primaryText}`}>
                  {formatDuration(option.duration)}
                </p>
              </div>

              <div>
                <p className="font-medium">Fare type</p>
                <p className={`mt-0.5 ${theme.primaryText}`}>
                  {option.pricePer === "total"
                    ? "Total for passengers"
                    : option.pricePer === "vehicle"
                      ? "Per vehicle"
                      : "Per passenger"}
                </p>
              </div>
            </div>

            {option.priceNote && (
              <p className={`mt-2 text-[10px] ${theme.secondaryText}`}>
                {option.priceNote}
              </p>
            )}

            {option.bookingLinks.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2 border-t border-gray-200/20 pt-3">
                {option.bookingLinks.map((link, linkIndex) => (
                  <a
                    key={`${link}-${linkIndex}`}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-[#3B82F6] px-2.5 py-1.5 text-[10px] font-medium text-white transition hover:bg-blue-600"
                  >
                    Book / View
                    <ExternalLink size={10} />
                  </a>
                ))}
              </div>
            )}

            {confirmedIndex === null && (
              <button
                type="button"
                disabled={saving || skipping}
                onClick={() => {
                  setSelectedIndex(originalIndex);
                  setError(null);
                }}
                className={`mt-3 w-full rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  isSelected
                    ? "border-[#3B82F6] bg-[#3B82F6]/10 text-[#3B82F6]"
                    : "border-gray-300/30 text-[#3B82F6] hover:bg-[#3B82F6]/10"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                {isSelected ? "Selected" : "Select"}
              </button>
            )}

            {isConfirmed && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-2 text-xs font-medium text-green-600">
                <Check size={14} />
                Saved to Ledger
              </div>
            )}
          </div>
        );
      })}

      {confirmedIndex === null && (
        <div className="space-y-2">
          {selectedIndex !== null && (
            <button
              type="button"
              disabled={
                saving ||
                skipping ||
                !tripId ||
                !threadId ||
                (segment.options[selectedIndex]?.classes.length > 0 &&
                  !selectedClasses[selectedIndex])
              }
              onClick={handleConfirm}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Saving...
                </>
              ) : (
                "Confirm Selection"
              )}
            </button>
          )}

          <button
            type="button"
            disabled={saving || skipping || !threadId}
            onClick={handleSkip}
            className={`flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300/30 px-4 py-2 text-xs font-medium transition hover:bg-gray-500/10 disabled:cursor-not-allowed disabled:opacity-50 ${theme.secondaryText}`}
          >
            {skipping ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Continuing...
              </>
            ) : (
              "Skip for now"
            )}
          </button>
        </div>
      )}

      {error && (
        <p className="rounded-lg bg-red-500/10 p-2 text-xs text-red-500">
          {error}
        </p>
      )}

      {confirmedIndex !== null && (
        <p className={`text-[10px] ${theme.secondaryText}`}>
          Your transport selection has been saved to your trip expenses.
        </p>
      )}

      <p className={`text-[9px] ${theme.secondaryText}`}>
        Fares and availability are subject to change. Please verify the details
        with the booking provider.
      </p>
    </div>
  );
};

/* ---------------------------------------------------------
   Main AI conversation
--------------------------------------------------------- */

const AIConversation = ({
  theme,
  messages = [],
  mobile = false,
  tripId,
  threadId,
  expenses = [],
  onConfirmTransport,
  onSkipTransport,
  onSelectTransportationTerminals,
  onRetryTransportationSearch,
  terminalSelection,
}: AIConversationProps) => {
  const navigate = useNavigate();

  const conversationRef = useRef<HTMLDivElement>(null);
  const previousMessageCountRef = useRef(messages.length);

  // Terminal selection states
  const [selectedSourceTerminal, setSelectedSourceTerminal] = useState("");
  const [selectedDestinationTerminal, setSelectedDestinationTerminal] =
    useState("");
  const [selectingTerminals, setSelectingTerminals] = useState(false);
  const [terminalSelectionError, setTerminalSelectionError] = useState<
    string | null
  >(null);

  // Reset selections when a new set of terminal options is received.
  const sourceTerminalKey = terminalSelection?.source.terminals
    .map((terminal) => terminal.googlePlaceId)
    .join(",");

  const destinationTerminalKey = terminalSelection?.destination.terminals
    .map((terminal) => terminal.googlePlaceId)
    .join(",");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedSourceTerminal(
      terminalSelection?.source.selectedTerminal?.googlePlaceId ?? "",
    );

    setSelectedDestinationTerminal(
      terminalSelection?.destination.selectedTerminal?.googlePlaceId ?? "",
    );

    setTerminalSelectionError(null);
  }, [
    sourceTerminalKey,
    destinationTerminalKey,
    terminalSelection?.source.selectedTerminal?.googlePlaceId,
    terminalSelection?.destination.selectedTerminal?.googlePlaceId,
  ]);

  // Automatically scroll to the latest message.
  useEffect(() => {
    const container = conversationRef.current;

    if (!container) return;

    const isNewMessage = messages.length > previousMessageCountRef.current;

    previousMessageCountRef.current = messages.length;

    const animationFrame = requestAnimationFrame(() => {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: isNewMessage ? "smooth" : "auto",
      });
    });

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [messages, terminalSelection]);

  const handleSourceClick = (postId: string) => {
    navigate(`/trip-tales/posts/${postId}`);
  };

  // Submit the selected terminals to the backend.
  const handleTerminalSelection = async () => {
    if (!selectedSourceTerminal || !selectedDestinationTerminal) {
      return;
    }

    try {
      setSelectingTerminals(true);
      setTerminalSelectionError(null);

      if (terminalSelection?.status === "COMPLETED") {
        await onRetryTransportationSearch(
          selectedSourceTerminal,
          selectedDestinationTerminal,
        );
      } else {
        await onSelectTransportationTerminals(
          selectedSourceTerminal,
          selectedDestinationTerminal,
        );
      }
    } catch (error) {
      setTerminalSelectionError(
        error instanceof Error
          ? error.message
          : "Transportation search failed. Please try again.",
      );
    } finally {
      setSelectingTerminals(false);
    }
  };

  const getTerminalTypeLabel = (type: string) => {
    switch (type) {
      case "AIRPORT":
        return "Airport";
      case "RAILWAY_STATION":
        return "Railway Station";
      case "BUS_STATION":
        return "Bus Station";
      default:
        return type;
    }
  };

  return (
    <div
      ref={conversationRef}
      className={`overflow-y-auto px-4 py-5 space-y-5 ${
        mobile ? "max-h-[55vh]" : "h-[calc(100vh-64px-54px-64px)]"
      }`}
    >
      {messages.map((message, messageIndex) => {
        const isUser = message.role === "user";

        // Check whether the user has sent another message
        // after this transportation message.
        const hasLaterUserMessage = messages
          .slice(messageIndex + 1)
          .some((item) => item.role === "user");

        return (
          <div
            key={message.id}
            className={isUser ? "flex flex-col items-end" : "flex gap-3"}
          >
            {isUser ? (
              <div
                className={`max-w-[205px] rounded-xl rounded-tr-sm px-3 py-2.5 ${theme.card}`}
              >
                <p className={`text-xs leading-relaxed ${theme.primaryText}`}>
                  {message.content}
                </p>
              </div>
            ) : (
              <>
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]">
                  <Navigation size={14} className="text-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="border-l-2 border-[#3B82F6] pl-3">
                    <div
                      className={`text-xs leading-relaxed ${theme.secondaryText}`}
                    >
                      <ReactMarkdown
                        components={{
                          strong: ({ children }) => (
                            <strong className="font-bold">{children}</strong>
                          ),

                          em: ({ children }) => <em>{children}</em>,

                          ul: ({ children }) => (
                            <ul className="my-2 list-disc space-y-1 pl-4">
                              {children}
                            </ul>
                          ),

                          ol: ({ children }) => (
                            <ol className="my-2 list-decimal space-y-1 pl-4">
                              {children}
                            </ol>
                          ),

                          li: ({ children }) => (
                            <li className="pl-1">{children}</li>
                          ),

                          p: ({ children }) => (
                            <p className="mb-2 last:mb-0">{children}</p>
                          ),
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  </div>

                  {/* Previously displayed transport options after refresh */}

                  {(!message.publicTransport || hasLaterUserMessage) &&
                    message.publicTransportContext?.segments.map(
                      (segment, index) => {
                        const savedExpense = getMatchingTransportExpense(
                          segment,
                          expenses,
                        );

                        return (
                          <div
                            key={`${segment.from}-${segment.to}-${index}`}
                            className="mt-4 pl-3"
                          >
                            {savedExpense ? (
                              <SavedTransportCard
                                expense={savedExpense}
                                theme={theme}
                              />
                            ) : (
                              <div
                                className={`rounded-lg border border-gray-200/20 p-3 ${theme.card}`}
                              >
                                <div className="flex items-center gap-2">
                                  <Navigation
                                    size={13}
                                    className="text-[#3B82F6]"
                                  />

                                  <p
                                    className={`text-xs font-semibold ${theme.primaryText}`}
                                  >
                                    {formatTransportModes(segment.modes)}{" "}
                                    transportation
                                  </p>
                                </div>

                                <p
                                  className={`mt-2 text-xs ${theme.secondaryText}`}
                                >
                                  {segment.from} → {segment.to}
                                </p>

                                {segment.travelDate && (
                                  <p
                                    className={`mt-1 text-[10px] ${theme.secondaryText}`}
                                  >
                                    Travel date: {segment.travelDate}
                                  </p>
                                )}

                                <p
                                  className={`mt-2 text-[10px] ${theme.secondaryText}`}
                                >
                                  Transportation options were displayed here.
                                  You can search for them again whenever you
                                  need.
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      },
                    )}

                  {/* RAG sources */}

                  {message.ragSources && message.ragSources.length > 0 && (
                    <div className="mt-3 space-y-2 pl-3">
                      <p
                        className={`text-[10px] font-semibold ${theme.primaryText}`}
                      >
                        Sources
                      </p>

                      {message.ragSources.map((source) => (
                        <button
                          key={source.postId}
                          type="button"
                          onClick={() => handleSourceClick(source.postId)}
                          className={`block w-full cursor-pointer rounded-lg border p-2 text-left transition hover:border-[#3B82F6] hover:shadow-sm ${theme.card}`}
                        >
                          <p
                            className={`text-[10px] font-semibold ${theme.primaryText}`}
                          >
                            {source.title}
                          </p>

                          <p
                            className={`mt-0.5 text-[9px] ${theme.secondaryText}`}
                          >
                            {source.destination}
                          </p>

                          {source.media.length > 0 && (
                            <div className="mt-2 flex gap-1.5 overflow-x-auto">
                              {source.media.map((media, index) => (
                                <div
                                  key={`${media.url}-${index}`}
                                  className="h-12 w-12 shrink-0 overflow-hidden rounded-md"
                                >
                                  {media.type === "image" ? (
                                    <img
                                      src={media.url}
                                      alt={source.title}
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <video
                                      src={media.url}
                                      className="h-full w-full object-cover"
                                      muted
                                    />
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        );
      })}

      {/* Transportation terminal selection */}

      {(terminalSelection?.status === "PENDING" ||
        terminalSelection?.status === "COMPLETED") && (
        <div className="flex gap-3">
          <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]">
            <Navigation size={14} className="text-white" />
          </div>

          <div className="min-w-0 flex-1">
            <div
              className={`rounded-xl border border-[#3B82F6]/30 p-4 ${theme.card}`}
            >
              <h3 className={`text-sm font-semibold ${theme.primaryText}`}>
                Select your terminals
              </h3>

              <p className={`mt-1 text-xs ${theme.secondaryText}`}>
                Choose the departure and arrival terminals to continue your
                transportation search.
              </p>

              {/* Source terminal */}

              <div className="mt-4">
                <label
                  htmlFor="source-terminal"
                  className={`mb-1.5 block text-xs font-medium ${theme.primaryText}`}
                >
                  Departure terminal
                </label>

                <select
                  id="source-terminal"
                  value={selectedSourceTerminal}
                  onChange={(event) =>
                    setSelectedSourceTerminal(event.target.value)
                  }
                  disabled={selectingTerminals}
                  className={`w-full rounded-lg border border-gray-300/30 bg-transparent p-2.5 text-xs outline-none focus:border-[#3B82F6] ${theme.primaryText}`}
                >
                  <option value="">Select departure terminal</option>

                  {terminalSelection.source.terminals.map((terminal) => (
                    <option
                      key={terminal.googlePlaceId}
                      value={terminal.googlePlaceId}
                    >
                      {terminal.name} — {terminal.city}
                    </option>
                  ))}
                </select>

                {selectedSourceTerminal && (
                  <p className={`mt-1 text-[10px] ${theme.secondaryText}`}>
                    {(() => {
                      const terminal = terminalSelection.source.terminals.find(
                        (item) => item.googlePlaceId === selectedSourceTerminal,
                      );

                      return terminal
                        ? `${getTerminalTypeLabel(terminal.type)}${
                            terminal.address ? ` · ${terminal.address}` : ""
                          }`
                        : "";
                    })()}
                  </p>
                )}
              </div>

              {/* Destination terminal */}

              <div className="mt-3">
                <label
                  htmlFor="destination-terminal"
                  className={`mb-1.5 block text-xs font-medium ${theme.primaryText}`}
                >
                  Arrival terminal
                </label>

                <select
                  id="destination-terminal"
                  value={selectedDestinationTerminal}
                  onChange={(event) =>
                    setSelectedDestinationTerminal(event.target.value)
                  }
                  disabled={selectingTerminals}
                  className={`w-full rounded-lg border border-gray-300/30 bg-transparent p-2.5 text-xs outline-none focus:border-[#3B82F6] ${theme.primaryText}`}
                >
                  <option value="">Select arrival terminal</option>

                  {terminalSelection.destination.terminals.map((terminal) => (
                    <option
                      key={terminal.googlePlaceId}
                      value={terminal.googlePlaceId}
                    >
                      {terminal.name} — {terminal.city}
                    </option>
                  ))}
                </select>

                {selectedDestinationTerminal && (
                  <p className={`mt-1 text-[10px] ${theme.secondaryText}`}>
                    {(() => {
                      const terminal =
                        terminalSelection.destination.terminals.find(
                          (item) =>
                            item.googlePlaceId === selectedDestinationTerminal,
                        );

                      return terminal
                        ? `${getTerminalTypeLabel(terminal.type)}${
                            terminal.address ? ` · ${terminal.address}` : ""
                          }`
                        : "";
                    })()}
                  </p>
                )}
              </div>

              {/* Error message */}

              {terminalSelectionError && (
                <p className="mt-3 text-xs text-red-500">
                  {terminalSelectionError}
                </p>
              )}

              {/* Submit button */}

              <button
                type="button"
                onClick={handleTerminalSelection}
                disabled={
                  !selectedSourceTerminal ||
                  !selectedDestinationTerminal ||
                  selectingTerminals
                }
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {selectingTerminals ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Searching transportation...
                  </>
                ) : terminalSelection.status === "COMPLETED" ? (
                  "Retry Transportation Search"
                ) : (
                  "Continue"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Current public transportation options */}

      {messages.map((message, messageIndex) => {
        const hasLaterUserMessage = messages
          .slice(messageIndex + 1)
          .some((item) => item.role === "user");

        if (!message.publicTransport || hasLaterUserMessage) {
          return null;
        }

        return (
          <div key={`transport-${message.id}`} className="ml-10 space-y-4">
            {message.publicTransport.segments.map((segment, index) => (
              <div key={`${segment.from}-${segment.to}-${index}`}>
                <div className="flex items-center gap-2">
                  <Navigation size={13} className="text-[#3B82F6]" />

                  <p className={`text-xs font-semibold ${theme.primaryText}`}>
                    {segment.from} → {segment.to}
                  </p>
                </div>

                {segment.travelDate && (
                  <p className={`mt-1 text-[10px] ${theme.secondaryText}`}>
                    Travel date: {segment.travelDate}
                  </p>
                )}

                <TransportSegmentCard
                  segment={segment}
                  theme={theme}
                  tripId={tripId}
                  threadId={threadId}
                  onConfirmTransport={onConfirmTransport}
                  onSkipTransport={onSkipTransport}
                />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default AIConversation;
