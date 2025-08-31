import type { ReactElement } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LuCheck, LuCheckCheck } from "react-icons/lu";

import { useChat } from "@/services/chat/hooks";
import { addProvisionalMessage, selectIsTyping } from "@/services/chat/slice";
import type { MessageItem, ThreadID } from "@/services/chat/types";
import type { RootState } from "@/services/store";
import { useDispatch, useSelector } from "react-redux";

// ---------- helpers ----------
const toTitleCase = (str: string) =>
  str.replace(
    /\w\S*/g,
    (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
  );
const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/** turn plain text into [text|<a>|text|...] without using dangerouslySetInnerHTML */
function autolink(text?: string | null) {
  if (!text) return null;

  // match http(s)://..., www...., or email
  const re =
    /((?:https?:\/\/)[^\s]+)|((?:www\.)[^\s]+)|([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

  const parts: (string | ReactElement)[] = [];
  let lastIndex = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text)) !== null) {
    const [match] = m;
    const start = m.index;

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    let href = match;
    // add protocol for bare www.*
    if (/^www\./i.test(match)) href = `https://${match}`;
    // email -> mailto:
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(match)) href = `mailto:${match}`;

    parts.push(
      <a
        key={`${start}-${href}`}
        href={href}
        target='_blank'
        rel='noopener noreferrer'
        className='underline underline-offset-2 break-words'
      >
        {match}
      </a>
    );

    lastIndex = start + match.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

// ---------- selectors ----------
const selectThread = (s: RootState, id: ThreadID) =>
  s.chat.threads.entities[id];
const selectMessagesState = (s: RootState, id: ThreadID) => s.chat.messages[id];
const selectMeId = (s: RootState) =>
  s.auth?.session?.user?.id as string | undefined;

type Props = { threadId: ThreadID };

export function ThreadDetail({ threadId }: Props) {
  const dispatch = useDispatch();
  const {
    getChatThreadsDetail,
    getChatThreadsDetailResult,
    createChatThreadsReadUpTo,
    sendText,
    typingStart,
    typingStop,
  } = useChat();

  const meId = useSelector(selectMeId);
  const thread = useSelector((s: RootState) => selectThread(s, threadId));
  const msgsState = useSelector((s: RootState) =>
    selectMessagesState(s, threadId)
  );
  const peerTyping = useSelector(selectIsTyping(threadId));

  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Fetch history once per thread
  useEffect(() => {
    if (!threadId) return;
    void getChatThreadsDetail(threadId);
  }, [threadId, getChatThreadsDetail]);

  // Auto-scroll to bottom whenever message count changes
  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgsState?.ids?.length]);

  // Newest message id (ASC → newest at bottom)
  const newestMsgId = useMemo(() => {
    const ids = (msgsState?.ids as string[] | undefined) ?? [];
    return ids.length ? ids[ids.length - 1] : undefined;
  }, [msgsState?.ids]);

  // READ-UP-TO
  const lastMarkedRef = useRef<string | undefined>(undefined);
  const readDebounceRef = useRef<number | undefined>(undefined);

  // reset guard when changing threads
  useEffect(() => {
    lastMarkedRef.current = undefined;
    if (readDebounceRef.current) {
      window.clearTimeout(readDebounceRef.current);
      readDebounceRef.current = undefined;
    }
  }, [threadId]);

  useEffect(() => {
    if (!thread || !newestMsgId) return;

    if (thread.unread === 0) return;

    const newest = msgsState?.entities[newestMsgId] as MessageItem | undefined;
    if (!newest) return;

    // Only mark if the newest is from the peer (not me)
    if (meId && newest.sender_id === meId) return;

    // Don't re-fire for the same newest id
    if (lastMarkedRef.current === newestMsgId) return;

    // Debounce slightly to avoid bursts
    if (readDebounceRef.current) window.clearTimeout(readDebounceRef.current);
    readDebounceRef.current = window.setTimeout(() => {
      lastMarkedRef.current = newestMsgId;
      void createChatThreadsReadUpTo({
        id: thread.id,
        payload: { up_to_message_id: newestMsgId },
      });
    }, 200);
  }, [
    thread,
    newestMsgId,
    msgsState?.entities,
    meId,
    createChatThreadsReadUpTo,
  ]);

  // Typing debounce
  const typingTimer = useRef<number | undefined>(undefined);
  const handleTyping = useCallback(
    (val: string) => {
      setText(val);
      if (!thread?.peer?.id) return;

      if (!typingTimer.current) {
        typingStart({ thread_id: thread.id, recipient_id: thread.peer.id });
      }
      window.clearTimeout(typingTimer.current);
      typingTimer.current = window.setTimeout(() => {
        typingStop({ thread_id: thread.id, recipient_id: thread.peer!.id });
        typingTimer.current = undefined;
      }, 1500);
    },
    [thread, typingStart, typingStop]
  );

  // Send text (optimistic provisional bubble)
  const onSend = useCallback(() => {
    if (!text.trim() || !thread?.peer?.id || !meId) return;

    const clientMsgId = crypto.randomUUID();
    const nowIso = new Date().toISOString();

    dispatch(
      addProvisionalMessage({
        id: `prov:${clientMsgId}`,
        thread_id: thread.id,
        client_msg_id: clientMsgId,
        sender_id: meId,
        recipient_id: thread.peer.id,
        body: text.trim(),
        created_at: nowIso,
        provisional: true,
      } as MessageItem)
    );

    typingStop({ thread_id: thread.id, recipient_id: thread.peer.id });

    sendText({
      thread_id: thread.id,
      recipient_id: thread.peer.id,
      text: text.trim(),
      client_msg_id: clientMsgId,
    });

    setText("");

    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, [text, thread, meId, dispatch, sendText, typingStop]);

  if (!thread)
    return (
      <div className='flex-1 grid place-items-center text-neutral-500'>
        Select a conversation
      </div>
    );

  const name = thread.peer?.display_name || "Unknown";
  const ids = (msgsState?.ids as string[] | undefined) ?? [];

  return (
    <div className='flex h-full w-full flex-col'>
      {/* Header */}
      <div className='border-b border-base-300 bg-base-100 px-4 py-3'>
        <div className='flex items-center gap-3'>
          {thread.peer?.avatar_url ? (
            <img
              src={thread.peer.avatar_url}
              alt={name}
              className='h-8 w-8 rounded-full object-cover'
            />
          ) : (
            <div className='h-8 w-8 rounded-full bg-neutral-700 text-gray-50 grid place-items-center text-xs font-semibold'>
              {initials(name) || "U"}
            </div>
          )}
          <div className='min-w-0'>
            <div className='truncate font-medium'>{toTitleCase(name)}</div>
            <div className='text-xs text-neutral-400 truncate'>
              {thread.peer?.id}
            </div>
          </div>
          {peerTyping && (
            <span className='ml-auto text-xs text-blue-400 animate-pulse'>
              typing…
            </span>
          )}
        </div>
      </div>

      {/* Messages (ASC → newest at bottom) */}
      <div
        ref={scrollRef}
        className='flex-1 overflow-y-auto px-4 py-3 space-y-2'
      >
        {getChatThreadsDetailResult.isFetching && ids.length === 0 ? (
          <div className='text-sm text-neutral-500'>Loading…</div>
        ) : ids.length > 0 ? (
          ids.map((id) => {
            const m = msgsState!.entities[id] as MessageItem;
            const mine = meId && m.sender_id === meId;

            return (
              <div
                key={id}
                className={`flex ${mine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-3 py-2 text-xs ${
                    mine
                      ? "bg-blue-600/90 text-white"
                      : "bg-neutral/90 text-neutral-50"
                  }`}
                >
                  {m.body && (
                    <div className='whitespace-pre-wrap break-words'>
                      {autolink(m.body)}
                    </div>
                  )}
                  <div className='mt-1 flex items-center gap-1 text-[10px] opacity-70'>
                    <span
                      className={mine ? "text-blue-100" : "text-neutral-300"}
                    >
                      {formatTime(m.created_at)}
                    </span>
                    {mine && (
                      <span className='ml-1'>
                        {m.provisional ? (
                          <LuCheck size={15} />
                        ) : (
                          <LuCheckCheck size={15} />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className='text-sm text-neutral-500'>No messages yet</div>
        )}

        {/* Inline typing bubble */}
        {peerTyping && (
          <div className='flex justify-start'>
            <div className='max-w-[60%] rounded-2xl px-3 py-2 bg-neutral-800 text-neutral-200'>
              <span className='inline-flex items-center gap-1'>
                <span className='w-1.5 h-1.5 rounded-full animate-bounce bg-neutral-400 [animation-delay:-0.2s]' />
                <span className='w-1.5 h-1.5 rounded-full animate-bounce bg-neutral-400' />
                <span className='w-1.5 h-1.5 rounded-full animate-bounce bg-neutral-400 [animation-delay:0.2s]' />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className='border-t border-base-300 p-3'>
        <div className='flex items-center gap-2'>
          <input
            value={text}
            onChange={(e) => handleTyping(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
            placeholder={`Message ${name}`}
            className='input input-bordered w/full'
          />
          <button onClick={onSend} className='btn btn-primary'>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
