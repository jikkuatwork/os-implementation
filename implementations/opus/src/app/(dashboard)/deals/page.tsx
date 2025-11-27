'use client'

import { useEffect, useState, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ColumnDef } from '@tanstack/react-table'
import { FileText, Building2, FilterX, SlidersHorizontal, Archive, Download, Tag } from 'lucide-react'
import { DataTable, DataTableColumnHeader } from '@/components/ui/data-table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Deal, DealStatus, FundingStage } from '@/types/database'
import { dealsRepository } from '@/lib/repositories/deals'
import { formatDate } from '@/lib/utils'
import { useAuth } from '@/contexts/auth'

// ============================================================================
// Constants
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

const STATUS_OPTIONS: DealStatus[] = [
  'new',
  'reviewing',
  'pass',
  'meeting_scheduled',
  'partner_review',
  'due_diligence',
  'investment',
  'rejected',
]

const STAGE_OPTIONS: FundingStage[] = [
  'pre_seed',
  'seed',
  'series_a',
  'series_b',
  'series_c',
  'series_d_plus',
  'growth',
]

// ============================================================================
// Badge Components
// ============================================================================

function StatusBadge({ status }: { status: DealStatus }) {
  const config = statusConfig[status] || { label: status, variant: 'outline' as const }
  return (
    <Badge variant={config.variant} data-testid={`status-badge-${status}`}>
      {config.label}
    </Badge>
  )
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
  const searchParams = useSearchParams()
  const { isFounder } = useAuth()

  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)

  // Filter state from URL
  const [statusFilter, setStatusFilter] = useState<DealStatus | 'all'>(
    (searchParams?.get('status') as DealStatus) || 'all'
  )
  const [stageFilter, setStageFilter] = useState<FundingStage | 'all'>(
    (searchParams?.get('stage') as FundingStage) || 'all'
  )
  const [minAlignment, setMinAlignment] = useState<number>(
    Number(searchParams?.get('minAlignment')) || 0
  )
  const [showFilters, setShowFilters] = useState(false)
  const [selectedDealIds, setSelectedDealIds] = useState<Set<string>>(new Set())

  // Redirect founders to their deals page
  useEffect(() => {
    if (isFounder) {
      router.replace('/my-deals')
    }
  }, [isFounder, router])

  // Load deals
  useEffect(() => {
    async function loadDeals() {
      try {
        setLoading(true)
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

  // Apply filters to deals
  const filteredDeals = useMemo(() => {
    let filtered = [...deals]

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((deal) => deal.status === statusFilter)
    }

    // Stage filter
    if (stageFilter !== 'all') {
      filtered = filtered.filter((deal) => deal.current_stage === stageFilter)
    }

    // Alignment score filter
    if (minAlignment > 0) {
      filtered = filtered.filter(
        (deal) => deal.alignment_score !== null && deal.alignment_score >= minAlignment
      )
    }

    return filtered
  }, [deals, statusFilter, stageFilter, minAlignment])

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()
    if (statusFilter !== 'all') params.set('status', statusFilter)
    if (stageFilter !== 'all') params.set('stage', stageFilter)
    if (minAlignment > 0) params.set('minAlignment', minAlignment.toString())

    const newUrl = params.toString() ? `?${params.toString()}` : '/deals'
    router.replace(newUrl, { scroll: false })
  }, [statusFilter, stageFilter, minAlignment, router])

  // Clear all filters
  const handleClearFilters = () => {
    setStatusFilter('all')
    setStageFilter('all')
    setMinAlignment(0)
    router.replace('/deals', { scroll: false })
  }

  // Check if any filters are active
  const hasActiveFilters = statusFilter !== 'all' || stageFilter !== 'all' || minAlignment > 0

  // Handle row click
  const handleRowClick = (deal: Deal) => {
    router.push(`/deals/${deal.id}`)
  }

  // Bulk actions
  const toggleSelectAll = () => {
    if (selectedDealIds.size === filteredDeals.length) {
      setSelectedDealIds(new Set())
    } else {
      setSelectedDealIds(new Set(filteredDeals.map((d) => d.id)))
    }
  }

  const toggleSelectDeal = (dealId: string) => {
    const newSelected = new Set(selectedDealIds)
    if (newSelected.has(dealId)) {
      newSelected.delete(dealId)
    } else {
      newSelected.add(dealId)
    }
    setSelectedDealIds(newSelected)
  }

  const handleBulkArchive = () => {
    if (confirm(`Archive ${selectedDealIds.size} selected deals?`)) {
      console.log('Archiving deals:', Array.from(selectedDealIds))
      setSelectedDealIds(new Set())
    }
  }

  const handleBulkExport = () => {
    console.log('Exporting deals:', Array.from(selectedDealIds))
    alert(`Exporting ${selectedDealIds.size} deals to CSV`)
  }

  // ============================================================================
  // Table Columns
  // ============================================================================

  const columns: ColumnDef<Deal>[] = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          checked={selectedDealIds.size === filteredDeals.length && filteredDeals.length > 0}
          onCheckedChange={toggleSelectAll}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={selectedDealIds.has(row.original.id)}
          onCheckedChange={() => toggleSelectDeal(row.original.id)}
          aria-label="Select row"
          onClick={(e) => e.stopPropagation()}
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Deal Pipeline</h1>
            <p className="text-muted-foreground mt-1">
              Review and manage incoming deal submissions from startups.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            data-testid="toggle-filters-btn"
          >
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
            {hasActiveFilters && (
              <Badge variant="destructive" className="ml-2">
                {[statusFilter !== 'all', stageFilter !== 'all', minAlignment > 0].filter(
                  Boolean
                ).length}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <Card className="p-4" data-testid="filters-panel">
          <div className="grid gap-4 md:grid-cols-4">
            {/* Status Filter */}
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={statusFilter}
                onValueChange={(value) => setStatusFilter(value as DealStatus | 'all')}
              >
                <SelectTrigger data-testid="status-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  {STATUS_OPTIONS.map((status) => (
                    <SelectItem key={status} value={status}>
                      {statusConfig[status].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Stage Filter */}
            <div className="space-y-2">
              <Label>Stage</Label>
              <Select
                value={stageFilter}
                onValueChange={(value) => setStageFilter(value as FundingStage | 'all')}
              >
                <SelectTrigger data-testid="stage-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {STAGE_OPTIONS.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stageLabels[stage]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Alignment Score Filter */}
            <div className="space-y-2 md:col-span-2">
              <div className="flex items-center justify-between">
                <Label>Min Alignment Score</Label>
                <span className="text-sm font-medium">{minAlignment}%</span>
              </div>
              <Slider
                value={[minAlignment]}
                onValueChange={(value) => setMinAlignment(value[0])}
                min={0}
                max={100}
                step={10}
                data-testid="alignment-filter"
              />
            </div>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <div className="mt-4 flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                data-testid="clear-filters-btn"
              >
                <FilterX className="mr-2 h-4 w-4" />
                Clear All Filters
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Results count */}
      {hasActiveFilters && (
        <div className="text-sm text-muted-foreground">
          Showing {filteredDeals.length} of {deals.length} deals
        </div>
      )}

      {/* Bulk Actions Toolbar */}
      {selectedDealIds.size > 0 && (
        <Card className="p-4" data-testid="bulk-actions-toolbar">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {selectedDealIds.size} deal{selectedDealIds.size > 1 ? 's' : ''} selected
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleBulkArchive} data-testid="bulk-archive">
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </Button>
              <Button variant="outline" size="sm" onClick={handleBulkExport} data-testid="bulk-export">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setSelectedDealIds(new Set())}>
                Clear Selection
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Deals Table */}
      <DataTable
        columns={columns}
        data={filteredDeals}
        loading={loading}
        searchKey="startup_name"
        searchPlaceholder="Search by startup name..."
        emptyMessage="No deals found"
        emptyDescription={
          hasActiveFilters
            ? 'Try adjusting your filters to see more results.'
            : 'Deal submissions will appear here once startups submit their information.'
        }
        pageSize={20}
        className="cursor-pointer"
        data-testid="deals-table"
      />

      {/* Row Click Handler */}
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
