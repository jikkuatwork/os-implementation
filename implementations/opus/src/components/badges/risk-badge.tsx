'use client'

import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Shield, ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react'
import { cn } from '@/lib/utils'

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'

interface RiskBadgeProps {
  risk: RiskLevel
  variant?: 'solid' | 'outline' | 'subtle'
  showIcon?: boolean
  showTooltip?: boolean
  className?: string
}

const RISK_CONFIG: Record<
  RiskLevel,
  {
    label: string
    description: string
    icon: typeof Shield
    colorClass: {
      solid: string
      outline: string
      subtle: string
    }
  }
> = {
  low: {
    label: 'Low Risk',
    description: 'Minimal risk factors identified',
    icon: ShieldCheck,
    colorClass: {
      solid: 'bg-green-500 text-white hover:bg-green-600',
      outline: 'border-green-500 text-green-600 dark:text-green-400 border-2',
      subtle: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
    },
  },
  medium: {
    label: 'Medium Risk',
    description: 'Some risk factors require monitoring',
    icon: ShieldQuestion,
    colorClass: {
      solid: 'bg-yellow-500 text-white hover:bg-yellow-600',
      outline: 'border-yellow-500 text-yellow-600 dark:text-yellow-400 border-2',
      subtle: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
    },
  },
  high: {
    label: 'High Risk',
    description: 'Significant risk factors present',
    icon: ShieldAlert,
    colorClass: {
      solid: 'bg-orange-500 text-white hover:bg-orange-600',
      outline: 'border-orange-500 text-orange-600 dark:text-orange-400 border-2',
      subtle: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400',
    },
  },
  critical: {
    label: 'Critical Risk',
    description: 'Severe risk factors, proceed with caution',
    icon: ShieldAlert,
    colorClass: {
      solid: 'bg-red-600 text-white hover:bg-red-700',
      outline: 'border-red-600 text-red-700 dark:text-red-400 border-2',
      subtle: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
    },
  },
}

export function RiskBadge({
  risk,
  variant = 'solid',
  showIcon = true,
  showTooltip = true,
  className,
}: RiskBadgeProps) {
  const config = RISK_CONFIG[risk]
  const Icon = config.icon
  const colorClass = config.colorClass[variant]

  const badge = (
    <Badge className={cn(colorClass, className)} data-testid={`risk-badge-${risk}`}>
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
          <p className="text-sm font-medium">{config.label}</p>
          <p className="text-muted-foreground text-xs">{config.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
