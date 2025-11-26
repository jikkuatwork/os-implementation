/**
 * Notifications Repository
 *
 * Repository pattern for accessing notification data.
 * Currently uses mock data; will be replaced with Supabase in backend phase.
 */

import type { Notification, NotificationType } from "@/types/database";
import {
  mockNotifications,
  getNotificationsByUser as getMockNotificationsByUser,
  getUnreadNotificationsByUser as getMockUnreadByUser,
  getUnreadCount as getMockUnreadCount,
} from "@/lib/mock-data";

const delay = (ms: number = 100) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export interface NotificationsRepository {
  getById(id: string): Promise<Notification | null>;
  getByUser(userId: string): Promise<Notification[]>;
  getUnreadByUser(userId: string): Promise<Notification[]>;
  getUnreadCount(userId: string): Promise<number>;
  markAsRead(id: string): Promise<Notification>;
  markAllAsRead(userId: string): Promise<void>;
  create(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    entityType?: string,
    entityId?: string
  ): Promise<Notification>;
  delete(id: string): Promise<void>;
}

export const notificationsRepository: NotificationsRepository = {
  async getById(id: string): Promise<Notification | null> {
    await delay();
    const notification = mockNotifications.find((n) => n.id === id);
    return notification ?? null;
  },

  async getByUser(userId: string): Promise<Notification[]> {
    await delay();
    return getMockNotificationsByUser(userId);
  },

  async getUnreadByUser(userId: string): Promise<Notification[]> {
    await delay();
    return getMockUnreadByUser(userId);
  },

  async getUnreadCount(userId: string): Promise<number> {
    await delay(50);
    return getMockUnreadCount(userId);
  },

  async markAsRead(id: string): Promise<Notification> {
    await delay(200);
    const notification = mockNotifications.find((n) => n.id === id);
    if (!notification) {
      throw new Error(`Notification not found: ${id}`);
    }
    const updated: Notification = {
      ...notification,
      is_read: true,
      read_at: new Date().toISOString(),
    };
    return updated;
  },

  async markAllAsRead(userId: string): Promise<void> {
    await delay(200);
    // In mock mode, we don't persist
  },

  async create(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    entityType?: string,
    entityId?: string
  ): Promise<Notification> {
    await delay(200);
    const now = new Date().toISOString();
    const notification: Notification = {
      id: `notif-${Date.now()}`,
      user_id: userId,
      type,
      title,
      message,
      entity_type: entityType ?? null,
      entity_id: entityId ?? null,
      is_read: false,
      read_at: null,
      created_at: now,
      expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
    };
    return notification;
  },

  async delete(id: string): Promise<void> {
    await delay(200);
    // In mock mode, we don't persist
  },
};
