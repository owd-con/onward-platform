import { baseQuery } from "@/services/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const orderRouteApi = createApi({
  reducerPath: "orderRouteApi",
  baseQuery,
  endpoints: (builder) => ({
    markDeparture: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/route/${id}/departure`,
        method: "PUT",
        body: payload,
      }),
    }),
    markArrival: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/route/${id}/arrive`,
        method: "PUT",
        body: payload,
      }),
    }),
    markDelivered: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/route/${id}/delivered`,
        method: "PUT",
        body: payload,
      }),
    }),
    markDisputed: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/route/${id}/dispute`,
        method: "PUT",
        body: payload,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useMarkArrivalMutation,
  useMarkDepartureMutation,
  useMarkDeliveredMutation,
  useMarkDisputedMutation,
} = orderRouteApi;
