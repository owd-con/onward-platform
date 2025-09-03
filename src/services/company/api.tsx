import { baseQuery } from "@/services/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const companyApi = createApi({
  reducerPath: "companyApi",
  baseQuery,
  endpoints: (builder) => ({
    getCompaniesMe: builder.query({
      query: (params) => ({
        url: `/companies/me`,
        method: "GET",
        params,
      }),
    }),
    updateCompaniesMe: builder.mutation({
      query: (payload) => ({
        url: "/companies/me",
        method: "PUT",
        body: payload,
      }),
    }),
    verifyCompanies: builder.mutation({
      query: (payload) => ({
        url: "/companies/verify",
        method: "PUT",
        body: payload,
      }),
    }),
    updateCompanies: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/companies/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),
    removeCompanies: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/companies/${id}`,
        method: "DELETE",
        body: payload,
      }),
    }),
    createCompanies: builder.mutation({
      query: (payload) => ({
        url: "/companies",
        method: "POST",
        body: payload,
      }),
    }),
    showCompanies: builder.query({
      query: ({ id, ...params }) => ({
        url: `/companies/${id}`,
        method: "GET",
        params,
      }),
    }),
    getCompanies: builder.query({
      query: (params) => ({
        url: `/companies`,
        method: "GET",
        params,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetCompaniesMeQuery,
  useUpdateCompaniesMeMutation,
  useUpdateCompaniesMutation,
  useRemoveCompaniesMutation,
  useCreateCompaniesMutation,
  useLazyShowCompaniesQuery,
  useLazyGetCompaniesQuery,
  useVerifyCompaniesMutation,
} = companyApi;
