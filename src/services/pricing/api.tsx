import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const pricingApi = createApi({
  reducerPath: 'pricingApi',
  baseQuery,
  endpoints: (builder) => ({
   getPricing: builder.query({
      query: (params) => ({
        url: `/pricing`,
        method: 'GET',
        params
      })
    }),
  }),
});

// export hooks RTK Query
export const { useLazyGetPricingQuery } = pricingApi;
