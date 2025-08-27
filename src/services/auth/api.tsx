import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery,
  endpoints: (builder) => ({
   createAuthLogin: builder.mutation({
        query: (payload) => ({
          url: '/auth/login',
          method: 'POST',
          body: payload
        })
      }),
     patchAuthSocial: builder.mutation({
        query: (payload) => ({
          url: '/auth/social',
          method: 'PATCH',
          body: payload
        })
      }),
   patchAuthVerify: builder.mutation({
        query: (payload) => ({
          url: '/auth/verify',
          method: 'PATCH',
          body: payload
        })
      }),
   createAuthPasswordLost: builder.mutation({
        query: (payload) => ({
          url: '/auth/password/lost',
          method: 'POST',
          body: payload
        })
      }),
   createAuthPasswordReset: builder.mutation({
        query: (payload) => ({
          url: '/auth/password/reset',
          method: 'POST',
          body: payload
        })
      }),
   createSignup: builder.mutation({
        query: (payload) => ({
          url: '/signup',
          method: 'POST',
          body: payload
        })
      }),
}),
});

// export hooks RTK Query
export const { useCreateAuthLoginMutation, usePatchAuthSocialMutation, usePatchAuthVerifyMutation, useCreateAuthPasswordLostMutation, useCreateAuthPasswordResetMutation, useCreateSignupMutation } = authApi;
