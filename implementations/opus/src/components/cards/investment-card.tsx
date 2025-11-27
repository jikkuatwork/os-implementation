'use client'

import Link from 'next/link'
import { DollarSign, Calendar, TrendingUp, Building2, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StageBadge } from '@/components/badges'
import type { Investment } from '@/types/database'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

interface InvestmentCardProps {
  investment: Investment
  startupName?: string
  onClick?: () => void
  className?: string
  skeleton?: boolean
}

export function InvestmentCard({
  investment,
  startupName,
  onClick,
  className,
  skeleton = false,
}: InvestmentCardProps) {
  if (skeleton) {
    return <InvestmentCardSkeleton className={className} />
  }

  const investmentDate = new Date(investment.investment_date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(2)}M`
    }
    if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`
    }
    return `$${amount.toLocaleString()}`
  }

  const statusColor = {
    active: 'bg-green-500 text-white',
    exited: 'bg-blue-500 text-white',
    written_off: 'bg-gray-500 text-white',
  }

  return (
    <Card
      className={cn(
        'group hover:border-primary/50 transition-all duration-200 hover:shadow-lg',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      data-testid={`investment-card-${investment.id}`}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <CardTitle className="truncate text-lg">
              {startupName || `Investment ${investment.id.slice(0, 8)}`}
            </CardTitle>
            <CardDescription className="mt-1">
              {investment.round_name || investment.investment_type}
            </CardDescription>
          </div>
          {investment.is_lead_investor && (
            <Badge variant="default" className="shrink-0">
              Lead
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Amount */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{formatCurrency(investment.amount)}</span>
            <Badge className={statusColor[investment.status]} variant="secondary">
              {investment.status}
            </Badge>
          </div>

          {/* Details */}
          <div className="space-y-2 text-sm">
            <div className="text-muted-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Invested {investmentDate}</span>
            </div>

            {investment.post_money_valuation && (
              <div className="text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span>Post-money: {formatCurrency(investment.post_money_valuation)}</span>
              </div>
            )}

            {investment.ownership_percentage && (
              <div className="text-muted-foreground flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                <span>{investment.ownership_percentage.toFixed(2)}% ownership</span>
              </div>
            )}

            {investment.round_stage && (
              <div className="mt-2">
                <StageBadge stage={investment.round_stage} variant="subtle" />
              </div>
            )}
          </div>

          {/* Action */}
          <Link href={`/investments/${investment.id}`} onClick={(e) => e.stopPropagation()}>
            <Button
              variant="outline"
              size="sm"
              className="group-hover:bg-primary group-hover:text-primary-foreground w-full"
            >
              View Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export function InvestmentCardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn('', className)} data-testid="investment-card-skeleton">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-6 w-12 shrink-0" />
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-6 w-16" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
            <Skeleton className="h-6 w-20" />
          </div>
          <Skeleton className="h-9 w-full" />
        </div>
      </CardContent>
    </Card>
  )
}
