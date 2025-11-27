'use client'

import { DealStatus, DEAL_STATUS_LABELS } from '@/types/database'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  Circle,
  CheckCircle2,
  Clock,
  FileSearch,
  Users,
  FileText,
  ThumbsUp,
  XCircle,
  Archive,
} from 'lucide-react'

interface StatusBadgeProps {
  status: DealStatus
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
  className?: string
}

const STATUS_CONFIG: Record<
  DealStatus,
  {
    icon: typeof Circle
    className: string
  }
> = {
  draft: {
    icon: FileText,
    className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  },
  submitted: {
    icon: Circle,
    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  },
  new: {
    icon: FileSearch,
    className: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  },
  reviewing: {
    icon: Clock,
    className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  },
  pass: {
    icon: ThumbsUp,
    className: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
  },
  meeting_scheduled: {
    icon: Users,
    className: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
  },
  partner_review: {
    icon: FileText,
    className: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  },
  due_diligence: {
    icon: FileSearch,
    className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  },
  investment: {
    icon: CheckCircle2,
    className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  },
  rejected: {
    icon: XCircle,
    className: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  },
  archived: {
    icon: Archive,
    className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  },
}

const SIZE_CLASSES = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-1',
  lg: 'text-base px-3 py-1.5',
}

const ICON_SIZES = {
  sm: 'h-3 w-3',
  md: 'h-3.5 w-3.5',
  lg: 'h-4 w-4',
}

export function StatusBadge({ status, size = 'md', showIcon = true, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  const Icon = config.icon
  const label = DEAL_STATUS_LABELS[status]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        SIZE_CLASSES[size],
        config.className,
        className
      )}
    >
      {showIcon && <Icon className={ICON_SIZES[size]} />}
      {label}
    </span>
  )
}
