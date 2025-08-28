import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/services/baseQuery';

export const orderRequestApi = createApi({
  reducerPath: 'orderRequestApi',
  baseQuery,
  endpoints: (builder) => ({
   createOrderRequest: builder.mutation({
        query: (payload) => ({
          url: '/order/request',
          method: 'POST',
          body: payload
        })
      }),
  }),
});

// export hooks RTK Query
export const { useCreateOrderRequestMutation } = orderRequestApi;
