import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/services/baseQuery";

export const userProfileApi = createApi({
  reducerPath: "userProfileApi",
  baseQuery,
  endpoints: (builder) => ({
    getMe: builder.query({
      query: (params) => ({
        url: `/me`,
        method: "GET",
        params,
      }),
    }),
    patchMeVerification: builder.mutation({
      query: (payload) => ({
        url: "/me/verification",
        method: "PATCH",
        body: payload,
      }),
    }),
    updateMe: builder.mutation({
      query: (payload) => ({
        url: "/me",
        method: "PUT",
        body: payload,
      }),
    }),
    updateMePassword: builder.mutation({
      query: (payload) => ({
        url: "/me/password",
        method: "PUT",
        body: payload,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetMeQuery,
  usePatchMeVerificationMutation,
  useUpdateMeMutation,
  useUpdateMePasswordMutation,
} = userProfileApi;
