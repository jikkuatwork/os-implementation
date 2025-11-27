'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ColumnDef } from '@tanstack/react-table'
import { FileText, Building2 } from 'lucide-react'
import { DataTable, DataTableColumnHeader } from '@/components/ui/data-table'
import { Badge } from '@/components/ui/badge'
import { Deal, DealStatus, FundingStage } from '@/types/database'
import { dealsRepository } from '@/lib/repositories/deals'
import { formatDate } from '@/lib/utils'

// ============================================================================
// Status Badge Component
// ============================================================================

const statusConfig: Record<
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

function StatusBadge({ status }: { status: DealStatus }) {
  const config = statusConfig[status] || { label: status, variant: 'outline' as const }
  return (
    <Badge variant={config.variant} data-testid={`status-badge-${status}`}>
      {config.label}
    </Badge>
  )
}

// ============================================================================
// Stage Badge Component
// ============================================================================

const stageLabels: Record<FundingStage, string> = {
  pre_seed: 'Pre-Seed',
  seed: 'Seed',
  series_a: 'Series A',
  series_b: 'Series B',
  series_c: 'Series C',
  series_d_plus: 'Series D+',
  growth: 'Growth',
  ipo: 'IPO',
}

function StageBadge({ stage }: { stage: FundingStage }) {
  return (
    <Badge variant="outline" data-testid={`stage-badge-${stage}`}>
      {stageLabels[stage]}
    </Badge>
  )
}

// ============================================================================
// Deals Page Component
// ============================================================================

export default function DealsPage() {
  const router = useRouter()
  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDeals() {
      try {
        setLoading(true)
        // Fetch all deals with sorting by submitted date (most recent first)
        const data = await dealsRepository.getAll(
          {},
          { field: 'submitted_at', direction: 'desc' }
        )
        setDeals(data)
      } catch (error) {
        console.error('Failed to load deals:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDeals()
  }, [])

  // ============================================================================
  // Table Columns Definition
  // ============================================================================

  // Handle row click to navigate to deal detail
  const handleRowClick = (deal: Deal) => {
    router.push(`/deals/${deal.id}`)
  }

  const columns: ColumnDef<Deal>[] = [
    {
      accessorKey: 'startup_name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Startup" />,
      cell: ({ row }) => (
        <div
          className="flex items-center gap-2"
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
          <StageBadge stage={row.original.current_stage} />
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
          className="text-sm"
          data-testid={`submitted-date-${row.original.id}`}
          onClick={() => handleRowClick(row.original)}
        >
          {row.original.submitted_at ? formatDate(row.original.submitted_at) : 'N/A'}
        </div>
      ),
    },
    {
      accessorKey: 'alignment_score',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Alignment" />,
      cell: ({ row }) => {
        const score = row.original.alignment_score
        return (
          <div
            className="text-sm"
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
              <span className="text-muted-foreground">—</span>
            )}
          </div>
        )
      },
    },
  ]

  // ============================================================================
  // Render
  // ============================================================================

  return (
    <div className="space-y-6" data-testid="deals-page">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Deal Pipeline</h1>
        <p className="text-muted-foreground mt-1">
          Review and manage incoming deal submissions from startups.
        </p>
      </div>

      {/* Deals Table */}
      <DataTable
        columns={columns}
        data={deals}
        loading={loading}
        searchKey="startup_name"
        searchPlaceholder="Search by startup name..."
        emptyMessage="No deals found"
        emptyDescription="Deal submissions will appear here once startups submit their information."
        pageSize={20}
        className="cursor-pointer"
        data-testid="deals-table"
      />

      {/* Row Click Handler (attached to table via CSS) */}
      <style jsx global>{`
        [data-testid='deals-table'] tbody tr {
          cursor: pointer;
        }
        [data-testid='deals-table'] tbody tr:hover {
          background-color: hsl(var(--muted) / 0.5);
        }
      `}</style>
    </div>
  )
}
