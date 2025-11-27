'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  StatusBadge,
  PriorityBadge,
  StageBadge,
  RiskBadge,
  type Priority,
  type RiskLevel,
} from '@/components/badges'
import type { DealStatus, FundingStage } from '@/types/database'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const DEAL_STATUSES: DealStatus[] = [
  'draft',
  'submitted',
  'new',
  'reviewing',
  'meeting_scheduled',
  'partner_review',
  'due_diligence',
  'investment',
  'pass',
  'rejected',
  'archived',
]

const PRIORITIES: Priority[] = ['critical', 'high', 'medium', 'low']

const FUNDING_STAGES: FundingStage[] = [
  'pre_seed',
  'seed',
  'series_a',
  'series_b',
  'series_c',
  'series_d_plus',
  'growth',
  'ipo',
]

const RISK_LEVELS: RiskLevel[] = ['low', 'medium', 'high', 'critical']

const VARIANTS = ['solid', 'outline', 'subtle'] as const

export default function BadgesPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/design-system">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold">Badge System</h1>
              <p className="text-muted-foreground text-xs">
                Status, priority, stage, and risk badges
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Badge Components</h2>
          <p className="text-muted-foreground mb-4">
            Consistent, color-coded badges for displaying status, priority, funding stage, and risk
            levels across the platform.
          </p>
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm">
                <strong>Hover over any badge</strong> to see a tooltip with detailed description.
                All badges support three visual variants: solid, outline, and subtle.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Status Badges */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Status Badges</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Used to display deal status throughout the pipeline. Colors indicate progress and
            outcome.
          </p>

          <div className="space-y-6">
            {VARIANTS.map((variant) => (
              <Card key={variant}>
                <CardHeader>
                  <CardTitle className="text-base capitalize">{variant} Variant</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {DEAL_STATUSES.map((status) => (
                      <StatusBadge key={status} status={status} variant={variant} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Status Reference Table */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-base">Status Reference</CardTitle>
              <CardDescription>When to use each status badge</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Badge</TableHead>
                    <TableHead>Meaning</TableHead>
                    <TableHead>Typical Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-mono text-sm">draft</TableCell>
                    <TableCell>
                      <StatusBadge status="draft" showTooltip={false} />
                    </TableCell>
                    <TableCell>Deal being prepared</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      Complete and submit
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-sm">submitted</TableCell>
                    <TableCell>
                      <StatusBadge status="submitted" showTooltip={false} />
                    </TableCell>
                    <TableCell>Awaiting initial review</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      Assign to analyst
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-sm">reviewing</TableCell>
                    <TableCell>
                      <StatusBadge status="reviewing" showTooltip={false} />
                    </TableCell>
                    <TableCell>Under active review</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      Complete analysis
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-sm">investment</TableCell>
                    <TableCell>
                      <StatusBadge status="investment" showTooltip={false} />
                    </TableCell>
                    <TableCell>Successfully invested</TableCell>
                    <TableCell className="text-muted-foreground text-sm">Track portfolio</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* Priority Badges */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Priority Badges</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Indicate urgency and importance of deals or tasks. Icons help with quick scanning.
          </p>

          <div className="space-y-6">
            {VARIANTS.map((variant) => (
              <Card key={variant}>
                <CardHeader>
                  <CardTitle className="text-base capitalize">{variant} Variant</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {PRIORITIES.map((priority) => (
                      <PriorityBadge key={priority} priority={priority} variant={variant} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Without Icons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {PRIORITIES.map((priority) => (
                    <PriorityBadge key={priority} priority={priority} showIcon={false} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Stage Badges */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Funding Stage Badges</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Show the company's current funding stage. Colors progress from violet (early) to amber
            (IPO).
          </p>

          <div className="space-y-6">
            {VARIANTS.map((variant) => (
              <Card key={variant}>
                <CardHeader>
                  <CardTitle className="text-base capitalize">{variant} Variant</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {FUNDING_STAGES.map((stage) => (
                      <StageBadge key={stage} stage={stage} variant={variant} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-base">Typical Investment Sizes</CardTitle>
              <CardDescription>Reference guide for funding stages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <StageBadge stage="pre_seed" showTooltip={false} />
                  <span className="text-muted-foreground text-sm">$50K - $500K</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <StageBadge stage="seed" showTooltip={false} />
                  <span className="text-muted-foreground text-sm">$500K - $3M</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <StageBadge stage="series_a" showTooltip={false} />
                  <span className="text-muted-foreground text-sm">$2M - $15M</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <StageBadge stage="series_b" showTooltip={false} />
                  <span className="text-muted-foreground text-sm">$10M - $50M</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <StageBadge stage="series_c" showTooltip={false} />
                  <span className="text-muted-foreground text-sm">$30M - $100M</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <StageBadge stage="growth" showTooltip={false} />
                  <span className="text-muted-foreground text-sm">$50M+</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Risk Badges */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Risk Level Badges</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Communicate risk assessment at a glance. Shield icons reinforce the security/risk theme.
          </p>

          <div className="space-y-6">
            {VARIANTS.map((variant) => (
              <Card key={variant}>
                <CardHeader>
                  <CardTitle className="text-base capitalize">{variant} Variant</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {RISK_LEVELS.map((risk) => (
                      <RiskBadge key={risk} risk={risk} variant={variant} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Without Icons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {RISK_LEVELS.map((risk) => (
                    <RiskBadge key={risk} risk={risk} showIcon={false} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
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
                  <li>Use tooltips for additional context</li>
                  <li>Choose variant based on UI density</li>
                  <li>Be consistent across similar contexts</li>
                  <li>Use solid variant for primary emphasis</li>
                  <li>Group related badges together</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">❌ Don't</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Mix variants inconsistently</li>
                  <li>Use too many badges in one area</li>
                  <li>Override colors for custom meanings</li>
                  <li>Hide important status information</li>
                  <li>Use badges as interactive buttons</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t py-8">
        <div className="text-muted-foreground mx-auto max-w-6xl px-6 text-center text-sm">
          <p>
            OneSource Design System &bull; Built by <strong>opus</strong>
          </p>
        </div>
      </footer>
    </div>
  )
}
