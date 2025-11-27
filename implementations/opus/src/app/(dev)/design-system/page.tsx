'use client'

import Link from 'next/link'
import { ArrowLeft, Sun, Moon, Rocket, Sparkle, Trash2, Archive, FileText } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { PageLoader } from '@/components/ui/page-loader'
import { DealCard } from '@/components/cards/deal-card'
import { StartupCard } from '@/components/cards/startup-card'
import { InvestmentCard } from '@/components/cards/investment-card'
import { StatusBadge, PriorityBadge, StageBadge, RiskBadge } from '@/components/badges'
import { DataTable } from '@/components/ui/data-table'
import { ConfirmationModal } from '@/components/modals'
import { useEffect, useState } from 'react'
import { mockDeals } from '@/lib/mock-data/deals'
import { mockOrganizations } from '@/lib/mock-data/organizations'
import { mockInvestments } from '@/lib/mock-data/investments'
import { toast } from 'sonner'
import type { ColumnDef } from '@tanstack/react-table'

export default function DesignSystemPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const sampleDeal = mockDeals[0]
  const sampleStartup = mockOrganizations.find((o) => o.type === 'startup')!
  const sampleInvestment = mockInvestments[0]

  // Sample table columns
  const columns: ColumnDef<(typeof mockDeals)[0]>[] = [
    {
      accessorKey: 'startup_name',
      header: 'Startup',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      accessorKey: 'target_amount',
      header: 'Amount',
      cell: ({ row }) =>
        row.original.target_amount
          ? `$${(row.original.target_amount / 1000000).toFixed(1)}M`
          : 'N/A',
    },
  ]

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold">Design System</h1>
              <p className="text-muted-foreground text-xs">All Components</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                <Rocket className="mr-2 h-4 w-4" />
                Launch App
              </Button>
            </Link>
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                <Sun className="h-4 w-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute h-4 w-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="space-y-12">
          {/* Buttons */}
          <section>
            <SectionHeader
              title="Buttons"
              description="Trigger actions with different variants and sizes"
              isNew={false}
            />
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Badges */}
          <section>
            <SectionHeader
              title="Badges"
              description="Status, priority, stage, and risk indicators"
              isNew={true}
            />
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-muted-foreground mb-2 text-sm font-medium">Deal Status</h4>
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge status="new" />
                      <StatusBadge status="reviewing" />
                      <StatusBadge status="meeting_scheduled" />
                      <StatusBadge status="partner_review" />
                      <StatusBadge status="due_diligence" />
                      <StatusBadge status="investment" />
                      <StatusBadge status="pass" />
                      <StatusBadge status="archived" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-muted-foreground mb-2 text-sm font-medium">Priority</h4>
                    <div className="flex flex-wrap gap-2">
                      <PriorityBadge priority="critical" />
                      <PriorityBadge priority="high" />
                      <PriorityBadge priority="medium" />
                      <PriorityBadge priority="low" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-muted-foreground mb-2 text-sm font-medium">
                      Funding Stage
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <StageBadge stage="pre_seed" />
                      <StageBadge stage="seed" />
                      <StageBadge stage="series_a" />
                      <StageBadge stage="series_b" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-muted-foreground mb-2 text-sm font-medium">Risk Level</h4>
                    <div className="flex flex-wrap gap-2">
                      <RiskBadge risk="low" />
                      <RiskBadge risk="medium" />
                      <RiskBadge risk="high" />
                      <RiskBadge risk="critical" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Cards */}
          <section>
            <SectionHeader
              title="Feature Cards"
              description="Deal, startup, and investment cards"
              isNew={false}
            />
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Deal Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <DealCard deal={sampleDeal} />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Startup Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <StartupCard startup={sampleStartup} teamSize={12} foundingYear={2023} />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Investment Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <InvestmentCard
                    investment={sampleInvestment}
                    startupName={sampleDeal.startup_name}
                  />
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Forms */}
          <section>
            <SectionHeader
              title="Form Components"
              description="Inputs, selects, textareas, and checkboxes"
              isNew={true}
            />
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Enter your message..."
                      className="resize-none"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Select>
                      <SelectTrigger id="role">
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="investor">Investor</SelectItem>
                        <SelectItem value="founder">Founder</SelectItem>
                        <SelectItem value="analyst">Analyst</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" />
                    <Label htmlFor="terms" className="cursor-pointer">
                      Accept terms and conditions
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Modals */}
          <section>
            <SectionHeader
              title="Modals & Dialogs"
              description="Confirmation dialogs and modal interactions"
              isNew={true}
            />
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-2">
                  <Button variant="destructive" onClick={() => setDeleteModalOpen(true)}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Item
                  </Button>
                  <Button variant="secondary">
                    <Archive className="mr-2 h-4 w-4" />
                    Archive Deal
                  </Button>
                  <Button variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    View Document
                  </Button>
                </div>
              </CardContent>
            </Card>
            <ConfirmationModal
              open={deleteModalOpen}
              onOpenChange={setDeleteModalOpen}
              onConfirm={() => {
                setDeleteModalOpen(false)
                toast.success('Item deleted')
              }}
              title="Delete Item"
              description="Are you sure? This action cannot be undone."
              confirmText="Delete"
              variant="destructive"
            />
          </section>

          {/* Data Table */}
          <section>
            <SectionHeader
              title="Data Table"
              description="Advanced table with sorting, filtering, and pagination"
              isNew={true}
            />
            <Card>
              <CardContent className="pt-6">
                <DataTable columns={columns} data={mockDeals.slice(0, 5)} pageSize={5} />
              </CardContent>
            </Card>
          </section>

          {/* Loading States */}
          <section>
            <SectionHeader
              title="Loading States"
              description="Skeletons and loaders"
              isNew={false}
            />
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Skeleton</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Page Loader</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex h-32 items-center justify-center">
                    <PageLoader message="Loading data..." fullScreen={false} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Empty State */}
          <section>
            <SectionHeader
              title="Empty State"
              description="Placeholder when no content is available"
              isNew={false}
            />
            <Card>
              <CardContent className="pt-6">
                <EmptyState
                  icon={FileText}
                  title="No deals yet"
                  description="Get started by adding your first deal"
                  actionLabel="Add Deal"
                  onAction={() => toast.info('Add deal clicked')}
                />
              </CardContent>
            </Card>
          </section>

          {/* Detail Pages */}
          <section>
            <SectionHeader
              title="Detailed Component Pages"
              description="Full documentation with code examples"
              isNew={false}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/design-system/components/badges">
                <Card className="hover:border-primary/50 cursor-pointer transition-all">
                  <CardHeader>
                    <CardTitle className="text-base">Badge System</CardTitle>
                    <CardDescription>11 status types with variants</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/design-system/components/form-field">
                <Card className="hover:border-primary/50 cursor-pointer transition-all">
                  <CardHeader>
                    <CardTitle className="text-base">Form Fields</CardTitle>
                    <CardDescription>React Hook Form + Zod</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/design-system/components/multi-step-form">
                <Card className="hover:border-primary/50 cursor-pointer transition-all">
                  <CardHeader>
                    <CardTitle className="text-base">Multi-Step Forms</CardTitle>
                    <CardDescription>Wizard with progress tracking</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/design-system/components/modals">
                <Card className="hover:border-primary/50 cursor-pointer transition-all">
                  <CardHeader>
                    <CardTitle className="text-base">Modal System</CardTitle>
                    <CardDescription>Confirmations & full-screen</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/design-system/components/data-table">
                <Card className="hover:border-primary/50 cursor-pointer transition-all">
                  <CardHeader>
                    <CardTitle className="text-base">Data Table</CardTitle>
                    <CardDescription>Sorting, filtering, selection</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
              <Link href="/design-system/components/states">
                <Card className="hover:border-primary/50 cursor-pointer transition-all">
                  <CardHeader>
                    <CardTitle className="text-base">State Components</CardTitle>
                    <CardDescription>Loading & error states</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t py-8">
        <div className="text-muted-foreground mx-auto max-w-5xl px-6 text-center text-sm">
          Built by <strong>opus</strong> for OneSource
        </div>
      </footer>
    </div>
  )
}

function SectionHeader({
  title,
  description,
  isNew,
}: {
  title: string
  description: string
  isNew: boolean
}) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
      {isNew && (
        <Badge variant="secondary" className="shrink-0">
          <Sparkle className="mr-1 h-3 w-3" />
          New
        </Badge>
      )}
    </div>
  )
}
