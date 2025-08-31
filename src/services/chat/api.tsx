// api/chatApi.ts
import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';
import { appendHistory, ensureThreadState, upsertThreads } from './slice';
import type { MessageItem, ThreadID, ThreadItem } from './types';

/** Server envelope for list endpoints */
type ListEnvelope<T> = { items: T; next_cursor: string | null };

/** Try to normalize various server shapes into { items, next_cursor } */
function normalizeListResponse<T>(raw: any): ListEnvelope<T> {
  // If baseQuery already returns { items, next_cursor }
  if (raw && 'items' in raw) {
    return raw as ListEnvelope<T>;
  }
  // If wrapped like { data: { data: { items, next_cursor } } }
  const maybe = raw?.data?.data ?? raw?.data ?? raw;
  return {
    items: (maybe?.items ?? []) as T,
    next_cursor: (maybe?.next_cursor ?? null) as string | null,
  };
}

export const chatApi = createApi({
  reducerPath: 'chatApi',
  baseQuery,
  keepUnusedDataFor: 60,
  endpoints: (builder) => ({
    // -------- Threads ----------
    getChatThreads: builder.query<ListEnvelope<ThreadItem[]>, { cursor?: string; limit?: number } | undefined>({
      query: (params) => ({
        url: `/chat/threads`,
        method: 'GET',
        params: params === undefined ? undefined : params,
      }),
      transformResponse: (raw) => normalizeListResponse<ThreadItem[]>(raw),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(upsertThreads(data.items));
        } catch {
          /* noop */
        }
      },
    }),

    // -------- Messages (history/detail) ----------
    getChatThreadsDetail: builder.query<ListEnvelope<MessageItem[]>, { id: ThreadID; before_id?: string; limit?: number } | ThreadID>({
      query: (arg) => {
        const id = typeof arg === 'string' ? arg : arg.id;
        const params = typeof arg === 'string' ? undefined : { before_id: arg.before_id, limit: arg.limit };
        return { url: `/chat/threads/${id}`, method: 'GET', params };
      },
      transformResponse: (raw) => normalizeListResponse<MessageItem[]>(raw),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        const id = typeof arg === 'string' ? arg : arg.id;
        dispatch(ensureThreadState(id));
        try {
          const { data } = await queryFulfilled;
          dispatch(appendHistory({ thread_id: id, items: data.items }));
        } catch {
          /* noop */
        }
      },
    }),

    // -------- Read up to ----------
    createChatThreadsReadUpTo: builder.mutation<{ ok: boolean } | any, { id: ThreadID; payload: { up_to_message_id: string } }>({
      query: ({ id, payload }) => ({
        url: `/chat/threads/${id}/read-up-to`,
        method: 'POST',
        body: payload,
      }),
    }),

    createChatThreads: builder.mutation<{ ok: boolean } | any, { payload: { user_id: string } }>({
      query: ({ payload }) => ({
        url: `/chat/threads`,
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const { useLazyGetChatThreadsQuery, useLazyGetChatThreadsDetailQuery, useCreateChatThreadsReadUpToMutation, useCreateChatThreadsMutation } = chatApi;
