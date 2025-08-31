// services/chat/hooks/useTyping.ts
import { useCallback, useEffect, useRef } from 'react';
import type { ThreadID, UserID } from './types';

type Opts = {
  thread_id: ThreadID;
  recipient_id: UserID;
  start: (args: { thread_id: ThreadID; recipient_id: UserID }) => void;
  stop: (args: { thread_id: ThreadID; recipient_id: UserID }) => void;
  /**
   * ms to wait after the last keypress before sending typing_stop
   * @default 1200
   */
  debounceMs?: number;
  /**
   * minimum interval between consecutive typing_start signals
   * (guards against spamming start) @default 2000
   */
  minStartIntervalMs?: number;
};

/**
 * Usage:
 * const typing = useTyping({
 *   thread_id,
 *   recipient_id: thread.peer.id,
 *   start: typingStart,
 *   stop: typingStop,
 * });
 * <input onChange={(e)=>{ setText(e.target.value); typing.onType(); }} />
 */
export function useTyping({ thread_id, recipient_id, start, stop, debounceMs = 1200, minStartIntervalMs = 2000 }: Opts) {
  const timerRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  const lastStartAtRef = useRef(0);

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const sendStart = useCallback(() => {
    const now = Date.now();
    if (!startedRef.current || now - lastStartAtRef.current > minStartIntervalMs) {
      start({ thread_id, recipient_id });
      startedRef.current = true;
      lastStartAtRef.current = now;
    }
  }, [recipient_id, start, thread_id, minStartIntervalMs]);

  const sendStop = useCallback(() => {
    if (startedRef.current) {
      stop({ thread_id, recipient_id });
      startedRef.current = false;
    }
  }, [recipient_id, stop, thread_id]);

  // call this on each keypress / onChange
  const onType = useCallback(() => {
    sendStart();
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      sendStop();
      timerRef.current = null;
    }, debounceMs) as unknown as number;
  }, [debounceMs, sendStart, sendStop]);

  // manual flush (e.g., onBlur / submit)
  const flushStop = useCallback(() => {
    clearTimer();
    sendStop();
  }, [sendStop]);

  // cleanup on unmount or when deps change
  useEffect(() => {
    return () => {
      clearTimer();
      if (startedRef.current) sendStop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thread_id, recipient_id]);

  return { onType, flushStop } as const;
}
