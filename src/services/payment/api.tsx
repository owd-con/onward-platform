import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/services/baseQuery';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery,
  endpoints: (builder) => ({
   showPayment: builder.query({
      query: ({ id, ...params }) => ({
          url: `/payment/${id}`,
          method: 'GET',
          params
        })
    }),
     updatePaymentPay: builder.mutation({
        query: ({ id, ...payload }) => ({
          url: `/payment/${id}/pay`,
          method: 'PUT',
          body: payload
        })
      }),
   getPayment: builder.query({
      query: (params) => ({
        url: `/payment`,
        method: 'GET',
        params
      })
    }),
}),
});

// export hooks RTK Query
export const { useLazyShowPaymentQuery, useUpdatePaymentPayMutation, useLazyGetPaymentQuery } = paymentApi;
