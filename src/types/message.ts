import { ID, Timestamp, FileAttachment } from './common';

export type ConversationStatus = 'active' | 'archived' | 'deleted';
export type MessageType = 'text' | 'file' | 'system' | 'ai_result' | 'payment';

export interface Conversation extends Timestamp {
  id: ID;
  participantIds: ID[];
  projectId?: ID;
  projectTitle?: string;
  lastMessage?: Message;
  unreadCount: number;
  status: ConversationStatus;
  isPinned: boolean;
}

export interface ConversationWithDetails extends Conversation {
  participants: {
    id: ID;
    name: string;
    avatar?: string;
    role: string;
    isOnline: boolean;
    lastSeenAt?: string;
  }[];
}

export interface Message extends Timestamp {
  id: ID;
  conversationId: ID;
  senderId: ID;
  senderName: string;
  senderAvatar?: string;
  type: MessageType;
  content: string;
  attachments: FileAttachment[];
  isRead: boolean;
  readBy: { userId: ID; readAt: string }[];
  replyTo?: ID;
  isEdited: boolean;
  isDeleted: boolean;
}
