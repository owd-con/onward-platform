import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/services/baseQuery';

export const orderFreightApi = createApi({
  reducerPath: 'orderFreightApi',
  baseQuery,
  endpoints: (builder) => ({
   getOrderFreightTerms: builder.query({
      query: (params) => ({
        url: `/order/freight-terms`,
        method: 'GET',
        params
      })
    }),
  }),
});

// export hooks RTK Query
export const { useLazyGetOrderFreightTermsQuery } = orderFreightApi;
