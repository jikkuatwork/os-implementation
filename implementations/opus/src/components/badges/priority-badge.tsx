'use client'

import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { AlertTriangle, ArrowUp, ArrowDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export type Priority = 'critical' | 'high' | 'medium' | 'low'

interface PriorityBadgeProps {
  priority: Priority
  variant?: 'solid' | 'outline' | 'subtle'
  showIcon?: boolean
  showTooltip?: boolean
  className?: string
}

const PRIORITY_CONFIG: Record<
  Priority,
  {
    label: string
    description: string
    icon: typeof AlertTriangle
    colorClass: {
      solid: string
      outline: string
      subtle: string
    }
  }
> = {
  critical: {
    label: 'Critical',
    description: 'Requires immediate attention',
    icon: AlertTriangle,
    colorClass: {
      solid: 'bg-red-600 text-white hover:bg-red-700',
      outline: 'border-red-600 text-red-700 dark:text-red-400 border-2',
      subtle: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
    },
  },
  high: {
    label: 'High',
    description: 'High priority, address soon',
    icon: ArrowUp,
    colorClass: {
      solid: 'bg-orange-500 text-white hover:bg-orange-600',
      outline: 'border-orange-500 text-orange-600 dark:text-orange-400 border-2',
      subtle: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400',
    },
  },
  medium: {
    label: 'Medium',
    description: 'Normal priority',
    icon: Minus,
    colorClass: {
      solid: 'bg-yellow-500 text-white hover:bg-yellow-600',
      outline: 'border-yellow-500 text-yellow-600 dark:text-yellow-400 border-2',
      subtle: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
    },
  },
  low: {
    label: 'Low',
    description: 'Low priority, can wait',
    icon: ArrowDown,
    colorClass: {
      solid: 'bg-gray-500 text-white hover:bg-gray-600',
      outline: 'border-gray-500 text-gray-600 dark:text-gray-400 border-2',
      subtle: 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-400',
    },
  },
}

export function PriorityBadge({
  priority,
  variant = 'solid',
  showIcon = true,
  showTooltip = true,
  className,
}: PriorityBadgeProps) {
  const config = PRIORITY_CONFIG[priority]
  const Icon = config.icon
  const colorClass = config.colorClass[variant]

  const badge = (
    <Badge className={cn(colorClass, className)} data-testid={`priority-badge-${priority}`}>
      {showIcon && <Icon className="mr-1 h-3 w-3" />}
      {config.label}
    </Badge>
  )

  if (!showTooltip) {
    return badge
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{badge}</TooltipTrigger>
        <TooltipContent>
          <p className="text-sm font-medium">{config.label} Priority</p>
          <p className="text-muted-foreground text-xs">{config.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
