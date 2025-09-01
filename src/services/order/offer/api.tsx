import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/services/baseQuery";

export const orderOfferApi = createApi({
  reducerPath: "orderOfferApi",
  baseQuery,
  endpoints: (builder) => ({
    showOrderRequestOffer: builder.query({
      query: ({ id }) => ({
        url: `/order/request/${id}/offer`,
        method: "GET",
      }),
    }),
    createOrderRequestOffer: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/${id}/offer`,
        method: "POST",
        body: payload,
      }),
    }),
    showOfferDetail: builder.query({
      query: ({ id }) => ({
        url: `/order/request/offer/${id}`,
        method: "GET",
      }),
    }),
    updateOrderRequestOffer: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/offer/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateOrderRequestOfferAccept: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/offer/${id}/accept`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateOrderRequestOfferReject: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/offer/${id}/reject`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateOrderRequestOfferResponse: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/offer/${id}/response`,
        method: "PUT",
        body: payload,
      }),
    }),
    removeOrderRequestOffer: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/offer/${id}`,
        method: "DELETE",
        body: payload,
      }),
    }),
    updateOrderRequestOfferCancel: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/offer/${id}/cancel`,
        method: "PUT",
        body: payload,
      }),
    }),
    getOrderRequestOffer: builder.query({
      query: (params) => ({
        url: `/order/request/offer`,
        method: "GET",
        params,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyShowOrderRequestOfferQuery,
  useCreateOrderRequestOfferMutation,
  useLazyShowOfferDetailQuery,
  useUpdateOrderRequestOfferMutation,
  useUpdateOrderRequestOfferAcceptMutation,
  useUpdateOrderRequestOfferRejectMutation,
  useUpdateOrderRequestOfferResponseMutation,
  useRemoveOrderRequestOfferMutation,
  useUpdateOrderRequestOfferCancelMutation,
  useLazyGetOrderRequestOfferQuery,
} = orderOfferApi;
