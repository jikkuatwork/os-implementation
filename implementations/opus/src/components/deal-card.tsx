'use client'

import { Deal, DealStatus, DEAL_STATUS_LABELS, FUNDING_STAGE_LABELS } from '@/types/database'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/status-badge'
import { AlignmentScore } from '@/components/alignment-score'
import { Calendar, DollarSign, Building2, ArrowRight, Star, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DealCardProps {
  deal: Deal
  onViewDetails?: () => void
  className?: string
  featured?: boolean
}

export function DealCard({ deal, onViewDetails, className, featured }: DealCardProps) {
  const formatAmount = (amount: number) => {
    if (amount >= 1_000_000) {
      return `$${(amount / 1_000_000).toFixed(1)}M`
    }
    if (amount >= 1_000) {
      return `$${(amount / 1_000).toFixed(0)}K`
    }
    return `$${amount}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <Card
      className={cn(
        'group overflow-hidden transition-all duration-200 hover:shadow-lg',
        featured && 'ring-primary/20 ring-2',
        className
      )}
    >
      {featured && (
        <div className="bg-primary/10 text-primary flex items-center gap-2 px-4 py-1.5 text-sm">
          <Star className="fill-primary h-3.5 w-3.5" />
          <span className="font-medium">Featured Deal</span>
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="group-hover:text-primary truncate text-lg font-semibold transition-colors">
              {deal.title}
            </h3>
            <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">{deal.description}</p>
          </div>
          <StatusBadge status={deal.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Key metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="text-muted-foreground h-4 w-4" />
            <span className="font-medium">{formatAmount(deal.amount_seeking)}</span>
            <span className="text-muted-foreground">seeking</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Building2 className="text-muted-foreground h-4 w-4" />
            <span className="truncate">{FUNDING_STAGE_LABELS[deal.funding_stage]}</span>
          </div>
        </div>

        {/* Alignment Score */}
        {deal.alignment_score !== undefined && deal.alignment_score !== null && (
          <div className="border-t pt-2">
            <AlignmentScore score={deal.alignment_score} size="sm" showLabel />
          </div>
        )}

        {/* Tags */}
        {deal.tags && deal.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {deal.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {deal.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{deal.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t pt-2">
          <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
            <Calendar className="h-3.5 w-3.5" />
            <span>Created {formatDate(deal.created_at)}</span>
          </div>
          {onViewDetails && (
            <Button variant="ghost" size="sm" onClick={onViewDetails} className="h-8 text-xs">
              View Details
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
