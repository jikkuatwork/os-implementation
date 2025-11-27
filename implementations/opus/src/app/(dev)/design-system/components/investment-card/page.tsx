'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { InvestmentCard, InvestmentCardSkeleton } from '@/components/cards'
import { mockInvestments } from '@/lib/mock-data/investments'

export default function InvestmentCardPage() {
  const sampleInvestments = mockInvestments.slice(0, 3)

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
              <h1 className="text-lg font-bold">Investment Card Component</h1>
              <p className="text-muted-foreground text-xs">
                Display investment details and metrics
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Investment Card</h2>
          <p className="text-muted-foreground mb-4">
            A card component for displaying investment information including amount, date,
            valuation, ownership, and status. Perfect for portfolio tracking and investment history
            views.
          </p>
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm">
                <strong>Features:</strong> Currency formatting, status badges (active/exited), lead
                investor indicator, post-money valuation, ownership percentage, funding stage
                badges, and skeleton loading states.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Single Card Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Basic Example</h3>
          <div className="max-w-md">
            <InvestmentCard investment={sampleInvestments[0]} startupName="NeuralFlow AI" />
          </div>
        </section>

        {/* Different States */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Investment States</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Cards show different information based on investment status and type.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <InvestmentCard investment={sampleInvestments[0]} startupName="NeuralFlow AI" />
            <InvestmentCard investment={sampleInvestments[1]} startupName="GreenGrid Energy" />
            <InvestmentCard investment={sampleInvestments[2]} startupName="TechCorp" />
          </div>
        </section>

        {/* Skeleton States */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Loading States</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Skeleton variants for async data loading.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <InvestmentCardSkeleton />
            <InvestmentCardSkeleton />
            <InvestmentCardSkeleton />
          </div>
        </section>

        {/* Props Documentation */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Component Props</h3>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">InvestmentCard Props</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">investment: Investment</code>
                  <p className="text-muted-foreground mt-1">
                    <strong>Required.</strong> The investment object containing all investment data.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">startupName?: string</code>
                  <p className="text-muted-foreground mt-1">
                    Optional startup name to display. If not provided, shows investment ID.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">onClick?: () =&gt; void</code>
                  <p className="text-muted-foreground mt-1">
                    Optional click handler for the entire card.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">className?: string</code>
                  <p className="text-muted-foreground mt-1">Additional CSS classes.</p>
                </div>
                <div>
                  <code className="font-mono text-xs">skeleton?: boolean</code>
                  <p className="text-muted-foreground mt-1">
                    When true, renders skeleton state. Default: false.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Key Features</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Smart Currency Formatting</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Automatically formats amounts as $2.5M for millions, $500K for thousands, with
                  full numbers for smaller amounts. Consistent and readable across all sizes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Status Indicators</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Color-coded status badges (active/exited/written_off) provide instant visual
                  feedback on investment state. Lead investor badge highlights leadership roles.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Comprehensive Metrics</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Shows investment date, post-money valuation, ownership percentage, and funding
                  stage with appropriate icons for quick scanning.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Responsive Design</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Adapts gracefully to different screen sizes while maintaining readability. Works
                  in grids of 1, 2, or 3 columns.
                </p>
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
                  <li>Use for portfolio tracking views</li>
                  <li>Provide startup name when available</li>
                  <li>Show skeleton states during loading</li>
                  <li>Group by investment status or stage</li>
                  <li>Use in responsive grid layouts</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">❌ Don't</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Override status color meanings</li>
                  <li>Hide important financial metrics</li>
                  <li>Make cards too narrow for content</li>
                  <li>Display incomplete investment data</li>
                  <li>Mix different card sizes in same view</li>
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
                <code>{`import { InvestmentCard } from '@/components/cards'

export function PortfolioView() {
  const { investments, isLoading } = useInvestments()

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <InvestmentCard key={i} skeleton />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {investments.map((investment) => (
        <InvestmentCard
          key={investment.id}
          investment={investment}
          startupName={investment.startup?.name}
          onClick={() => navigate(\`/investments/\${investment.id}\`)}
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
