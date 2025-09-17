// ws/client.ts
import {
  setTyping,
  setUnread,
  upgradeMessageFromCreated,
  upsertThread,
} from "../chat/slice";
import type { MessageItem, ThreadItem } from "../chat/types";
import {
  prependNotification,
  type NotificationItem,
} from "../notification/slice";

import { setOfferReload } from "../order/offer/slice";
import { setRequestReload } from "../order/request/slice";

import { store } from "../store";

type Envelope =
  | { type: "user_request"; payload: any }
  | { type: "ping"; ts: number };

function withToken(baseWsUrl: string, token?: string) {
  const url = new URL(baseWsUrl);
  if (token) url.searchParams.set("token", token);
  return url.toString();
}

export class WsClient {
  ws?: WebSocket;
  baseUrl: string;
  private lastToken?: string;

  private retry = 0;
  private reconnectTimer?: number;
  private heartbeatTimer?: number;
  private queue: Envelope[] = [];

  private typingTimers: Record<string, number | undefined> = {};

  constructor(baseUrl: string) {
    this.baseUrl = baseWsUrlNoTrailing(baseUrl);
  }

  connect(token?: string) {
    if (token) this.lastToken = token;
    const url = withToken(this.baseUrl, this.lastToken);

    try {
      this.ws = new WebSocket(url);
    } catch {
      this.scheduleReconnect();
      return;
    }

    this.ws.onopen = () => {
      this.retry = 0;
      // flush queued frames
      while (this.queue.length && this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(this.queue.shift()));
      }
      this.startHeartbeat();
    };

    this.ws.onmessage = (e) => {
      try {
        const evt = JSON.parse(e.data);
        this.route(evt);
      } catch {
        /* ignore */
      }
    };

    this.ws.onerror = () => {
      try {
        this.ws?.close();
      } catch {}
    };

    this.ws.onclose = () => {
      this.stopHeartbeat();
      this.scheduleReconnect();
    };
  }

  disconnect() {
    this.stopHeartbeat();
    if (this.reconnectTimer) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = undefined;
    }
    for (const k of Object.keys(this.typingTimers)) {
      if (this.typingTimers[k]) window.clearTimeout(this.typingTimers[k]);
      this.typingTimers[k] = undefined;
    }
    try {
      this.ws?.close();
    } catch {}
    this.ws = undefined;
  }

  setAuthToken(token: string) {
    this.lastToken = token;
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.disconnect();
      this.connect(); // reuse lastToken
    }
  }

  private scheduleReconnect() {
    if (this.reconnectTimer) return;
    const delay = Math.min(30000, 500 * 2 ** this.retry++);
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer && window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = undefined;
      this.connect(); // reuse lastToken
    }, delay);
  }

  private startHeartbeat() {
    this.stopHeartbeat();
    this.heartbeatTimer = window.setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send(
          JSON.stringify({ type: "ping", ts: Date.now() } as Envelope)
        );
      }
    }, 25000);
  }

  private stopHeartbeat() {
    if (this.heartbeatTimer) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = undefined;
    }
  }

  private route(evt: any) {
    const { type, payload } = evt || {};

    switch (type) {
      // Thread snapshot matches ThreadItem DTO
      case "chat.thread.updated": {
        const th = payload as Partial<ThreadItem>;
        if (!th?.id) {
          if (import.meta.env.DEV)
            console.warn(
              "[ws] chat.thread.updated missing thread_id:",
              payload
            );
          break; // skip bad frame
        }
        // Optionally ensure nested shapes exist
        const safe: ThreadItem = {
          id: th.id,
          peer: th.peer ?? { id: "", display_name: "" },
          last: th.last ?? undefined,
          unread: typeof th.unread === "number" ? th.unread : 0,
        };
        store.dispatch(upsertThread(safe));
        break;
      }

      case "chat.message.provisioned": {
        // Ensure message has an id
        const m = payload as Partial<MessageItem>;
        if (!m?.id) {
          if (import.meta.env.DEV)
            console.warn("[ws] chat.message.provisioned missing id:", payload);
          break;
        }
        store.dispatch(
          upgradeMessageFromCreated({ created: m as MessageItem })
        );
        break;
      }

      // (Optional) if server ever sends a final created event with same DTO
      case "chat.message.created": {
        const created: MessageItem = payload as MessageItem;
        store.dispatch(upgradeMessageFromCreated({ created }));
        break;
      }

      case "chat.message.read": {
        store.dispatch(
          setUnread({
            thread_id: payload.thread_id,
            unread: Math.max(0, payload.unread ?? 0),
          })
        );
        break;
      }

      case "chat.typing.start": {
        const thread_id = payload.thread_id as string;
        store.dispatch(setTyping({ thread_id, value: true }));
        // auto-clear after 4s if no stop
        this.resetTypingTimer(thread_id, 4000);
        break;
      }

      case "chat.typing.stop": {
        const thread_id = payload.thread_id as string;
        if (this.typingTimers[thread_id]) {
          window.clearTimeout(this.typingTimers[thread_id]);
          this.typingTimers[thread_id] = undefined;
        }
        store.dispatch(setTyping({ thread_id, value: false }));
        break;
      }

      case "notification": {
        const n = payload as NotificationItem;

        console.log(n);
        store.dispatch(prependNotification(n));
        break;
      }

      case "request_created": {
        store.dispatch(setRequestReload(true))
        break;
      }

      case "request_bid": {
        store.dispatch(setOfferReload(true))
        break;
      }

      case "ack":
      case "pong":
      default:
        break;
    }
  }

  private resetTypingTimer(threadId: string, ms: number) {
    if (this.typingTimers[threadId])
      window.clearTimeout(this.typingTimers[threadId]);
    this.typingTimers[threadId] = window.setTimeout(() => {
      store.dispatch(setTyping({ thread_id: threadId, value: false }));
      this.typingTimers[threadId] = undefined;
    }, ms);
  }

  /** client → server frames, queued if socket not open */
  sendDirect(payload: any) {
    const frame: Envelope = { type: "user_request", payload };
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(frame));
    } else {
      this.queue.push(frame);
    }
  }
}

function baseWsUrlNoTrailing(url: string) {
  return url.replace(/\/+$/, "");
}

export const ws = new WsClient("wss://api-dev.onward.co.id/ws");
