import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/services/baseQuery";

export const orderRequestApi = createApi({
  reducerPath: "orderRequestApi",
  baseQuery,
  endpoints: (builder) => ({
    createOrderRequest: builder.mutation({
      query: (payload) => ({
        url: "/order/request",
        method: "POST",
        body: payload,
      }),
    }),
    getOrderRequest: builder.query({
      query: (params) => ({
        url: `/order/request`,
        method: "GET",
        params,
      }),
    }),
    showOrderRequest: builder.query({
      query: ({ id, params }) => ({
        url: `/order/request/${id}`,
        method: "GET",
        params,
      }),
    }),
    updateOrderRequest: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),
    removeOrderRequest: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/${id}`,
        method: "DELETE",
        body: payload,
      }),
    }),
    updateOrderRequestClose: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/${id}/close`,
        method: "PUT",
        body: payload,
      }),
    }),
    updateOrderRequestReopen: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/order/request/${id}/reopen`,
        method: "PUT",
        body: payload,
      }),
    }),
    showOrderRequestOffer: builder.query({
      query: ({ id }) => ({
        url: `/order/request/${id}/offer`,
        method: "GET",
      }),
    }),
     updateOrderRequestOfferAccept: builder.mutation({
        query: ({ id, ...payload }) => ({
          url: `/order/request/offer/${id}/accept`,
          method: 'PUT',
          body: payload
        })
      }),
   updateOrderRequestOfferReject: builder.mutation({
        query: ({ id, ...payload }) => ({
          url: `/order/request/offer/${id}/reject`,
          method: 'PUT',
          body: payload
        })
      }),
}),
});

// export hooks RTK Query
export const { useCreateOrderRequestMutation, useLazyGetOrderRequestQuery, useLazyShowOrderRequestQuery, useUpdateOrderRequestMutation, useRemoveOrderRequestMutation, useUpdateOrderRequestCloseMutation, useUpdateOrderRequestReopenMutation, useLazyShowOrderRequestOfferQuery, useUpdateOrderRequestOfferAcceptMutation, useUpdateOrderRequestOfferRejectMutation } = orderRequestApi;
