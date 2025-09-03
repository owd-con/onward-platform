import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/services/baseQuery';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery,
  endpoints: (builder) => ({
    getBank: builder.query({
      query: (params) => ({
        url: `/payment/bank`,
        method: 'GET',
        params
      })
    }),
    showPayment: builder.query({
      query: ({ id }) => ({
        url: `/payment/refid/${id}`,
        method: 'GET'
      })
    }),
    payPayment: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/payment/${id}/pay`,
        method: 'PUT',
        body: payload
      })
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetBankQuery,
  useLazyShowPaymentQuery,
  usePayPaymentMutation
} = paymentApi;
