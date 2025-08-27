import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const usergroupApi = createApi({
  reducerPath: 'usergroupApi',
  baseQuery,
  endpoints: (builder) => ({
   getUsergroup: builder.query({
      query: (params) => ({
        url: `/usergroup`,
        method: 'GET',
        params
      })
    }),
  }),
});

// export hooks RTK Query
export const { useLazyGetUsergroupQuery } = usergroupApi;
