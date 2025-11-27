'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ColumnDef } from '@tanstack/react-table'
import { FileText, Building2, Plus } from 'lucide-react'
import { DataTable, DataTableColumnHeader } from '@/components/ui/data-table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@/contexts/auth'
import { dealsRepository } from '@/lib/repositories/deals'
import { formatDate } from '@/lib/utils'
import { BarChart3, ArrowRight } from 'lucide-react'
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

function StatusBadge({ status }: { status: DealStatus }) {
  const config = STATUS_CONFIG[status] || { label: status, variant: 'outline' as const }
  return (
    <Badge variant={config.variant} data-testid={`status-badge-${status}`}>
      {config.label}
    </Badge>
  )
}

// ============================================================================
// My Deals Page
// ============================================================================

export default function MyDealsPage() {
  const router = useRouter()
  const { user, isFounder } = useAuth()
  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)

  // Redirect investors to dashboard
  useEffect(() => {
    if (!isFounder && user) {
      router.replace('/dashboard')
    }
  }, [isFounder, user, router])

  // Load deals for current user's startup
  useEffect(() => {
    async function loadDeals() {
      if (!user?.profile.default_organization_id) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const data = await dealsRepository.getByStartup(user.profile.default_organization_id)
        setDeals(data)
      } catch (error) {
        console.error('Failed to load deals:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDeals()
  }, [user])

  // Handle row click
  const handleRowClick = (deal: Deal) => {
    if (deal.status === 'draft') {
      // Edit draft deal
      router.push(`/submit/${deal.fund_id}/edit/${deal.id}`)
    } else {
      // View submitted deal
      router.push(`/my-deals/${deal.id}`)
    }
  }

  // Table columns
  const columns: ColumnDef<Deal>[] = [
    {
      accessorKey: 'startup_name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Deal" />,
      cell: ({ row }) => (
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => handleRowClick(row.original)}
          data-testid={`deal-row-${row.original.id}`}
        >
          <Building2 className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-medium" data-testid={`startup-name-${row.original.id}`}>
              {row.original.startup_name}
            </div>
            <div className="text-muted-foreground text-xs truncate max-w-[300px]">
              {row.original.one_liner}
            </div>
          </div>
        </div>
      ),
    },
    {
      accessorKey: 'current_stage',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Stage" />,
      cell: ({ row }) => (
        <div onClick={() => handleRowClick(row.original)}>
          <Badge variant="outline">{STAGE_LABELS[row.original.current_stage]}</Badge>
        </div>
      ),
    },
    {
      accessorKey: 'status',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
      cell: ({ row }) => (
        <div onClick={() => handleRowClick(row.original)}>
          <StatusBadge status={row.original.status} />
        </div>
      ),
    },
    {
      accessorKey: 'submitted_at',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Submitted" />,
      cell: ({ row }) => (
        <div
          className="text-sm cursor-pointer"
          data-testid={`submitted-date-${row.original.id}`}
          onClick={() => handleRowClick(row.original)}
        >
          {row.original.submitted_at ? formatDate(row.original.submitted_at) : 'Draft'}
        </div>
      ),
    },
    {
      accessorKey: 'alignment_score',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Match Score" />,
      cell: ({ row }) => {
        const score = row.original.alignment_score
        return (
          <div
            className="text-sm cursor-pointer"
            data-testid={`alignment-score-${row.original.id}`}
            onClick={() => handleRowClick(row.original)}
          >
            {score !== null ? (
              <span
                className={
                  score >= 80
                    ? 'text-green-600 dark:text-green-400 font-semibold'
                    : score >= 60
                      ? 'text-yellow-600 dark:text-yellow-400'
                      : 'text-red-600 dark:text-red-400'
                }
              >
                {score}%
              </span>
            ) : (
              <span className="text-muted-foreground">Pending</span>
            )}
          </div>
        )
      },
    },
  ]

  return (
    <div className="space-y-6" data-testid="my-deals-page">
      {/* Page Header */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">My Deals</h1>
            <p className="text-muted-foreground mt-1">
              View and manage your deal submissions to investors.
            </p>
          </div>
          <Button onClick={() => router.push('/funds')} data-testid="new-submission-btn">
            <Plus className="mr-2 h-4 w-4" />
            New Submission
          </Button>
        </div>
      </div>

      {/* Analytics Card */}
      {deals.length > 0 && (
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background hover:shadow-lg transition-all cursor-pointer group" onClick={() => router.push('/my-deals/analytics')}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:scale-110 transition-transform">
                  <BarChart3 className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">View Your Analytics</h3>
                  <p className="text-muted-foreground">
                    Track your progress, success rate, and fundraising journey
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="group-hover:translate-x-1 transition-transform">
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Deals Table */}
      <DataTable
        columns={columns}
        data={deals}
        loading={loading}
        searchKey="startup_name"
        searchPlaceholder="Search deals..."
        emptyMessage="No deals found"
        emptyDescription="You haven't submitted any deals yet. Click 'New Submission' to get started."
        pageSize={20}
        className="cursor-pointer"
        data-testid="my-deals-table"
      />

      {/* Row Click Handler */}
      <style jsx global>{`
        [data-testid='my-deals-table'] tbody tr {
          cursor: pointer;
        }
        [data-testid='my-deals-table'] tbody tr:hover {
          background-color: hsl(var(--muted) / 0.5);
        }
      `}</style>
    </div>
  )
}
