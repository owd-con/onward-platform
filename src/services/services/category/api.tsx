import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/services/baseQuery';

export const servicesCategoryApi = createApi({
  reducerPath: 'servicesCategoryApi',
  baseQuery,
  endpoints: (builder) => ({
   getServicesCategory: builder.query({
      query: (params) => ({
        url: `/services/category`,
        method: 'GET',
        params
      })
    }),
     showServicesCategory: builder.query({
      query: ({ id, params }) => ({
          url: `/services/category/${id}`,
          method: 'GET',
          params
        })
    }),
   updateServicesCategory: builder.mutation({
        query: ({ id, payload }) => ({
          url: `/services/category/${id}`,
          method: 'PUT',
          body: payload
        })
      }),
   removeServicesCategory: builder.mutation({
        query: ({ id, payload }) => ({
          url: `/services/category/${id}`,
          method: 'DELETE',
          body: payload
        })
      }),
   createServicesCategory: builder.mutation({
        query: (payload) => ({
          url: '/services/category',
          method: 'POST',
          body: payload
        })
      }),
}),
});

// export hooks RTK Query
export const { useLazyGetServicesCategoryQuery, useLazyShowServicesCategoryQuery, useUpdateServicesCategoryMutation, useRemoveServicesCategoryMutation, useCreateServicesCategoryMutation } = servicesCategoryApi;
