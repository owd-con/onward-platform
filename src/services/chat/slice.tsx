// store/chatSlice.ts
import {
  createEntityAdapter,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { MessageID, MessageItem, ThreadID, ThreadItem } from "./types";

// ===============================
// Threads adapter
// ===============================
const threadsAdapter = createEntityAdapter<ThreadItem>({
  sortComparer: (a, b) => (b.last?.at ?? "").localeCompare(a.last?.at ?? ""),
});

// ===============================
// Messages adapter  (ASC → newest at bottom)
// ===============================
const messagesAdapter = createEntityAdapter<MessageItem>({
  sortComparer: (a, b) => a.created_at.localeCompare(b.created_at),
});

// Per-thread message state + provisional mapping
type MessagesByThread = Record<
  ThreadID,
  ReturnType<typeof messagesAdapter.getInitialState>
>;
type ProvisionalsIndex = Record<string, MessageID | undefined>; // key = `${thread_id}:${client_msg_id}`

// Per-thread typing flag
type TypingIndex = Record<ThreadID, boolean>;

const initialState = {
  threads: threadsAdapter.getInitialState(),
  messages: {} as MessagesByThread,
  provisionals: {} as ProvisionalsIndex,
  typing: {} as TypingIndex,
  counter: 0,
};

const recomputeCounter = (state: typeof initialState) => {
  let total = 0;
  for (const t of Object.values(state.threads.entities)) {
    if (t) total += t.unread ?? 0;
  }
  state.counter = total;
};

export const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    // ---- Threads
    upsertThreads: (state, { payload }: PayloadAction<ThreadItem[]>) => {
      threadsAdapter.upsertMany(state.threads, payload);
      recomputeCounter(state);
    },
    upsertThread: (state, { payload }: PayloadAction<ThreadItem>) => {
      const existing = state.threads.entities[payload.id];

      const mergedPeer = {
        id: payload.peer?.id ?? existing?.peer?.id ?? "",
        display_name:
          payload.peer?.display_name || existing?.peer?.display_name || "",
        avatar_url: payload.peer?.avatar_url ?? existing?.peer?.avatar_url,
      };

      const merged: ThreadItem = {
        ...existing,
        ...payload,
        peer: mergedPeer,
      };

      threadsAdapter.upsertOne(state.threads, merged);
      recomputeCounter(state);
    },

    // ---- Messages
    ensureThreadState: (state, { payload }: PayloadAction<ThreadID>) => {
      if (!state.messages[payload])
        state.messages[payload] = messagesAdapter.getInitialState();
    },

    addProvisionalMessage: (state, { payload }: PayloadAction<MessageItem>) => {
      const { thread_id, client_msg_id } = payload;
      if (!state.messages[thread_id])
        state.messages[thread_id] = messagesAdapter.getInitialState();
      const key = `${thread_id}:${client_msg_id}`;
      if (state.provisionals[key]) return; // already added
      payload.provisional = true;
      messagesAdapter.addOne(state.messages[thread_id], payload);
      state.provisionals[key] = payload.id; // remember holder id (e.g. "prov:client_msg_id")
    },

    // Keep (if you still receive chat.message.created somewhere)
    upgradeMessageFromCreated: (
      state,
      { payload }: PayloadAction<{ created: MessageItem }>
    ) => {
      const { created } = payload;
      const key = `${created.thread_id}:${created.client_msg_id ?? ""}`;
      const holderId = state.provisionals[key];
      if (holderId && state.messages[created.thread_id]?.entities[holderId]) {
        messagesAdapter.removeOne(state.messages[created.thread_id], holderId);
        messagesAdapter.addOne(state.messages[created.thread_id], {
          ...created,
          provisional: false,
        });
        delete state.provisionals[key];
      } else {
        messagesAdapter.upsertOne(state.messages[created.thread_id], {
          ...created,
          provisional: false,
        });
      }
    },

    // NEW: promote provisional → delivered (used by chat.message.provisioned)
    promoteProvisional: (
      state,
      {
        payload,
      }: PayloadAction<{
        thread_id: ThreadID;
        client_msg_id: string;
        message_id: MessageID;
        delivered_at?: string;
      }>
    ) => {
      const { thread_id, client_msg_id, message_id, delivered_at } = payload;
      const key = `${thread_id}:${client_msg_id}`;
      const holderId = state.provisionals[key];
      const branch = state.messages[thread_id];
      if (!holderId || !branch?.entities[holderId]) return;

      const existing = branch.entities[holderId]!;
      // add with real id, then remove holder
      messagesAdapter.addOne(branch, {
        ...existing,
        id: message_id,
        provisional: false,
        delivered_at,
      });
      messagesAdapter.removeOne(branch, holderId);
      delete state.provisionals[key];
    },

    appendHistory: (
      state,
      { payload }: PayloadAction<{ thread_id: ThreadID; items: MessageItem[] }>
    ) => {
      const { thread_id, items } = payload;
      if (!state.messages[thread_id])
        state.messages[thread_id] = messagesAdapter.getInitialState();
      messagesAdapter.upsertMany(
        state.messages[thread_id],
        items.map((m) => ({ ...m, provisional: false }))
      );
    },

    // ---- Unread count
    setUnread: (
      state,
      { payload }: PayloadAction<{ thread_id: ThreadID; unread: number }>
    ) => {
      const t = state.threads.entities[payload.thread_id];
      if (t) t.unread = payload.unread;
      recomputeCounter(state);
    },

    // ---- Typing
    setTyping: (
      state,
      { payload }: PayloadAction<{ thread_id: ThreadID; value: boolean }>
    ) => {
      state.typing[payload.thread_id] = payload.value;
    },
  },
});

export const {
  upsertThreads,
  upsertThread,
  ensureThreadState,
  addProvisionalMessage,
  upgradeMessageFromCreated,
  promoteProvisional, // ← new
  appendHistory,
  setUnread,
  setTyping,
} = chatSlice.actions;

export const chatReducer = chatSlice.reducer;

// ===============================
// Selectors
// ===============================
const selectThreadsBranch = (state: RootState) => state.chat.threads;

export const {
  selectAll: selectAllThreads,
  selectById: selectThreadById,
  selectEntities: selectThreadEntities,
  selectIds: selectThreadIds,
  selectTotal: selectThreadTotal,
} = threadsAdapter.getSelectors(selectThreadsBranch);

// Per-thread messages
export const getMessageSelectors = (thread_id: ThreadID) => {
  const selectThreadMessagesBranch = (state: RootState) =>
    state.chat.messages[thread_id] ?? messagesAdapter.getInitialState();
  return messagesAdapter.getSelectors(selectThreadMessagesBranch);
};

export const selectAllMessagesFor =
  (thread_id: ThreadID) => (state: RootState) =>
    getMessageSelectors(thread_id).selectAll(state);
export const selectMessageEntitiesFor =
  (thread_id: ThreadID) => (state: RootState) =>
    getMessageSelectors(thread_id).selectEntities(state);

// Typing selector
export const selectIsTyping = (thread_id: ThreadID) => (state: RootState) =>
  Boolean(state.chat.typing[thread_id]);
