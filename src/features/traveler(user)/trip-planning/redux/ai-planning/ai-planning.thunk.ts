import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import type {
  AIChatResponse,
  RestoreAIPlanningResponse,
} from "../../types/ai-planning.types";
import {
  getPlanningState,
  retryTransportationSearch,
  selectTransportationTerminals,
  sendMessage,
  skipPublicTransport,
} from "../../api/ai-planning.api";
import type { ChatMessage } from "../../interfaces/ai-planning.interfaces";

interface ApiError {
  message: string;
}

interface SendMessagePayload {
  messages: ChatMessage[];
  threadId: string | null;
}

interface SelectTransportationTerminalsPayload {
  threadId: string;
  sourceTerminalId: string;
  destinationTerminalId: string;
}

export const sendMessageThunk = createAsyncThunk<
  AIChatResponse,
  SendMessagePayload,
  { rejectValue: string }
>(
  "aiPlanning/sendMessage",
  async ({ messages, threadId }, { rejectWithValue }) => {
    try {
      const res = await sendMessage(messages, threadId);
      console.log(res);
      return res;
    } catch (error) {
      const err = error as AxiosError<ApiError>;

      return rejectWithValue(
        err.response?.data?.message ?? "Failed to send message",
      );
    }
  },
);

export const restorePlanningStateThunk = createAsyncThunk<
  RestoreAIPlanningResponse,
  string,
  { rejectValue: string }
>("aiPlanning/restorePlanningState", async (threadId, { rejectWithValue }) => {
  try {
    return await getPlanningState(threadId);
  } catch (error) {
    const err = error as AxiosError<ApiError>;

    return rejectWithValue(
      err.response?.data?.message ?? "Failed to restore trip planning state",
    );
  }
});

export const skipPublicTransportThunk = createAsyncThunk<
  {
    threadId: string;
    conversationHistory: ChatMessage[];
  },
  string,
  { rejectValue: string }
>("aiPlanning/skipPublicTransport", async (threadId, { rejectWithValue }) => {
  try {
    return await skipPublicTransport(threadId);
  } catch (error) {
    const err = error as AxiosError<ApiError>;

    return rejectWithValue(
      err.response?.data?.message ?? "Failed to skip public transportation",
    );
  }
});

export const selectTransportationTerminalsThunk = createAsyncThunk<
  AIChatResponse & { conversationHistory: ChatMessage[] },
  SelectTransportationTerminalsPayload,
  { rejectValue: string }
>(
  "aiPlanning/selectTransportationTerminals",
  async (
    { threadId, sourceTerminalId, destinationTerminalId },
    { rejectWithValue },
  ) => {
    try {
      return await selectTransportationTerminals(
        threadId,
        sourceTerminalId,
        destinationTerminalId,
      );
    } catch (error) {
      const err = error as AxiosError<ApiError>;

      return rejectWithValue(
        err.response?.data?.message ??
          "Failed to select transportation terminals",
      );
    }
  },
);

export const retryTransportationSearchThunk = createAsyncThunk<
  AIChatResponse & { conversationHistory: ChatMessage[] },
  SelectTransportationTerminalsPayload,
  { rejectValue: string }
>(
  "aiPlanning/retryTransportationSearch",
  async (
    { threadId, sourceTerminalId, destinationTerminalId },
    { rejectWithValue },
  ) => {
    try {
      return await retryTransportationSearch(
        threadId,
        sourceTerminalId,
        destinationTerminalId,
      );
    } catch (error) {
      const err = error as AxiosError<ApiError>;

      return rejectWithValue(
        err.response?.data?.message ?? "Failed to retry transportation search",
      );
    }
  },
);
