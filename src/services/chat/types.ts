export type UserID = string;
export type ThreadID = string;
export type MessageID = string;
export type ClientMsgID = string;

// Handy re-use
export type UserBasic = {
  id: UserID;
  display_name: string;
  avatar_url?: string | null;
};

export type MessagePreview = {
  id: MessageID;
  at: string; // RFC3339
  sender_id: UserID;
  preview: string;
};

export type ThreadItem = {
  id: ThreadID;
  peer: UserBasic;
  last?: MessagePreview;
  unread: number;
};

export type MessageItem = {
  id: MessageID; // ULID
  thread_id: ThreadID;
  client_msg_id?: ClientMsgID;
  sender_id: UserID;
  recipient_id: UserID;
  body?: string | null;
  attachment_url?: string | null;
  mime_type?: string | null;
  created_at: string; // RFC3339
  delivered_at?: string | null;
  read_at?: string | null;

  // client-only flag for optimistic UI
  provisional?: boolean;
};

// (Optional) List response shape for /chat/threads
export type ThreadsListResponse = {
  items: ThreadItem[];
  next_cursor?: string | null; // RFC3339 or null
};
