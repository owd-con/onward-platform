// services/notification/slice.ts
import type { RootState } from "@/services/store";
import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

export type NotificationItem = {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string; // e.g. "request_offer.rejected"
  link?: string;
  channel: string; // "in_app" | "email" | ...
  status: "read" | "unread";
  created_at: string; // ISO
};

type NotificationState = {
  items: NotificationItem[];
  lastFetchedAt?: string;
};

const initialState: NotificationState = {
  items: [],
};

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    // Replace list after REST fetch
    setNotifications(state, action: PayloadAction<NotificationItem[]>) {
      // Sort newest → oldest (optional)
      const sorted = [...action.payload].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      state.items = sorted;
      state.lastFetchedAt = new Date().toISOString();
    },

    // Prepend from websocket (de-dupe by id)
    prependNotification(state, action: PayloadAction<NotificationItem>) {
      const exists = state.items.some((n) => n.id === action.payload.id);
      if (!exists) {
        state.items.unshift(action.payload);
      } else {
        // upsert (replace) if already present
        state.items = state.items.map((n) =>
          n.id === action.payload.id ? action.payload : n
        );
      }
    },

    // Mark single as read locally
    markReadLocal(state, action: PayloadAction<string>) {
      const idx = state.items.findIndex((n) => n.id === action.payload);
      if (idx > -1) state.items[idx].status = "read";
    },

    // Mark all as read locally
    markAllReadLocal(state) {
      state.items = state.items.map((n) => ({ ...n, status: "read" }));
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

export const selectUnreadCount = createSelector(
  selectNotifications,
  (items) => items.filter((n) => n.status === "unread").length
);
