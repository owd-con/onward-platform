import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import { MessageEmpty } from "@/assets/icons";
import { useChat } from "@/services/chat/hooks";
import { ThreadList } from "./section/thread";
import { ThreadDetail } from "./section/thread.detail";

import type { ThreadID, ThreadItem } from "@/services/chat/types";
import type { RootState } from "@/services/store";
import EmptySection from "../../components/empty";

const selectThreadById = (
  state: RootState,
  id?: ThreadID
): ThreadItem | undefined =>
  id ? (state.chat?.threads?.entities[id] as ThreadItem) : undefined;

const EmptyState = () => (
  <div className='flex flex-col items-center justify-center h-full w-full text-neutral-500 space-y-3'>
    <EmptySection
      title='Select a conversation'
      icon={<MessageEmpty className='w-34 h-34 opacity-40' />}
    />
  </div>
);

const LoadingState = () => (
  <div className='flex flex-col items-center justify-center h-full w-full text-neutral-500 space-y-3'>
    <div className='text-lg'>Loading conversation…</div>
  </div>
);

const MessageScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const [searchParams] = useSearchParams();
  const { createChatThreads } = useChat();

  const [activeThreadId, setActiveThreadId] = useState<ThreadID | undefined>(
    undefined
  );
  const activeThread = useSelector((s: RootState) =>
    selectThreadById(s, activeThreadId)
  );

  const rightPane = useMemo(() => {
    if (!activeThreadId) return <EmptyState />;
    if (!activeThread) return <LoadingState />;
    return <ThreadDetail threadId={activeThreadId} />;
  }, [activeThreadId, activeThread]);

  // Sync URL param to state
  useEffect(() => {
    if (id && id !== activeThreadId) setActiveThreadId(id);
  }, [id, activeThreadId]);

  // Handle user_id param to start a new chat
  useEffect(() => {
    const userId = searchParams.get("user_id");
    if (!userId) return;

    (async () => {
      try {
        const threadid = await createChatThreads({
          payload: { user_id: userId },
        });
        if (threadid) {
          searchParams.delete("user_id");
          navigate(`/a/message/${threadid}`, { replace: true });
        }
      } catch (err) {
        console.error("Failed to start thread:", err);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='h-full flex'>
      <aside className='w-80 border-r border-base-300 bg-base-100'>
        <ThreadList
          activeThreadId={activeThreadId}
          onSelect={(id: string) => navigate(`/a/message/${id}`)}
        />
      </aside>

      <main className='flex-1 flex items-stretch justify-stretch'>
        {rightPane}
      </main>
    </div>
  );
};

export default MessageScreen;
