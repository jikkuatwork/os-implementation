'use client'

import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import type { FundingStage } from '@/types/database'
import { cn } from '@/lib/utils'

interface StageBadgeProps {
  stage: FundingStage
  variant?: 'solid' | 'outline' | 'subtle'
  showTooltip?: boolean
  className?: string
}

const STAGE_CONFIG: Record<
  FundingStage,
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
  pre_seed: {
    label: 'Pre-Seed',
    description: 'Very early stage, often founder funding',
    colorClass: {
      solid: 'bg-violet-500 text-white hover:bg-violet-600',
      outline: 'border-violet-500 text-violet-600 dark:text-violet-400 border-2',
      subtle: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400',
    },
  },
  seed: {
    label: 'Seed',
    description: 'Initial funding to validate product-market fit',
    colorClass: {
      solid: 'bg-blue-500 text-white hover:bg-blue-600',
      outline: 'border-blue-500 text-blue-600 dark:text-blue-400 border-2',
      subtle: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
    },
  },
  series_a: {
    label: 'Series A',
    description: 'Optimizing product and scaling user base',
    colorClass: {
      solid: 'bg-cyan-500 text-white hover:bg-cyan-600',
      outline: 'border-cyan-500 text-cyan-600 dark:text-cyan-400 border-2',
      subtle: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-400',
    },
  },
  series_b: {
    label: 'Series B',
    description: 'Scaling the business beyond early adopters',
    colorClass: {
      solid: 'bg-teal-500 text-white hover:bg-teal-600',
      outline: 'border-teal-500 text-teal-600 dark:text-teal-400 border-2',
      subtle: 'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400',
    },
  },
  series_c: {
    label: 'Series C',
    description: 'Scaling aggressively, expanding market reach',
    colorClass: {
      solid: 'bg-green-500 text-white hover:bg-green-600',
      outline: 'border-green-500 text-green-600 dark:text-green-400 border-2',
      subtle: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
    },
  },
  series_d_plus: {
    label: 'Series D+',
    description: 'Late stage funding, preparing for exit',
    colorClass: {
      solid: 'bg-emerald-600 text-white hover:bg-emerald-700',
      outline: 'border-emerald-600 text-emerald-700 dark:text-emerald-400 border-2',
      subtle: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
    },
  },
  growth: {
    label: 'Growth',
    description: 'Growth equity for established companies',
    colorClass: {
      solid: 'bg-lime-600 text-white hover:bg-lime-700',
      outline: 'border-lime-600 text-lime-700 dark:text-lime-400 border-2',
      subtle: 'bg-lime-100 text-lime-700 dark:bg-lime-950 dark:text-lime-400',
    },
  },
  ipo: {
    label: 'IPO',
    description: 'Preparing for or completed public offering',
    colorClass: {
      solid: 'bg-amber-500 text-white hover:bg-amber-600',
      outline: 'border-amber-500 text-amber-600 dark:text-amber-400 border-2',
      subtle: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
    },
  },
}

export function StageBadge({
  stage,
  variant = 'solid',
  showTooltip = true,
  className,
}: StageBadgeProps) {
  const config = STAGE_CONFIG[stage]
  const colorClass = config.colorClass[variant]

  const badge = (
    <Badge className={cn(colorClass, className)} data-testid={`stage-badge-${stage}`}>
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
