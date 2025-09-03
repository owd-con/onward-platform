import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/services/baseQuery";

export const orderOfferApi = createApi({
  reducerPath: "orderOfferApi",
  baseQuery,
  endpoints: (builder) => ({
    showOrderOffer: builder.query({
      query: ({ id}) => ({
        url: `/order/offer/${id}`,
        method: "GET"
      })
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyShowOrderOfferQuery,
} = orderOfferApi;
