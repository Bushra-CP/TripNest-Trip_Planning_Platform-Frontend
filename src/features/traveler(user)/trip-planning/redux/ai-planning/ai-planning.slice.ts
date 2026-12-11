import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { ChatMessage } from "../../interfaces/ai-planning.interfaces";
import type { TripRequirements } from "../../interfaces/trip.interfaces";
import type { RoutePlanningResult } from "../../interfaces/route.interfaces";

import {
  restorePlanningStateThunk,
  retryTransportationSearchThunk,
  selectTransportationTerminalsThunk,
  sendMessageThunk,
  skipPublicTransportThunk,
} from "./ai-planning.thunk";
import type { GeneratedItinerary } from "../../types/itinerary.types";
import type { PublicTransportResponse } from "../../types/public-transport.types";
import type { TerminalSelectionState } from "../../types/terminals.types";

const defaultAIMessage: ChatMessage = {
  id: crypto.randomUUID(),
  role: "assistant",
  content:
    "Hi! 👋 I'm your AI Trip Planner. Tell me where you'd like to travel, and I'll help you plan your trip.",
};

interface AIPlanningState {
  messages: ChatMessage[];
  loading: boolean;

  threadId: string | null;

  tripId: string | null;

  tripRequirements: TripRequirements | null;
  missingFields: string[];

  isComplete: boolean;
  canGenerateDraft: boolean;
  routeChanged: boolean;

  route: RoutePlanningResult | null;

  terminalSelection: TerminalSelectionState | null;

  publicTransport: PublicTransportResponse | null;

  generatedItinerary: GeneratedItinerary | null;

  error: string | null;
}

const initialState: AIPlanningState = {
  messages: [defaultAIMessage],

  loading: false,

  threadId: null,
  tripId: null,

  tripRequirements: null,
  missingFields: [],

  isComplete: false,
  canGenerateDraft: false,
  routeChanged: false,

  route: null,

  terminalSelection: null,

  publicTransport: null,

  generatedItinerary: null,

  error: null,
};

const aiPlanningSlice = createSlice({
  name: "aiPlanning",

  initialState,

  reducers: {
    setConversationHistory: (state, action: PayloadAction<ChatMessage[]>) => {
      state.messages = [defaultAIMessage, ...action.payload];
    },

    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.messages.push(action.payload);
    },

    setMessages: (state, action: PayloadAction<ChatMessage[]>) => {
      state.messages = action.payload;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setThreadId: (state, action: PayloadAction<string>) => {
      state.threadId = action.payload;
    },

    clearAIPlanning: () => {
      return initialState;
    },
  },

  extraReducers: (builder) => {
    builder

      //sendMessageThunk
      .addCase(sendMessageThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(sendMessageThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.error = null;

        state.threadId = action.payload.threadId;

        state.tripId = action.payload.tripId;

        state.tripRequirements = action.payload.requirements;

        state.missingFields = action.payload.missingFields;

        state.isComplete = action.payload.isComplete;

        state.canGenerateDraft = action.payload.canGenerateDraft;

        state.routeChanged = action.payload.routeChanged;

        state.route = action.payload.route;

        state.terminalSelection = action.payload.terminalSelection ?? null;

        state.publicTransport = action.payload.publicTransport;

        state.generatedItinerary = action.payload.generatedItinerary;
      })

      .addCase(sendMessageThunk.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload ?? "Failed to send message to AI assistant";
      })

      //restorePlanningStateThunk
      .addCase(restorePlanningStateThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(restorePlanningStateThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.threadId = action.payload.threadId;

        state.tripId = action.payload.tripId;

        const conversationHistory = action.payload.conversationHistory ?? [];

        state.messages = [defaultAIMessage, ...conversationHistory];

        state.tripRequirements = action.payload.requirements;

        state.missingFields = action.payload.missingFields;

        state.isComplete = action.payload.isComplete;

        state.canGenerateDraft = action.payload.canGenerateDraft;

        state.routeChanged = action.payload.routeChanged;

        state.route = action.payload.route;

        state.terminalSelection = action.payload.terminalSelection ?? null;

        state.publicTransport = action.payload.publicTransport ?? null;

        state.generatedItinerary = action.payload.generatedItinerary ?? null;
      })

      .addCase(restorePlanningStateThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload ?? "Failed to restore trip planning state";
      })

      //skipPublicTransportThunk
      .addCase(skipPublicTransportThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(skipPublicTransportThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.threadId = action.payload.threadId;

        state.messages = [
          defaultAIMessage,
          ...action.payload.conversationHistory,
        ];

        state.error = null;
      })

      .addCase(skipPublicTransportThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to skip public transportation";
      })

      //selectTransportationTerminalsThunk
      .addCase(selectTransportationTerminalsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        selectTransportationTerminalsThunk.fulfilled,
        (state, action) => {
          state.loading = false;
          state.error = null;

          state.threadId = action.payload.threadId;
          state.tripId = action.payload.tripId;

          const conversationMessages = action.payload.conversationHistory ?? [];

          const lastAssistantMessageIndex = conversationMessages
            .map((message) => message.role)
            .lastIndexOf("assistant");

          state.messages = [
            defaultAIMessage,
            ...conversationMessages.map((message, index) => {
              if (
                index === lastAssistantMessageIndex &&
                action.payload.publicTransport
              ) {
                return {
                  ...message,
                  publicTransport: action.payload.publicTransport,
                };
              }

              return message;
            }),
          ];

          state.tripRequirements = action.payload.requirements;
          state.missingFields = action.payload.missingFields;
          state.isComplete = action.payload.isComplete;
          state.canGenerateDraft = action.payload.canGenerateDraft;

          state.routeChanged = action.payload.routeChanged;
          state.route = action.payload.route;

          state.terminalSelection = action.payload.terminalSelection ?? null;

          state.publicTransport = action.payload.publicTransport;

          state.generatedItinerary = action.payload.generatedItinerary;
        },
      )

      .addCase(selectTransportationTerminalsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Failed to select transportation terminals";
      })

      //retryTransportationSearchThunk
      .addCase(retryTransportationSearchThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(retryTransportationSearchThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.threadId = action.payload.threadId;
        state.tripId = action.payload.tripId;

        const conversationMessages = action.payload.conversationHistory ?? [];

        const lastAssistantMessageIndex = conversationMessages
          .map((message) => message.role)
          .lastIndexOf("assistant");

        state.messages = [
          defaultAIMessage,
          ...conversationMessages.map((message, index) => {
            if (
              index === lastAssistantMessageIndex &&
              action.payload.publicTransport
            ) {
              return {
                ...message,
                publicTransport: action.payload.publicTransport,
              };
            }

            return message;
          }),
        ];

        state.tripRequirements = action.payload.requirements;
        state.missingFields = action.payload.missingFields;
        state.isComplete = action.payload.isComplete;
        state.canGenerateDraft = action.payload.canGenerateDraft;

        state.routeChanged = action.payload.routeChanged;
        state.route = action.payload.route;

        state.terminalSelection = action.payload.terminalSelection ?? null;
        state.publicTransport = action.payload.publicTransport;
        state.generatedItinerary = action.payload.generatedItinerary;
      })

      .addCase(retryTransportationSearchThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to retry transportation search";
      });
  },
});

export const {
  setConversationHistory,
  addMessage,
  setMessages,
  setLoading,
  setThreadId,
  clearAIPlanning,
} = aiPlanningSlice.actions;

export default aiPlanningSlice.reducer;
