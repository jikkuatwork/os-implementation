'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { FileText, Briefcase, TrendingUp, Users, ArrowRight, Building2 } from 'lucide-react'
import { dealsRepository } from '@/lib/repositories/deals'
import { investmentsRepository } from '@/lib/repositories/investments'
import { formatRelativeTime } from '@/lib/utils'
import { DealMetricsCharts } from '@/components/analytics/deal-metrics-charts'
import type { Deal, DealStatus, FundingStage } from '@/types/database'

// ============================================================================
// Constants
// ============================================================================

const STATUS_CONFIG: Record<
  DealStatus,
  { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }
> = {
  draft: { label: 'Draft', variant: 'outline' },
  submitted: { label: 'Submitted', variant: 'secondary' },
  new: { label: 'New', variant: 'default' },
  reviewing: { label: 'Reviewing', variant: 'default' },
  pass: { label: 'Pass', variant: 'secondary' },
  meeting_scheduled: { label: 'Meeting Scheduled', variant: 'default' },
  partner_review: { label: 'Partner Review', variant: 'default' },
  due_diligence: { label: 'Due Diligence', variant: 'default' },
  investment: { label: 'Investment', variant: 'default' },
  rejected: { label: 'Rejected', variant: 'destructive' },
  archived: { label: 'Archived', variant: 'outline' },
}

const STAGE_LABELS: Record<FundingStage, string> = {
  pre_seed: 'Pre-Seed',
  seed: 'Seed',
  series_a: 'Series A',
  series_b: 'Series B',
  series_c: 'Series C',
  series_d_plus: 'Series D+',
  growth: 'Growth',
  ipo: 'IPO',
}

// Helper to format currency
function formatCurrency(amount: number): string {
  if (amount >= 1000000000) {
    return `$${(amount / 1000000000).toFixed(1)}B`
  } else if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`
  } else if (amount >= 1000) {
    return `$${(amount / 1000).toFixed(0)}K`
  }
  return `$${amount.toLocaleString()}`
}

// ============================================================================
// Dashboard Home Page
// ============================================================================

export default function DashboardPage() {
  const { user, isFounder } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [deals, setDeals] = useState<Deal[]>([])
  const [portfolioCount, setPortfolioCount] = useState(0)

  // Redirect founders to their deals page
  useEffect(() => {
    if (isFounder) {
      router.replace('/my-deals')
    }
  }, [isFounder, router])

  // Load data
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const [dealsData, investments] = await Promise.all([
          dealsRepository.getAll({}, { field: 'submitted_at', direction: 'desc' }),
          investmentsRepository.getAll({}),
        ])
        setDeals(dealsData)
        setPortfolioCount(investments.length)
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Calculate stats from real data
  const activeDeals = deals.filter(
    (d) =>
      ['new', 'reviewing', 'meeting_scheduled', 'partner_review', 'due_diligence'].includes(
        d.status
      )
  )
  const newDealsThisWeek = deals.filter((d) => {
    if (!d.submitted_at) return false
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return new Date(d.submitted_at) > weekAgo && d.status === 'new'
  })

  const pipelineValue = activeDeals.reduce((sum, deal) => sum + (deal.target_amount || 0), 0)

  const stats = [
    {
      title: 'Active Deals',
      value: activeDeals.length.toString(),
      description: `${newDealsThisWeek.length} new this week`,
      icon: FileText,
      testId: 'stat-deals',
    },
    {
      title: 'Portfolio',
      value: portfolioCount.toString(),
      description: 'Companies tracked',
      icon: Briefcase,
      testId: 'stat-portfolio',
    },
    {
      title: 'Pipeline Value',
      value: formatCurrency(pipelineValue),
      description: 'Potential investments',
      icon: TrendingUp,
      testId: 'stat-pipeline',
    },
    {
      title: 'Total Deals',
      value: deals.length.toString(),
      description: 'All submissions',
      icon: Users,
      testId: 'stat-total',
    },
  ]

  // Get recent deals (last 5)
  const recentDeals = deals.slice(0, 5)

  // Quick action counts
  const quickActions = [
    {
      label: 'Review new submissions',
      count: deals.filter((d) => d.status === 'new').length,
      status: 'new' as const,
    },
    {
      label: 'Pending partner reviews',
      count: deals.filter((d) => d.status === 'partner_review').length,
      status: 'partner_review' as const,
    },
    {
      label: 'Scheduled meetings',
      count: deals.filter((d) => d.status === 'meeting_scheduled').length,
      status: 'meeting_scheduled' as const,
    },
    {
      label: 'Due diligence',
      count: deals.filter((d) => d.status === 'due_diligence').length,
      status: 'due_diligence' as const,
    },
  ]

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-16 w-full" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8" data-testid="dashboard-page">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold" data-testid="dashboard-welcome">
          Welcome back, {user?.profile.first_name || 'there'}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with your deal flow today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} data-testid={stat.testId}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="text-muted-foreground h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-muted-foreground text-xs">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Analytics Charts */}
      <div>
        <div className="mb-4">
          <h2 className="text-xl font-semibold">Pipeline Analytics</h2>
          <p className="text-sm text-muted-foreground">Visual insights into your deal flow</p>
        </div>
        <DealMetricsCharts deals={deals} />
      </div>

      {/* Recent Activity Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Recent Deals */}
        <Card data-testid="recent-deals-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Deals</CardTitle>
              <CardDescription>Latest submissions to review</CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/deals')}
              data-testid="view-all-deals-btn"
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            {recentDeals.length > 0 ? (
              <div className="space-y-3">
                {recentDeals.map((deal) => (
                  <div
                    key={deal.id}
                    className="hover:bg-accent flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors"
                    onClick={() => router.push(`/deals/${deal.id}`)}
                    data-testid={`recent-deal-${deal.id}`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Building2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">{deal.startup_name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{STAGE_LABELS[deal.current_stage]}</span>
                          {deal.submitted_at && (
                            <>
                              <span>•</span>
                              <span className="text-xs">
                                {formatRelativeTime(deal.submitted_at)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <Badge variant={STATUS_CONFIG[deal.status].variant} className="flex-shrink-0">
                      {STATUS_CONFIG[deal.status].label}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No deals yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card data-testid="quick-actions-card">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Filter deals by status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <div
                  key={action.label}
                  className="hover:bg-accent flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors"
                  onClick={() => router.push(`/deals?status=${action.status}`)}
                  data-testid={`quick-action-${action.status}`}
                >
                  <span className="text-sm font-medium">{action.label}</span>
                  <Badge variant={action.count > 0 ? 'default' : 'secondary'}>
                    {action.count}
                  </Badge>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4"
              onClick={() => router.push('/deals')}
              data-testid="view-all-deals-btn-2"
            >
              View All Deals
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
