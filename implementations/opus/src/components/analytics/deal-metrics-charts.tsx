'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import type { Deal, DealStatus } from '@/types/database'

// ============================================================================
// Types
// ============================================================================

interface DealMetricsChartsProps {
  deals: Deal[]
}

// ============================================================================
// Constants
// ============================================================================

const STATUS_COLORS: Record<DealStatus, string> = {
  draft: '#94a3b8',
  submitted: '#64748b',
  new: '#3b82f6',
  reviewing: '#8b5cf6',
  pass: '#6b7280',
  meeting_scheduled: '#f59e0b',
  partner_review: '#ec4899',
  due_diligence: '#10b981',
  investment: '#22c55e',
  rejected: '#ef4444',
  archived: '#9ca3af',
}

const STATUS_LABELS: Record<DealStatus, string> = {
  draft: 'Draft',
  submitted: 'Submitted',
  new: 'New',
  reviewing: 'Reviewing',
  pass: 'Pass',
  meeting_scheduled: 'Meeting',
  partner_review: 'Partner Review',
  due_diligence: 'Due Diligence',
  investment: 'Investment',
  rejected: 'Rejected',
  archived: 'Archived',
}

// ============================================================================
// Deal Metrics Charts Component
// ============================================================================

export function DealMetricsCharts({ deals }: DealMetricsChartsProps) {
  // Calculate status distribution
  const statusDistribution = useMemo(() => {
    const distribution: Record<string, number> = {}
    deals.forEach((deal) => {
      distribution[deal.status] = (distribution[deal.status] || 0) + 1
    })
    return Object.entries(distribution)
      .map(([status, count]) => ({
        status: status as DealStatus,
        count,
        percentage: (count / deals.length) * 100,
      }))
      .sort((a, b) => b.count - a.count)
  }, [deals])

  // Calculate alignment score distribution
  const alignmentDistribution = useMemo(() => {
    const buckets = {
      high: 0, // 80+
      medium: 0, // 60-79
      low: 0, // 40-59
      veryLow: 0, // <40
    }

    deals.forEach((deal) => {
      if (deal.alignment_score === null) return
      if (deal.alignment_score >= 80) buckets.high++
      else if (deal.alignment_score >= 60) buckets.medium++
      else if (deal.alignment_score >= 40) buckets.low++
      else buckets.veryLow++
    })

    const total = buckets.high + buckets.medium + buckets.low + buckets.veryLow
    return [
      { label: 'High (80+)', count: buckets.high, percentage: (buckets.high / total) * 100, color: '#22c55e' },
      { label: 'Medium (60-79)', count: buckets.medium, percentage: (buckets.medium / total) * 100, color: '#f59e0b' },
      { label: 'Low (40-59)', count: buckets.low, percentage: (buckets.low / total) * 100, color: '#ef4444' },
      { label: 'Very Low (<40)', count: buckets.veryLow, percentage: (buckets.veryLow / total) * 100, color: '#dc2626' },
    ].filter((bucket) => bucket.count > 0)
  }, [deals])

  // Calculate monthly deal flow
  const monthlyFlow = useMemo(() => {
    const monthCounts: Record<string, number> = {}
    deals.forEach((deal) => {
      if (!deal.submitted_at) return
      const date = new Date(deal.submitted_at)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      monthCounts[monthKey] = (monthCounts[monthKey] || 0) + 1
    })

    return Object.entries(monthCounts)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6) // Last 6 months
  }, [deals])

  const maxMonthlyCount = Math.max(...monthlyFlow.map((m) => m.count), 1)

  // Calculate trend
  const calculateTrend = () => {
    if (monthlyFlow.length < 2) return { direction: 'neutral' as const, percentage: 0 }
    const recent = monthlyFlow[monthlyFlow.length - 1].count
    const previous = monthlyFlow[monthlyFlow.length - 2].count
    const change = ((recent - previous) / previous) * 100

    if (change > 5) return { direction: 'up' as const, percentage: Math.round(change) }
    if (change < -5) return { direction: 'down' as const, percentage: Math.round(Math.abs(change)) }
    return { direction: 'neutral' as const, percentage: 0 }
  }

  const trend = calculateTrend()

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Status Distribution */}
      <Card data-testid="status-distribution-chart">
        <CardHeader>
          <CardTitle className="text-lg">Pipeline Status</CardTitle>
          <CardDescription>Distribution of deals by current status</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {statusDistribution.map((item) => (
            <div key={item.status} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{STATUS_LABELS[item.status]}</span>
                <span className="text-muted-foreground">
                  {item.count} ({item.percentage.toFixed(0)}%)
                </span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: STATUS_COLORS[item.status],
                  }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Alignment Score Distribution */}
      <Card data-testid="alignment-distribution-chart">
        <CardHeader>
          <CardTitle className="text-lg">Alignment Scores</CardTitle>
          <CardDescription>How well deals match your thesis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {alignmentDistribution.map((bucket) => (
            <div key={bucket.label} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{bucket.label}</span>
                <span className="text-muted-foreground">
                  {bucket.count} ({bucket.percentage.toFixed(0)}%)
                </span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${bucket.percentage}%`,
                    backgroundColor: bucket.color,
                  }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Monthly Deal Flow */}
      <Card className="md:col-span-2" data-testid="monthly-flow-chart">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Deal Flow Trend</CardTitle>
              <CardDescription>Submissions over the last 6 months</CardDescription>
            </div>
            {trend.direction !== 'neutral' && (
              <Badge variant={trend.direction === 'up' ? 'default' : 'destructive'} className="gap-1">
                {trend.direction === 'up' ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {trend.percentage}% vs last month
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-2 h-48">
            {monthlyFlow.map((month) => {
              const heightPercentage = (month.count / maxMonthlyCount) * 100
              const monthLabel = new Date(month.month + '-01').toLocaleDateString('en-US', {
                month: 'short',
                year: '2-digit',
              })

              return (
                <div
                  key={month.month}
                  className="flex-1 flex flex-col items-center gap-2"
                  data-testid={`month-bar-${month.month}`}
                >
                  <span className="text-xs font-medium">{month.count}</span>
                  <div
                    className="w-full bg-primary rounded-t transition-all duration-500 hover:opacity-80 cursor-pointer"
                    style={{ height: `${heightPercentage}%` }}
                    title={`${monthLabel}: ${month.count} deals`}
                  />
                  <span className="text-xs text-muted-foreground">{monthLabel}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
