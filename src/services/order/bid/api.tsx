import { baseQuery } from "@/services/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const orderBidApi = createApi({
  reducerPath: "orderBidApi",
  baseQuery,
  endpoints: (builder) => ({
    getPool: builder.query({
      query: (params) => ({
        url: `/order/bid/bidpool`,
        method: "GET",
        params,
      }),
    }),
    getSubmitted: builder.query({
      query: (params) => ({
        url: `/order/bid/submitted`,
        method: "GET",
        params,
      }),
    }),
    getWinning: builder.query({
      query: (params) => ({
        url: `/order/bid/winning`,
        method: "GET",
        params,
      }),
    }),
    getActive: builder.query({
      query: (params) => ({
        url: `/order/bid/active`,
        method: "GET",
        params,
      }),
    }),
    getApprove: builder.query({
      query: (params) => ({
        url: `/order/bid/approve`,
        method: "GET",
        params,
      }),
    }),
    getAccepted: builder.query({
      query: (params) => ({
        url: `/order/bid/accepted`,
        method: "GET",
        params,
      }),
    }),
    getCompleted: builder.query({
      query: (params) => ({
        url: `/order/bid/completed`,
        method: "GET",
        params,
      }),
    }),

    // shipper
    showOrderRequestBid: builder.query({
      query: ({ id }) => ({
        url: `/order/request/${id}/bid`,
        method: "GET",
      }),
    }),

    // carrier
    createOrderRequestBid: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/${id}/bid`,
        method: "POST",
        body: payload,
      }),
    }),

    // shipper + carrier
    showBidCount: builder.query({
      query: () => ({
        url: `/order/bid/count`,
        method: "GET",
      }),
    }),

    showBidDetail: builder.query({
      query: ({ id }) => ({
        url: `/order/bid/${id}`,
        method: "GET",
      }),
    }),
    updateBid: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/bid/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateBidAccept: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/bid/${id}/accept`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateBidReject: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/bid/${id}/reject`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateBidCancel: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/bid/${id}/cancel`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateBidResponse: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/bid/${id}/response`,
        method: "PUT",
        body: payload,
      }),
    }),
    removeBid: builder.mutation({
      query: ({ id }) => ({
        url: `/order/bid/${id}`,
        method: "DELETE",
        body: {},
      }),
    }),
     updateOrderBidPin: builder.mutation({
        query: ({ id, ...payload }) => ({
          url: `/order/bid/${id}/pin`,
          method: 'PUT',
          body: payload
        })
      }),
}),
});

// export hooks RTK Query
export const { useLazyGetPoolQuery, useLazyGetSubmittedQuery, useLazyGetWinningQuery, useLazyGetActiveQuery, useLazyGetApproveQuery, useLazyGetAcceptedQuery, useLazyGetCompletedQuery, useLazyShowOrderRequestBidQuery, useCreateOrderRequestBidMutation, useLazyShowBidCountQuery, useLazyShowBidDetailQuery, useUpdateBidMutation, useUpdateBidAcceptMutation, useUpdateBidRejectMutation, useUpdateBidCancelMutation, useUpdateBidResponseMutation, useRemoveBidMutation, useUpdateOrderBidPinMutation } = orderBidApi;
