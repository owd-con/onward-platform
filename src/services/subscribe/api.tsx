import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const subscribeApi = createApi({
  reducerPath: 'subscribeApi',
  baseQuery,
  endpoints: (builder) => ({
   createSubscribe: builder.mutation({
        query: (payload) => ({
          url: '/subscribe',
          method: 'POST',
          body: payload
        })
      }),
  }),
});

// export hooks RTK Query
export const { useCreateSubscribeMutation } = subscribeApi;
