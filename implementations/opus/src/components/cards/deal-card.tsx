'use client'

import Link from 'next/link'
import { ArrowRight, Calendar, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge, StageBadge } from '@/components/badges'
import { AlignmentScore } from '@/components/alignment-score'
import type { Deal } from '@/types/database'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

interface DealCardProps {
  deal: Deal
  onClick?: () => void
  className?: string
  skeleton?: boolean
}

export function DealCard({ deal, onClick, className, skeleton = false }: DealCardProps) {
  if (skeleton) {
    return <DealCardSkeleton className={className} />
  }

  const submittedDate = deal.submitted_at
    ? new Date(deal.submitted_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Not submitted'

  return (
    <Card
      className={cn(
        'group hover:border-primary/50 transition-all duration-200 hover:shadow-lg',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      data-testid={`deal-card-${deal.id}`}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <CardTitle className="truncate text-lg">{deal.startup_name}</CardTitle>
            <CardDescription className="mt-1 line-clamp-2">{deal.one_liner}</CardDescription>
          </div>
          {deal.alignment_score !== null && (
            <div className="shrink-0">
              <AlignmentScore score={deal.alignment_score} size="sm" />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={deal.status} variant="solid" />
            <StageBadge stage={deal.current_stage} variant="outline" />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="text-muted-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{submittedDate}</span>
            </div>
            {deal.target_amount && (
              <div className="text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span>${(deal.target_amount / 1000000).toFixed(1)}M target</span>
              </div>
            )}
          </div>

          {/* Action */}
          <Link href={`/deals/${deal.id}`} onClick={(e) => e.stopPropagation()}>
            <Button
              variant="outline"
              size="sm"
              className="group-hover:bg-primary group-hover:text-primary-foreground w-full"
            >
              View Deal
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export function DealCardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn('', className)} data-testid="deal-card-skeleton">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-16" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </div>
          <Skeleton className="h-9 w-full" />
        </div>
      </CardContent>
    </Card>
  )
}
