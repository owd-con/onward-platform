// services/notification/slice.ts
import type { RootState } from "@/services/store";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type NotificationItem = {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  link?: string;
  channel: string;
  status: "read" | "unread";
  created_at: string;
};

type NotificationState = {
  items: NotificationItem[];
  unread: number; // <-- persisted
  lastFetchedAt?: string;
};

const recalcUnread = (items: NotificationItem[]) =>
  items.filter((n) => n.status === "unread").length;

const initialState: NotificationState = {
  items: [],
  unread: 0,
};

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    setNotifications(state, action: PayloadAction<NotificationItem[]>) {
      const sorted = [...action.payload].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      state.items = sorted;
      state.unread = recalcUnread(sorted);
      state.lastFetchedAt = new Date().toISOString();
    },

    prependNotification(state, action: PayloadAction<NotificationItem>) {
      const exists = state.items.some((n) => n.id === action.payload.id);
      if (!exists) {
        state.items.unshift(action.payload);
      } else {
        state.items = state.items.map((n) =>
          n.id === action.payload.id ? action.payload : n
        );
      }
      state.unread = recalcUnread(state.items);
    },

    markReadLocal(state, action: PayloadAction<string>) {
      const idx = state.items.findIndex((n) => n.id === action.payload);
      if (idx > -1) state.items[idx].status = "read";
      state.unread = recalcUnread(state.items);
    },

    markAllReadLocal(state) {
      state.items = state.items.map((n) => ({ ...n, status: "read" }));
      state.unread = 0;
    },
  },
});

export const {
  setNotifications,
  prependNotification,
  markReadLocal,
  markAllReadLocal,
} = notificationsSlice.actions;

export const notificationReducer = notificationsSlice.reducer;

// Selectors
export const selectNotifications = (s: RootState) => s.notifications.items;
export const selectUnreadCount = (s: RootState) => s.notifications.unread;
