'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { DealCard, DealCardSkeleton } from '@/components/cards'
import { mockDeals } from '@/lib/mock-data/deals'

export default function DealCardPage() {
  const sampleDeals = mockDeals.slice(0, 3)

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
              <h1 className="text-lg font-bold">Deal Card Component</h1>
              <p className="text-muted-foreground text-xs">Display deal information with actions</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Deal Card</h2>
          <p className="text-muted-foreground mb-4">
            A comprehensive card component for displaying deal information including startup name,
            description, status badges, metrics, and actions.
          </p>
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm">
                <strong>Features:</strong> Status badge integration, alignment score display, hover
                states, responsive layout, and skeleton loading states.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Single Card Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Basic Example</h3>
          <div className="max-w-md">
            <DealCard deal={sampleDeals[0]} />
          </div>
        </section>

        {/* Grid Layout */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Responsive Grid Layout</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Cards automatically adjust to grid layouts and maintain consistent heights.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sampleDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </section>

        {/* Skeleton States */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Loading States</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Skeleton variants maintain layout structure while data loads.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <DealCardSkeleton />
            <DealCardSkeleton />
            <DealCardSkeleton />
          </div>
        </section>

        {/* Props Documentation */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Component Props</h3>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">DealCard Props</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">deal: Deal</code>
                  <p className="text-muted-foreground mt-1">
                    <strong>Required.</strong> The deal object containing all deal information.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">onClick?: () =&gt; void</code>
                  <p className="text-muted-foreground mt-1">
                    Optional click handler for the entire card. Makes card cursor pointer.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">className?: string</code>
                  <p className="text-muted-foreground mt-1">
                    Optional additional CSS classes for the card.
                  </p>
                </div>
                <div>
                  <code className="font-mono text-xs">skeleton?: boolean</code>
                  <p className="text-muted-foreground mt-1">
                    When true, renders a skeleton loading state. Default: false.
                  </p>
                </div>
              </div>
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
                  <li>Use in deal list views and dashboards</li>
                  <li>Show skeleton states while loading</li>
                  <li>Provide onClick for card interactions</li>
                  <li>Use responsive grid layouts</li>
                  <li>Keep cards at consistent heights</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">❌ Don't</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Override card padding inconsistently</li>
                  <li>Hide important status information</li>
                  <li>Make cards too wide (max-width recommended)</li>
                  <li>Remove hover states</li>
                  <li>Use without proper deal data</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Code Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Code Example</h3>
          <Card>
            <CardContent className="pt-6">
              <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
                <code>{`import { DealCard } from '@/components/cards'
import { mockDeals } from '@/lib/mock-data/deals'

export function DealsList() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {deals.map((deal) => (
        <DealCard
          key={deal.id}
          deal={deal}
          onClick={() => router.push(\`/deals/\${deal.id}\`)}
        />
      ))}
    </div>
  )
}`}</code>
              </pre>
            </CardContent>
          </Card>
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
