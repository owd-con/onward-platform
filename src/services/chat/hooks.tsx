// services/chat/hooks/useChat.ts
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFormActions } from '../form/hooks';
import type { RootState } from '../store';
import { ws } from '../ws/client';
import { useCreateChatThreadsMutation, useCreateChatThreadsReadUpToMutation, useLazyGetChatThreadsDetailQuery, useLazyGetChatThreadsQuery } from './api';
import { addProvisionalMessage, setUnread } from './slice';
import type { ClientMsgID, MessageItem, ThreadID, UserID } from './types';

type GetThreadsParams = { limit?: number; cursor?: string };
type ReadUpToPayload = { up_to_message_id: string };
type CreateThreadPayload = { user_id: string };

type TypingArgs = { thread_id: ThreadID; recipient_id: UserID };

export const useChat = () => {
  const dispatch = useDispatch();
  const { failureWithTimeout } = useFormActions();

  // who am I (for optimistic message bubble)
  const meId = useSelector((s: RootState) => s.auth?.session?.user?.id as string | undefined);

  const [triggerGetChatThreads, getChatThreadsResult] = useLazyGetChatThreadsQuery();
  const [triggerGetChatThreadsDetail, getChatThreadsDetailResult] = useLazyGetChatThreadsDetailQuery();
  const [createChatThreadsReadUpToMutation, createChatThreadsReadUpToResult] = useCreateChatThreadsReadUpToMutation();
  const [createChatThreadsMutation, createChatThreadsResult] = useCreateChatThreadsMutation();

  const getChatThreads = useCallback(
    async (params: GetThreadsParams = {}) => {
      try {
        await triggerGetChatThreads(params).unwrap();
      } catch (err) {
        if (import.meta.env.DEV) console.error('getChatThreads error:', err);
      }
    },
    [triggerGetChatThreads],
  );

  const getChatThreadsDetail = useCallback(
    async (id: ThreadID) => {
      try {
        await triggerGetChatThreadsDetail(id).unwrap();
      } catch (err) {
        if (import.meta.env.DEV) console.error('getChatThreadsDetail error:', err);
      }
    },
    [triggerGetChatThreadsDetail],
  );

  const createChatThreadsReadUpTo = useCallback(
    async ({ id, payload }: { id: ThreadID; payload: ReadUpToPayload }) => {
      try {
        await createChatThreadsReadUpToMutation({ id, payload }).unwrap();
        dispatch(setUnread({ thread_id: id, unread: 0 }));
      } catch (err) {
        failureWithTimeout(err);
      }
    },
    [createChatThreadsReadUpToMutation, failureWithTimeout],
  );

  const createChatThreads = useCallback(
    async ({ payload }: { payload: CreateThreadPayload }) => {
      try {
        const res = await createChatThreadsMutation({ payload }).unwrap();

        if (res?.success) {
          getChatThreads();
          return res?.data?.thread_id;
        }

        return null;
      } catch (err) {
        failureWithTimeout(err);
      }
    },
    [createChatThreadsMutation, failureWithTimeout],
  );

  // ---- Send text (optimistic) ----
  const sendText = useCallback(
    ({ thread_id, recipient_id, text, client_msg_id }: { thread_id: ThreadID; recipient_id: UserID; text: string; client_msg_id: ClientMsgID }) => {
      // 1) optimistic bubble
      if (meId) {
        const optimistic: MessageItem = {
          id: `prov:${client_msg_id}`,
          thread_id,
          client_msg_id,
          sender_id: meId,
          recipient_id,
          body: text,
          created_at: new Date().toISOString(),
          provisional: true, // -> shows single ✔
        };
        dispatch(addProvisionalMessage(optimistic));
      }

      // 2) actual WS request (server expects {type:'user_request', payload:{command, data}})
      ws.sendDirect({
        command: 'chat.message.created',
        data: { id: `prov:${client_msg_id}`, thread_id, recipient_id, text, client_msg_id },
      });
    },
    [dispatch, meId],
  );

  const typingStart = useCallback(({ thread_id, recipient_id }: TypingArgs) => {
    ws.sendDirect({ command: 'typing_start', data: { thread_id, recipient_id } });
  }, []);

  const typingStop = useCallback(({ thread_id, recipient_id }: TypingArgs) => {
    ws.sendDirect({ command: 'typing_stop', data: { thread_id, recipient_id } });
  }, []);

  return {
    getChatThreads,
    getChatThreadsResult,
    getChatThreadsDetail,
    getChatThreadsDetailResult,
    createChatThreadsReadUpTo,
    createChatThreadsReadUpToResult,
    createChatThreads,
    createChatThreadsResult,

    sendText,
    typingStart,
    typingStop,
  } as const;
};
