import { ID, Timestamp } from './common';

export type NotificationType =
  | 'project_update' | 'task_assigned' | 'milestone_completed'
  | 'payment_received' | 'payment_released' | 'message_received'
  | 'review_received' | 'expert_matched' | 'ai_result_ready'
  | 'system_announcement' | 'verification_update';

export type NotificationChannel = 'in_app' | 'email' | 'sms' | 'push';

export interface Notification extends Timestamp {
  id: ID;
  userId: ID;
  type: NotificationType;
  title: string;
  titleKo: string;
  message: string;
  messageKo: string;
  isRead: boolean;
  readAt?: string;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: Record<string, unknown>;
  channels: NotificationChannel[];
}

export interface NotificationPreferences {
  userId: ID;
  channels: {
    inApp: boolean;
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  categories: {
    [key in NotificationType]: {
      enabled: boolean;
      channels: NotificationChannel[];
    };
  };
  digestMode: 'instant' | 'hourly' | 'daily';
  quietHours?: { start: string; end: string; timezone: string };
}
