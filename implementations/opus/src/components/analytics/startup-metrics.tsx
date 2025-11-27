'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Clock, XCircle, FileText } from 'lucide-react'
import type { Deal, DealStatus } from '@/types/database'

// ============================================================================
// Types
// ============================================================================

interface StartupMetricsProps {
  deals: Deal[]
}

// ============================================================================
// Constants
// ============================================================================

const STATUS_CONFIG: Record<DealStatus, { label: string; icon: typeof CheckCircle2; color: string }> = {
  draft: { label: 'Draft', icon: FileText, color: '#94a3b8' },
  submitted: { label: 'Submitted', icon: Clock, color: '#3b82f6' },
  new: { label: 'Under Review', icon: Clock, color: '#3b82f6' },
  reviewing: { label: 'Under Review', icon: Clock, color: '#8b5cf6' },
  pass: { label: 'Passed', icon: XCircle, color: '#6b7280' },
  meeting_scheduled: { label: 'Meeting Scheduled', icon: CheckCircle2, color: '#f59e0b' },
  partner_review: { label: 'Partner Review', icon: Clock, color: '#ec4899' },
  due_diligence: { label: 'Due Diligence', icon: Clock, color: '#10b981' },
  investment: { label: 'Investment!', icon: CheckCircle2, color: '#22c55e' },
  rejected: { label: 'Rejected', icon: XCircle, color: '#ef4444' },
  archived: { label: 'Archived', icon: XCircle, color: '#9ca3af' },
}

// ============================================================================
// Startup Metrics Component
// ============================================================================

export function StartupMetrics({ deals }: StartupMetricsProps) {
  // Group deals by status
  const statusGroups = useMemo(() => {
    const groups: Record<string, Deal[]> = {
      active: [],
      completed: [],
      unsuccessful: [],
    }

    deals.forEach((deal) => {
      if (['draft', 'submitted', 'new', 'reviewing', 'meeting_scheduled', 'partner_review', 'due_diligence'].includes(deal.status)) {
        groups.active.push(deal)
      } else if (['investment'].includes(deal.status)) {
        groups.completed.push(deal)
      } else {
        groups.unsuccessful.push(deal)
      }
    })

    return groups
  }, [deals])

  // Calculate average match score
  const avgMatchScore = useMemo(() => {
    const dealsWithScores = deals.filter((d) => d.alignment_score !== null)
    if (dealsWithScores.length === 0) return null
    const sum = dealsWithScores.reduce((acc, d) => acc + (d.alignment_score || 0), 0)
    return Math.round(sum / dealsWithScores.length)
  }, [deals])

  // Get recent submissions timeline
  const recentSubmissions = useMemo(() => {
    return deals
      .filter((d) => d.submitted_at)
      .sort((a, b) => new Date(b.submitted_at!).getTime() - new Date(a.submitted_at!).getTime())
      .slice(0, 5)
  }, [deals])

  return (
    <div className="space-y-6">
      {/* Status Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Submissions</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statusGroups.active.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Currently under review
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investments</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statusGroups.completed.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Successful outcomes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Match Score</CardTitle>
            <Badge variant={avgMatchScore && avgMatchScore >= 70 ? 'default' : 'secondary'}>
              {avgMatchScore !== null ? `${avgMatchScore}%` : 'N/A'}
            </Badge>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground mt-4">
              {avgMatchScore !== null && avgMatchScore >= 70
                ? 'Strong alignment with investors'
                : avgMatchScore !== null && avgMatchScore >= 50
                  ? 'Moderate alignment'
                  : avgMatchScore !== null
                    ? 'Consider refining your pitch'
                    : 'Submit to get match scores'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Submission Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Submissions</CardTitle>
          <CardDescription>Track the status of your applications</CardDescription>
        </CardHeader>
        <CardContent>
          {recentSubmissions.length > 0 ? (
            <div className="space-y-4">
              {recentSubmissions.map((deal) => {
                const config = STATUS_CONFIG[deal.status]
                const Icon = config.icon
                const submittedDate = deal.submitted_at
                  ? new Date(deal.submitted_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : 'Draft'

                return (
                  <div
                    key={deal.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2 rounded-full"
                        style={{ backgroundColor: `${config.color}20` }}
                      >
                        <Icon className="h-4 w-4" style={{ color: config.color }} />
                      </div>
                      <div>
                        <div className="font-medium">{deal.startup_name}</div>
                        <div className="text-sm text-muted-foreground">{submittedDate}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {deal.alignment_score !== null && (
                        <Badge variant="outline">{deal.alignment_score}% match</Badge>
                      )}
                      <Badge
                        variant={
                          deal.status === 'investment'
                            ? 'default'
                            : ['meeting_scheduled', 'partner_review', 'due_diligence'].includes(deal.status)
                              ? 'secondary'
                              : 'outline'
                        }
                      >
                        {config.label}
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No submissions yet. Start by submitting your first deal!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
