'use client'

import Link from 'next/link'
import { ArrowLeft, Checkbox as CheckboxIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { DataTable, DataTableColumnHeader } from '@/components/ui/data-table'
import { Checkbox } from '@/components/ui/checkbox'
import { StatusBadge, StageBadge } from '@/components/badges'
import { AlignmentScore } from '@/components/alignment-score'
import { mockDeals } from '@/lib/mock-data/deals'
import { ColumnDef } from '@tanstack/react-table'
import type { Deal } from '@/types/database'
import { useState } from 'react'

// Define columns for the deals table
const columns: ColumnDef<Deal>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'startup_name',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Startup" />,
    cell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <span className="font-medium">{row.getValue('startup_name')}</span>
          <span className="text-muted-foreground line-clamp-1 text-sm">
            {row.original.one_liner}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ row }) => <StatusBadge status={row.getValue('status')} variant="subtle" />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: 'current_stage',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Stage" />,
    cell: ({ row }) => <StageBadge stage={row.getValue('current_stage')} variant="outline" />,
  },
  {
    accessorKey: 'alignment_score',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Alignment" />,
    cell: ({ row }) => {
      const score = row.getValue('alignment_score') as number | null
      return score !== null ? <AlignmentScore score={score} size="sm" /> : <span>—</span>
    },
  },
  {
    accessorKey: 'target_amount',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Target" />,
    cell: ({ row }) => {
      const amount = row.getValue('target_amount') as number | null
      return amount ? `$${(amount / 1000000).toFixed(1)}M` : '—'
    },
  },
  {
    accessorKey: 'submitted_at',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Submitted" />,
    cell: ({ row }) => {
      const date = row.getValue('submitted_at') as string | null
      return date
        ? new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : '—'
    },
  },
]

export default function DataTablePage() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/design-system">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold">Data Table Component</h1>
              <p className="text-muted-foreground text-xs">
                Sortable, filterable, paginated tables
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Data Table</h2>
          <p className="text-muted-foreground mb-4">
            A powerful, reusable table component built with TanStack React Table. Features column
            sorting, filtering, pagination, row selection, and loading states.
          </p>
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm">
                <strong>Powered by TanStack React Table:</strong> Headless UI for building flexible,
                performant tables with built-in support for sorting, filtering, pagination, and
                more.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Live Example */}
        <section className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Live Example</h3>
              <p className="text-muted-foreground text-sm">
                Try sorting, filtering, and pagination
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setIsLoading(true)
                setTimeout(() => setIsLoading(false), 2000)
              }}
            >
              Toggle Loading
            </Button>
          </div>
          <DataTable
            columns={columns}
            data={mockDeals}
            searchKey="startup_name"
            searchPlaceholder="Search startups..."
            loading={isLoading}
            pageSize={5}
            pageSizeOptions={[5, 10, 20]}
          />
        </section>

        {/* Empty State Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Empty State</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            When no data matches the filters or the table is empty
          </p>
          <DataTable
            columns={columns}
            data={[]}
            searchKey="startup_name"
            emptyMessage="No deals found"
            emptyDescription="Create your first deal to get started"
          />
        </section>

        {/* Features */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Key Features</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Column Sorting</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Click column headers to sort ascending or descending. Visual indicators show
                  current sort state.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Search & Filter</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Built-in search input with column-specific filtering. Filters update results in
                  real-time.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Pagination</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Configurable page sizes with next/previous navigation. Shows current page and
                  total pages.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Row Selection</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Select individual rows or all rows on the current page. Selection state is tracked
                  and displayed.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Column Visibility</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Show/hide columns with the Columns dropdown. Visibility preferences can be
                  persisted.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Loading States</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Skeleton rows maintain layout while data loads. Graceful transitions between
                  states.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Props Documentation */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Component Props</h3>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">DataTable Props</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">columns: ColumnDef[]</code>
                  <p className="text-muted-foreground mt-1">
                    <strong>Required.</strong> Column definitions using TanStack Table ColumnDef
                    type.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">data: TData[]</code>
                  <p className="text-muted-foreground mt-1">
                    <strong>Required.</strong> Array of data objects to display in the table.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">searchKey?: string</code>
                  <p className="text-muted-foreground mt-1">
                    Column ID to enable search filtering. Shows search input when provided.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">searchPlaceholder?: string</code>
                  <p className="text-muted-foreground mt-1">
                    Placeholder text for search input. Default: "Search..."
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">loading?: boolean</code>
                  <p className="text-muted-foreground mt-1">
                    Show loading skeleton instead of data. Default: false
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">emptyMessage?: string</code>
                  <p className="text-muted-foreground mt-1">
                    Message shown when no data. Default: "No results found"
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">pageSize?: number</code>
                  <p className="text-muted-foreground mt-1">Initial page size. Default: 10</p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">pageSizeOptions?: number[]</code>
                  <p className="text-muted-foreground mt-1">
                    Available page size options. Default: [10, 20, 30, 40, 50]
                  </p>
                </div>
                <div>
                  <code className="font-mono text-xs">showColumnVisibility?: boolean</code>
                  <p className="text-muted-foreground mt-1">
                    Show column visibility dropdown. Default: true
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Usage Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Usage Example</h3>
          <Card>
            <CardContent className="pt-6">
              <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
                <code>{`import { DataTable, DataTableColumnHeader } from '@/components/ui/data-table'
import { ColumnDef } from '@tanstack/react-table'

// Define your columns
const columns: ColumnDef<Deal>[] = [
  {
    accessorKey: 'startup_name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Startup" />
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.getValue('status')} />
  },
]

// Use in your component
export function DealsTable() {
  const { deals, isLoading } = useDeals()

  return (
    <DataTable
      columns={columns}
      data={deals}
      searchKey="startup_name"
      searchPlaceholder="Search deals..."
      loading={isLoading}
      pageSize={20}
    />
  )
}`}</code>
              </pre>
            </CardContent>
          </Card>
        </section>

        {/* Usage Guidelines */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Usage Guidelines</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">✅ Do</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Use DataTableColumnHeader for sortable columns</li>
                  <li>Show loading state during data fetching</li>
                  <li>Provide clear empty state messages</li>
                  <li>Choose appropriate initial page size</li>
                  <li>Use row selection for bulk actions</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">❌ Don't</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Put too many columns (affects readability)</li>
                  <li>Disable sorting without good reason</li>
                  <li>Use for very small datasets (use simple list)</li>
                  <li>Forget to handle loading/empty states</li>
                  <li>Override pagination without user control</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t py-8">
        <div className="text-muted-foreground mx-auto max-w-7xl px-6 text-center text-sm">
          <p>
            OneSource Design System &bull; Built by <strong>opus</strong>
          </p>
        </div>
      </footer>
    </div>
  )
}
