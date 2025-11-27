'use client'

import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import type { DealStatus } from '@/types/database'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: DealStatus
  variant?: 'solid' | 'outline' | 'subtle'
  showTooltip?: boolean
  className?: string
}

const STATUS_CONFIG: Record<
  DealStatus,
  {
    label: string
    description: string
    colorClass: {
      solid: string
      outline: string
      subtle: string
    }
  }
> = {
  draft: {
    label: 'Draft',
    description: 'Deal is being prepared and not yet submitted',
    colorClass: {
      solid: 'bg-gray-500 text-white hover:bg-gray-600',
      outline: 'border-gray-500 text-gray-700 dark:text-gray-300',
      subtle: 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300',
    },
  },
  submitted: {
    label: 'Submitted',
    description: 'Deal has been submitted for review',
    colorClass: {
      solid: 'bg-blue-500 text-white hover:bg-blue-600',
      outline: 'border-blue-500 text-blue-700 dark:text-blue-300',
      subtle: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    },
  },
  new: {
    label: 'New',
    description: 'Recently received deal awaiting initial review',
    colorClass: {
      solid: 'bg-cyan-500 text-white hover:bg-cyan-600',
      outline: 'border-cyan-500 text-cyan-700 dark:text-cyan-300',
      subtle: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300',
    },
  },
  reviewing: {
    label: 'Reviewing',
    description: 'Deal is under active review by the team',
    colorClass: {
      solid: 'bg-yellow-500 text-white hover:bg-yellow-600',
      outline: 'border-yellow-500 text-yellow-700 dark:text-yellow-300',
      subtle: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
    },
  },
  pass: {
    label: 'Pass',
    description: 'Decision made not to pursue this opportunity',
    colorClass: {
      solid: 'bg-red-500 text-white hover:bg-red-600',
      outline: 'border-red-500 text-red-700 dark:text-red-300',
      subtle: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
    },
  },
  meeting_scheduled: {
    label: 'Meeting Scheduled',
    description: 'Initial meeting or pitch scheduled with founders',
    colorClass: {
      solid: 'bg-purple-500 text-white hover:bg-purple-600',
      outline: 'border-purple-500 text-purple-700 dark:text-purple-300',
      subtle: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
    },
  },
  partner_review: {
    label: 'Partner Review',
    description: 'Deal is being reviewed by investment partners',
    colorClass: {
      solid: 'bg-indigo-500 text-white hover:bg-indigo-600',
      outline: 'border-indigo-500 text-indigo-700 dark:text-indigo-300',
      subtle: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
    },
  },
  due_diligence: {
    label: 'Due Diligence',
    description: 'Conducting detailed due diligence on the opportunity',
    colorClass: {
      solid: 'bg-orange-500 text-white hover:bg-orange-600',
      outline: 'border-orange-500 text-orange-700 dark:text-orange-300',
      subtle: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
    },
  },
  investment: {
    label: 'Investment',
    description: 'Successfully invested in this company',
    colorClass: {
      solid: 'bg-green-500 text-white hover:bg-green-600',
      outline: 'border-green-500 text-green-700 dark:text-green-300',
      subtle: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
    },
  },
  rejected: {
    label: 'Rejected',
    description: 'Deal was formally rejected',
    colorClass: {
      solid: 'bg-red-700 text-white hover:bg-red-800',
      outline: 'border-red-700 text-red-800 dark:text-red-400',
      subtle: 'bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-400',
    },
  },
  archived: {
    label: 'Archived',
    description: 'Deal has been archived',
    colorClass: {
      solid: 'bg-gray-400 text-white hover:bg-gray-500',
      outline: 'border-gray-400 text-gray-600 dark:text-gray-400',
      subtle: 'bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    },
  },
}

export function StatusBadge({
  status,
  variant = 'solid',
  showTooltip = true,
  className,
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  const colorClass = config.colorClass[variant]

  const badge = (
    <Badge
      className={cn(colorClass, variant === 'outline' ? 'border-2' : '', className)}
      data-testid={`status-badge-${status}`}
    >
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
          <p className="text-sm font-medium">{config.label}</p>
          <p className="text-muted-foreground text-xs">{config.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
