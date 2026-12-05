export type NotificationType = 'join_request' | 'request_update' | 'session_reminder' | 'assignment_due';

export interface NotificationRecord {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  readAt?: string;
  createdAt: string;
}

export interface NotificationsModule {
  list(userId: string, unreadOnly?: boolean): Promise<NotificationRecord[]>;
  markRead(userId: string, notificationId: string): Promise<void>;
}
