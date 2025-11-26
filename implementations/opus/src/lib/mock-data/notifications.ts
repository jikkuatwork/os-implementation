import type { Notification, NotificationType } from "@/types/database";

export const mockNotifications: Notification[] = [
  {
    id: "notif-001",
    user_id: "user-vc-001",
    type: "deal_submitted" as NotificationType,
    title: "New Deal Submitted",
    message: "HealthSync has submitted a new deal for your review.",
    entity_type: "deal",
    entity_id: "deal-003",
    is_read: false,
    read_at: null,
    created_at: "2024-06-10T08:05:00Z",
    expires_at: "2024-07-10T08:05:00Z",
  },
  {
    id: "notif-002",
    user_id: "user-vc-001",
    type: "deal_status_changed" as NotificationType,
    title: "Deal Status Updated",
    message: "CodeShip Labs has been moved to Partner Review.",
    entity_type: "deal",
    entity_id: "deal-004",
    is_read: false,
    read_at: null,
    created_at: "2024-06-10T10:05:00Z",
    expires_at: "2024-07-10T10:05:00Z",
  },
  {
    id: "notif-003",
    user_id: "user-vc-001",
    type: "comment_added" as NotificationType,
    title: "New Comment",
    message: 'David Park commented on NeuralFlow AI: "Agreed. The enterprise traction is impressive..."',
    entity_type: "deal",
    entity_id: "deal-001",
    is_read: true,
    read_at: "2024-05-06T12:00:00Z",
    created_at: "2024-05-06T11:30:00Z",
    expires_at: "2024-06-06T11:30:00Z",
  },
  {
    id: "notif-004",
    user_id: "user-vc-002",
    type: "deal_status_changed" as NotificationType,
    title: "Deal Status Updated",
    message: "CodeShip Labs has been moved to Partner Review.",
    entity_type: "deal",
    entity_id: "deal-004",
    is_read: false,
    read_at: null,
    created_at: "2024-06-10T10:05:00Z",
    expires_at: "2024-07-10T10:05:00Z",
  },
  {
    id: "notif-005",
    user_id: "user-vc-004",
    type: "meeting_scheduled" as NotificationType,
    title: "Meeting Scheduled",
    message: "Meeting with GreenGrid Energy scheduled for next Tuesday.",
    entity_type: "deal",
    entity_id: "deal-002",
    is_read: false,
    read_at: null,
    created_at: "2024-06-08T16:30:00Z",
    expires_at: "2024-07-08T16:30:00Z",
  },
  {
    id: "notif-006",
    user_id: "user-founder-001",
    type: "deal_status_changed" as NotificationType,
    title: "Application Status Updated",
    message: "Your application to Horizon Ventures is now under review.",
    entity_type: "deal",
    entity_id: "deal-001",
    is_read: true,
    read_at: "2024-05-05T12:00:00Z",
    created_at: "2024-05-05T11:00:00Z",
    expires_at: "2024-06-05T11:00:00Z",
  },
  {
    id: "notif-007",
    user_id: "user-founder-002",
    type: "meeting_scheduled" as NotificationType,
    title: "Meeting Scheduled",
    message: "Catalyst Capital has scheduled a meeting with you for next Tuesday.",
    entity_type: "deal",
    entity_id: "deal-002",
    is_read: false,
    read_at: null,
    created_at: "2024-06-08T16:30:00Z",
    expires_at: "2024-07-08T16:30:00Z",
  },
];

export function getNotificationsByUser(userId: string): Notification[] {
  return mockNotifications
    .filter((n) => n.user_id === userId)
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
}

export function getUnreadNotificationsByUser(userId: string): Notification[] {
  return mockNotifications
    .filter((n) => n.user_id === userId && !n.is_read)
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
}

export function getUnreadCount(userId: string): number {
  return mockNotifications.filter((n) => n.user_id === userId && !n.is_read)
    .length;
}
