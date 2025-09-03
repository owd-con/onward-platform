import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/services/baseQuery";

export const notificationApi = createApi({
  reducerPath: "notificationApi",
  baseQuery,
  endpoints: (builder) => ({
    getNotification: builder.query({
      query: (params) => ({
        url: `/notification`,
        method: "GET",
        params,
      }),
    }),
    patchNotificationRead: builder.mutation({
      query: (payload) => ({
        url: "/notification/read",
        method: "PATCH",
        body: payload,
      }),
    }),
    patchNotification: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/notification/${id}`,
        method: "PATCH",
        body: payload,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetNotificationQuery,
  usePatchNotificationReadMutation,
  usePatchNotificationMutation,
} = notificationApi;
