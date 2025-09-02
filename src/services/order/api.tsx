import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/services/baseQuery";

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
  }),
});

// export hooks RTK Query
export const { useLazyGetOrderDashboardQuery, useLazyGetOrderQuery } = orderApi;
