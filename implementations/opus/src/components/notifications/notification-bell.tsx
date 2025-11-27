'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Bell,
  FileText,
  Calendar,
  MessageSquare,
  TrendingUp,
  Mail,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { cn, formatRelativeTime } from '@/lib/utils'
import { notificationsRepository } from '@/lib/repositories/notifications'
import type { Notification, NotificationType } from '@/types/database'

// ============================================================================
// Notification Type Configuration
// ============================================================================

const NOTIFICATION_ICONS: Record<NotificationType, typeof Bell> = {
  deal_submitted: FileText,
  deal_status_changed: TrendingUp,
  meeting_scheduled: Calendar,
  comment_added: MessageSquare,
  classification_complete: CheckCircle2,
  monthly_report_ready: Mail,
  invitation_received: Mail,
}

const NOTIFICATION_COLORS: Record<NotificationType, string> = {
  deal_submitted: 'text-blue-600 dark:text-blue-400',
  deal_status_changed: 'text-green-600 dark:text-green-400',
  meeting_scheduled: 'text-purple-600 dark:text-purple-400',
  comment_added: 'text-yellow-600 dark:text-yellow-400',
  classification_complete: 'text-emerald-600 dark:text-emerald-400',
  monthly_report_ready: 'text-cyan-600 dark:text-cyan-400',
  invitation_received: 'text-pink-600 dark:text-pink-400',
}

// ============================================================================
// NotificationBell Component
// ============================================================================

interface NotificationBellProps {
  userId: string
  className?: string
}

export function NotificationBell({ userId, className }: NotificationBellProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)

  // Load notifications
  const loadNotifications = async () => {
    try {
      const [allNotifications, count] = await Promise.all([
        notificationsRepository.getByUser(userId),
        notificationsRepository.getUnreadCount(userId),
      ])
      setNotifications(allNotifications)
      setUnreadCount(count)
    } catch (error) {
      console.error('Failed to load notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  // Initial load
  useEffect(() => {
    loadNotifications()
  }, [userId])

  // Poll for new notifications every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      loadNotifications()
    }, 30000)

    return () => clearInterval(interval)
  }, [userId])

  // Handle notification click
  const handleNotificationClick = async (notification: Notification) => {
    // Mark as read
    if (!notification.is_read) {
      await notificationsRepository.markAsRead(notification.id)
      await loadNotifications()
    }

    // Navigate to entity
    if (notification.entity_type === 'deal' && notification.entity_id) {
      router.push(`/deals/${notification.entity_id}`)
    }

    setOpen(false)
  }

  // Handle mark all as read
  const handleMarkAllAsRead = async () => {
    try {
      await notificationsRepository.markAllAsRead(userId)
      await loadNotifications()
    } catch (error) {
      console.error('Failed to mark all as read:', error)
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn('relative h-9 w-9', className)}
          data-testid="notification-bell-btn"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 h-5 min-w-5 px-1 py-0 text-xs"
              data-testid="unread-count-badge"
            >
              {unreadCount > 99 ? '99+' : unreadCount}
            </Badge>
          )}
          <span className="sr-only">
            {unreadCount > 0
              ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`
              : 'Notifications'}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end" data-testid="notification-dropdown">
        <div className="flex items-center justify-between p-4">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMarkAllAsRead}
              data-testid="mark-all-read-btn"
            >
              Mark all read
            </Button>
          )}
        </div>
        <Separator />

        {loading ? (
          <div className="p-4 text-center text-sm text-muted-foreground">Loading...</div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8" data-testid="empty-state">
            <Bell className="h-12 w-12 text-muted-foreground/50 mb-2" />
            <p className="text-sm text-muted-foreground">No notifications</p>
            <p className="text-xs text-muted-foreground mt-1">
              You're all caught up!
            </p>
          </div>
        ) : (
          <ScrollArea className="h-[400px]">
            <div className="space-y-1 p-2">
              {notifications.map((notification) => {
                const Icon = NOTIFICATION_ICONS[notification.type]
                const iconColor = NOTIFICATION_COLORS[notification.type]

                return (
                  <button
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={cn(
                      'w-full rounded-md p-3 text-left transition-colors hover:bg-accent',
                      !notification.is_read && 'bg-muted/50'
                    )}
                    data-testid={`notification-${notification.id}`}
                  >
                    <div className="flex gap-3">
                      <div className={cn('mt-0.5', iconColor)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium leading-none">
                            {notification.title}
                          </p>
                          {!notification.is_read && (
                            <div className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0 mt-1" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatRelativeTime(notification.created_at)}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </ScrollArea>
        )}
      </PopoverContent>
    </Popover>
  )
}
