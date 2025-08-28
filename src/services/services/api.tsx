import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const servicesApi = createApi({
  reducerPath: 'servicesApi',
  baseQuery,
  endpoints: (builder) => ({
   getServices: builder.query({
      query: (params) => ({
        url: `/services`,
        method: 'GET',
        params
      })
    }),
     getServicesDetail: builder.query({
      query: (params) => ({
        url: `/services/${params.id}/detail`,
        method: 'GET',
        params
      })
    }),
   getServicesList: builder.query({
      query: (params) => ({
        url: `/services/list`,
        method: 'GET',
        params
      })
    }),
   showServicesList: builder.query({
      query: ({ id, params }) => ({
          url: `/services/list/${id}`,
          method: 'GET',
          params
        })
    }),
}),
});

// export hooks RTK Query
export const { useLazyGetServicesQuery, useLazyGetServicesDetailQuery, useLazyGetServicesListQuery, useLazyShowServicesListQuery } = servicesApi;
