import { baseQuery } from "@/services/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery,
  endpoints: (builder) => ({
    getOrderDashboard: builder.query({
      query: (params) => ({
        url: `/order/dashboard`,
        method: "GET",
        params,
      }),
    }),
    getOrder: builder.query({
      query: (params) => ({
        url: `/order`,
        method: "GET",
        params,
      }),
    }),
    showOrder: builder.query({
      query: ({ id, params }) => ({
        url: `/order/${id}`,
        method: "GET",
        params,
      }),
    }),
    getOrderBidCount: builder.query({
      query: (params) => ({
        url: `/order/bid/count`,
        method: "GET",
        params,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetOrderDashboardQuery,
  useLazyGetOrderQuery,
  useLazyShowOrderQuery,
  useLazyGetOrderBidCountQuery,
} = orderApi;
