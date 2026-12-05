import { useState } from "react";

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

import type { ChatMessage } from "../../interfaces/ai-planning.interfaces";

import type {
  PublicTransportOption,
  PublicTransportSegment,
} from "../../types/public-transport.types";

import type { CreateTripExpensePayload } from "../../types/trip-expense.types";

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

  onConfirmTransport: (payload: CreateTripExpensePayload) => Promise<unknown>;
}

interface TransportSegmentCardProps {
  segment: PublicTransportSegment;
  theme: AIConversationProps["theme"];

  tripId: string | null;
  threadId: string | null;

  onConfirmTransport: AIConversationProps["onConfirmTransport"];
}

const TransportSegmentCard = ({
  segment,
  theme,
  tripId,
  threadId,
  onConfirmTransport,
}: TransportSegmentCardProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [confirmedIndex, setConfirmedIndex] = useState<number | null>(null);
  const [skipped, setSkipped] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const handleConfirm = async () => {
    if (selectedIndex === null || !tripId || !threadId || saving) {
      return;
    }

    const selectedOption = segment.options[selectedIndex];

    if (!selectedOption) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const payload: CreateTripExpensePayload = {
        tripId,
        threadId,

        category: "PUBLIC_TRANSPORT",

        title: `${segment.from} → ${segment.to} (${selectedOption.title})`,

        amount: selectedOption.price,

        currency: "INR",

        costType:
          selectedOption.priceStatus === "LISTED" ? "LISTED" : "ESTIMATED",

        status: "AVAILABLE",

        source: selectedOption.source,

        details: {
          mode: selectedOption.mode,
          from: segment.from,
          to: segment.to,
          travelDate: segment.travelDate,
          operator: selectedOption.operator,
          departure: selectedOption.departure,
          arrival: selectedOption.arrival,
          duration: selectedOption.duration,

          // Price information
          pricePerTicket: selectedOption.pricePerTicket,
          passengerCount: selectedOption.passengerCount,
          pricePer: selectedOption.pricePer,

          priceNote: selectedOption.priceNote,
          bookingLinks: selectedOption.bookingLinks,
        },
      };

      await onConfirmTransport(payload);

      // Update the UI only after successful persistence.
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

  if (segment.status === "UNAVAILABLE" || segment.options.length === 0) {
    return (
      <p className={`mt-2 text-xs ${theme.secondaryText}`}>
        No public transportation options were found for this route.
      </p>
    );
  }

  if (skipped) {
    return (
      <p className={`mt-3 text-xs ${theme.secondaryText}`}>
        No problem! You can select your transport later.
      </p>
    );
  }

  const visibleOptions =
    confirmedIndex !== null
      ? [segment.options[confirmedIndex]]
      : segment.options;

  return (
    <div className="mt-3 space-y-3">
      {visibleOptions.map((option, index) => {
        const originalIndex = confirmedIndex !== null ? confirmedIndex : index;

        const isSelected = selectedIndex === originalIndex;
        const isConfirmed = confirmedIndex === originalIndex;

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

              {option.price !== null && (
                <div className="shrink-0 text-right">
                  {option.pricePerTicket !== null && (
                    <p className={`text-[10px] ${theme.secondaryText}`}>
                      Per ticket: ₹
                      {option.pricePerTicket.toLocaleString("en-IN")}
                    </p>
                  )}

                  <p className={`text-sm font-bold ${theme.primaryText}`}>
                    Total: ₹{option.price.toLocaleString("en-IN")}
                  </p>

                  {option.passengerCount !== null && (
                    <p className={`text-[9px] ${theme.secondaryText}`}>
                      {option.passengerCount} passengers
                    </p>
                  )}

                  <p className={`text-[9px] ${theme.secondaryText}`}>
                    {option.priceStatus === "LISTED"
                      ? "Listed fare"
                      : "Estimated fare"}
                  </p>
                </div>
              )}
            </div>

            <div
              className={`mt-3 grid grid-cols-2 gap-2 text-[10px] ${theme.secondaryText}`}
            >
              <div>
                <p className="font-medium">Departure</p>
                <p className={`mt-0.5 ${theme.primaryText}`}>
                  {option.departure ?? "Not available"}
                </p>
              </div>

              <div>
                <p className="font-medium">Arrival</p>
                <p className={`mt-0.5 ${theme.primaryText}`}>
                  {option.arrival ?? "Not available"}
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
                      : "Not specified"}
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

            {!skipped && confirmedIndex === null && (
              <button
                type="button"
                disabled={saving}
                onClick={() => setSelectedIndex(originalIndex)}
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
              disabled={saving || !tripId || !threadId}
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
            disabled={saving}
            onClick={() => setSkipped(true)}
            className={`w-full rounded-lg border border-gray-300/30 px-4 py-2 text-xs font-medium transition hover:bg-gray-500/10 ${theme.secondaryText}`}
          >
            Skip for now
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

const AIConversation = ({
  theme,
  messages = [],
  mobile = false,
  tripId,
  threadId,
  onConfirmTransport,
}: AIConversationProps) => {
  const navigate = useNavigate();

  const handleSourceClick = (postId: string) => {
    navigate(`/trip-tales/posts/${postId}`);
  };

  return (
    <div
      className={`overflow-y-auto px-4 py-5 space-y-5 ${
        mobile ? "max-h-[55vh]" : "h-[calc(100vh-64px-54px-64px)]"
      }`}
    >
      {messages.map((message) => {
        const isUser = message.role === "user";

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

                  {/* Public transportation options */}
                  {message.publicTransport && (
                    <div className="mt-4 space-y-4 pl-3">
                      {message.publicTransport.segments.map(
                        (segment, index) => (
                          <div key={`${segment.from}-${segment.to}-${index}`}>
                            <div className="flex items-center gap-2">
                              <Navigation
                                size={13}
                                className="text-[#3B82F6]"
                              />

                              <p
                                className={`text-xs font-semibold ${theme.primaryText}`}
                              >
                                {segment.from} → {segment.to}
                              </p>
                            </div>

                            {segment.travelDate && (
                              <p
                                className={`mt-1 text-[10px] ${theme.secondaryText}`}
                              >
                                Travel date: {segment.travelDate}
                              </p>
                            )}

                            <TransportSegmentCard
                              segment={segment}
                              theme={theme}
                              tripId={tripId}
                              threadId={threadId}
                              onConfirmTransport={onConfirmTransport}
                            />
                          </div>
                        ),
                      )}
                    </div>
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
    </div>
  );
};

export default AIConversation;
