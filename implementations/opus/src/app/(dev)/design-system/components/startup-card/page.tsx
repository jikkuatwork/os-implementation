'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { StartupCard, StartupCardSkeleton } from '@/components/cards'
import { mockOrganizations } from '@/lib/mock-data/organizations'

export default function StartupCardPage() {
  const startups = mockOrganizations.filter((org) => org.type === 'startup').slice(0, 3)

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
              <h1 className="text-lg font-bold">Startup Card Component</h1>
              <p className="text-muted-foreground text-xs">Display startup profiles and metrics</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Startup Card</h2>
          <p className="text-muted-foreground mb-4">
            A card component for displaying startup information including logo, name, description,
            metrics, and quick actions like visiting website or viewing profile.
          </p>
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm">
                <strong>Features:</strong> Logo display with fallback, team size and founding year
                metrics, location display, external website link, and skeleton loading states.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Single Card Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Basic Example</h3>
          <div className="max-w-md">
            <StartupCard startup={startups[0]} teamSize={12} foundingYear={2023} />
          </div>
        </section>

        {/* Grid Layout */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Responsive Grid Layout</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Startup cards work well in grid layouts for portfolio or directory views.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StartupCard startup={startups[0]} teamSize={12} foundingYear={2023} />
            <StartupCard startup={startups[1]} teamSize={8} foundingYear={2023} />
            <StartupCard startup={startups[2]} teamSize={15} foundingYear={2022} />
          </div>
        </section>

        {/* Skeleton States */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Loading States</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Skeleton variants for async data loading.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StartupCardSkeleton />
            <StartupCardSkeleton />
            <StartupCardSkeleton />
          </div>
        </section>

        {/* Props Documentation */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Component Props</h3>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">StartupCard Props</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">startup: Organization</code>
                  <p className="text-muted-foreground mt-1">
                    <strong>Required.</strong> The organization object (must be type='startup').
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">teamSize?: number</code>
                  <p className="text-muted-foreground mt-1">
                    Optional team size to display. If provided, shows member count.
                  </p>
                </div>
                <div className="border-b pb-3">
                  <code className="font-mono text-xs">foundingYear?: number</code>
                  <p className="text-muted-foreground mt-1">Optional founding year to display.</p>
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
                  <li>Use for startup directory/portfolio views</li>
                  <li>Provide team size and founding year when available</li>
                  <li>Include working website links</li>
                  <li>Show skeleton while loading startup data</li>
                  <li>Use consistent grid layouts</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">❌ Don't</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Use for non-startup organizations</li>
                  <li>Hide important startup information</li>
                  <li>Make cards too narrow (min-width needed)</li>
                  <li>Override logo display inconsistently</li>
                  <li>Disable website link without reason</li>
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
                <code>{`import { StartupCard } from '@/components/cards'

export function StartupPortfolio() {
  const startups = useStartups() // Your data fetching

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {startups.map((startup) => (
        <StartupCard
          key={startup.id}
          startup={startup}
          teamSize={startup.team_size}
          foundingYear={startup.founding_year}
          onClick={() => navigateToStartup(startup.id)}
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
