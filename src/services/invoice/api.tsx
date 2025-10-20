import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/services/baseQuery';

export const invoiceApi = createApi({
  reducerPath: 'invoiceApi',
  baseQuery,
  endpoints: (builder) => ({
   getInvoicePayableWallet: builder.query({
      query: (params) => ({
        url: `/invoice/payable/wallet`,
        method: 'GET',
        params
      })
    }),
  }),
});

// export hooks RTK Query
export const { useLazyGetInvoicePayableWalletQuery } = invoiceApi;
