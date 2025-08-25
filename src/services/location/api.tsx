import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const locationApi = createApi({
  reducerPath: 'locationApi',
  baseQuery,
  endpoints: (builder) => ({
   getLocationAreaFind: builder.query({
      query: (params) => ({
        url: `/location/area/find`,
        method: 'GET',
        params
      })
    }),
  }),
});

// export hooks RTK Query
export const { useLazyGetLocationAreaFindQuery } = locationApi;
