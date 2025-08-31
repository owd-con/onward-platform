import { useEffect, useMemo, useRef } from "react";
import { shallowEqual, useSelector } from "react-redux";

import { useChat } from "@/services/chat/hooks";
import { selectAllThreads } from "@/services/chat/slice";
import type { ThreadID } from "@/services/chat/types";
import type { RootState } from "@/services/store";

type Props = {
  activeThreadId?: ThreadID;
  onSelect: (threadId: ThreadID) => void;
};

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

const toTitleCase = (str: string) =>
  str.replace(
    /\w\S*/g,
    (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
  );

const relativeTime = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return d.toLocaleDateString();
};

export function ThreadList({ activeThreadId, onSelect }: Props) {
  const { getChatThreads, getChatThreadsResult } = useChat();
  const didFetch = useRef(false);

  // ✅ Memoized: returns the SAME array ref when threads slice hasn't changed
  const threads = useSelector(selectAllThreads, shallowEqual);

  // ✅ Use the slice object directly (stable reference from store).
  // Avoid rebuilding a new map object each render.
  const typingByThread = useSelector(
    (s: RootState) => s.chat.typing || {},
    shallowEqual
  );

  useEffect(() => {
    if (didFetch.current) return;
    didFetch.current = true;
    void getChatThreads({ limit: 30 });
  }, [getChatThreads]);

  const isLoading = getChatThreadsResult.isFetching && threads.length === 0;

  const content = useMemo(() => {
    if (isLoading) {
      return (
        <div className='p-4 space-y-2'>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className='flex items-center gap-3'>
              <div className='h-10 w-10 rounded-full bg-neutral-800 animate-pulse' />
              <div className='flex-1 space-y-2'>
                <div className='h-3 w-1/3 rounded bg-neutral-800 animate-pulse' />
                <div className='h-3 w-2/3 rounded bg-neutral-800 animate-pulse' />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (!threads.length) {
      return (
        <div className='p-4 text-sm text-neutral-500'>No conversations yet</div>
      );
    }

    return threads.map((t) => {
      const active = t.id === activeThreadId;
      const name = t.peer?.display_name || "Unknown";
      const typing = Boolean(typingByThread[t.id]);
      const preview = typing ? "typing…" : t.last?.preview ?? "";
      const when = typing ? "" : relativeTime(t.last?.at);

      return (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={[
            "w-full flex items-center gap-3 px-3 py-2 cursor-pointer rounded-xl text-left transition-colors",
            active ? "bg-base-300" : "hover:bg-base-300/50",
          ].join(" ")}
        >
          {/* avatar */}
          {t.peer?.avatar_url ? (
            <img
              src={t.peer.avatar_url}
              alt={name}
              className='h-10 w-10 rounded-full object-cover flex-shrink-0'
            />
          ) : (
            <div className='h-10 w-10 rounded-full bg-neutral-700 text-gray-50 grid place-items-center text-sm font-semibold flex-shrink-0'>
              {initials(name) || "U"}
            </div>
          )}

          {/* text */}
          <div className='min-w-0 flex-1'>
            <div className='flex items-center gap-2'>
              <div className='truncate font-medium'>{toTitleCase(name)}</div>
              {t.unread > 0 && !typing && (
                <span className='ml-auto inline-flex items-center justify-center rounded-full bg-blue-600 text-white text-xs px-2 py-0.5'>
                  {t.unread}
                </span>
              )}
            </div>
            <div
              className={`mt-0.5 flex items-center gap-2 text-xs ${
                typing ? "text-blue-400" : "text-neutral-400"
              }`}
            >
              <span className='truncate max-w-[14rem] sm:max-w-[18rem]'>
                {preview}
              </span>
              {when && <span className='ml-auto shrink-0'>{when}</span>}
            </div>
          </div>
        </button>
      );
    });
  }, [threads, typingByThread, activeThreadId, isLoading, onSelect]);

  return <aside className='w-full h-full overflow-y-auto p-2'>{content}</aside>;
}

export default ThreadList;
