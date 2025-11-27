'use client'

import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  Layers,
  Rocket,
  CheckCircle2,
  Circle,
  ExternalLink,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getStatusCounts, getTotalCount } from '@/lib/design-system/registry'
import { useEffect, useState } from 'react'

// Progress data from tasks
const FOUNDATION_TASKS = [
  { id: '0.1.1', name: 'Initialize Next.js 14', completed: true },
  { id: '0.1.2', name: 'Tailwind + shadcn/ui + next-themes', completed: true },
  { id: '0.0.1', name: 'Define TypeScript types', completed: true },
  { id: '0.0.2', name: 'Create mock data JSON', completed: true },
  { id: '0.0.3', name: 'Mock data repository layer', completed: true },
  { id: '0.0.4', name: 'Mock auth context', completed: true },
  { id: '0.4.0', name: 'Landing Page + Design System', completed: true },
]

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const completedTasks = FOUNDATION_TASKS.filter((t) => t.completed).length
  const totalTasks = FOUNDATION_TASKS.length
  const progressPercent = Math.round((completedTasks / totalTasks) * 100)
  const statusCounts = getStatusCounts()
  const totalComponents = getTotalCount()

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary flex h-9 w-9 items-center justify-center rounded-lg">
              <Sparkles className="text-primary-foreground h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">OneSource</h1>
              <p className="text-muted-foreground text-xs">by opus</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/design-system">
              <Button variant="outline" size="sm" data-testid="design-system-link">
                <Layers className="mr-2 h-4 w-4" />
                Design System
              </Button>
            </Link>
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                data-testid="theme-toggle"
              >
                <Sun className="h-4 w-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute h-4 w-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-6 py-16">
        {/* Welcome */}
        <section className="mb-16 text-center">
          <Badge className="mb-4" variant="secondary">
            Agent: opus
          </Badge>
          <h2 className="from-primary to-primary/60 mb-4 bg-gradient-to-r bg-clip-text text-4xl font-bold text-transparent">
            Welcome to OneSource
          </h2>
          <p className="text-muted-foreground mx-auto mb-8 max-w-2xl text-xl">
            A next-generation VC deal flow platform connecting startups with investors. Built with
            care, designed to delight.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" data-testid="launch-app">
                <Rocket className="mr-2 h-4 w-4" />
                Launch App
              </Button>
            </Link>
            <Link href="/design-system">
              <Button variant="outline" size="lg" data-testid="explore-design-system">
                <Layers className="mr-2 h-4 w-4" />
                Design System
              </Button>
            </Link>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="mb-16">
          <Card className="border-primary/30 from-primary/5 to-primary/10 bg-gradient-to-br">
            <CardHeader>
              <CardTitle className="text-center text-sm font-medium">🚀 Quick Navigation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-2">
                <Link href="/design-system/components/deal-card">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                  >
                    Deal Cards
                  </Badge>
                </Link>
                <Link href="/design-system/components/startup-card">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                  >
                    Startup Cards
                  </Badge>
                </Link>
                <Link href="/design-system/components/investment-card">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                  >
                    Investment Cards
                  </Badge>
                </Link>
                <Link href="/design-system/components/badges">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                  >
                    Badge System
                  </Badge>
                </Link>
                <Link href="/design-system/components/states">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                  >
                    State Components
                  </Badge>
                </Link>
                <Link href="/design-system">
                  <Badge
                    variant="outline"
                    className="hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                  >
                    View All Components →
                  </Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Stats Grid */}
        <section className="mb-16 grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-muted-foreground text-sm font-medium">
                Foundation Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">{progressPercent}%</span>
                <span className="text-muted-foreground mb-1">complete</span>
              </div>
              <div className="bg-muted mt-2 h-2 overflow-hidden rounded-full">
                <div
                  className="bg-primary h-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-muted-foreground mt-2 text-xs">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-muted-foreground text-sm font-medium">
                Component Library
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">{statusCounts.ready}</span>
                <span className="text-muted-foreground mb-1">ready</span>
              </div>
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary" className="text-xs">
                  {statusCounts.draft} draft
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {statusCounts.skeleton} planned
                </Badge>
              </div>
              <p className="text-muted-foreground mt-2 text-xs">
                {totalComponents} total components
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-muted-foreground text-sm font-medium">
                Tech Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  <span>Next.js 16</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  <span>Tailwind CSS v4</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  <span>shadcn/ui</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  <span>TypeScript</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Task Progress */}
        <section className="mb-16">
          <h3 className="mb-6 text-2xl font-bold">Foundation Milestone</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {FOUNDATION_TASKS.map((task) => (
              <div key={task.id} className="bg-card flex items-center gap-3 rounded-lg border p-4">
                {task.completed ? (
                  <CheckCircle2 className="text-primary h-5 w-5 shrink-0" />
                ) : (
                  <Circle className="text-muted-foreground h-5 w-5 shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{task.name}</p>
                  <p className="text-muted-foreground text-xs">Task {task.id}</p>
                </div>
                {task.completed && (
                  <Badge variant="secondary" className="shrink-0">
                    Done
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* What's New */}
        <section className="mb-16">
          <div className="mb-6">
            <h3 className="text-2xl font-bold">Latest Updates ✨</h3>
            <p className="text-muted-foreground text-sm">Check out what's been added recently</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-primary/50 bg-primary/5">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="default">Latest</Badge>
                  <CardTitle className="text-base">Feature Card Components</CardTitle>
                </div>
                <CardDescription>
                  Deal, Startup, and Investment cards with hover states and responsive grids
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>DealCard with status & alignment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>StartupCard with logo & metrics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>InvestmentCard with financials</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <Link href="/design-system/components/deal-card">
                    <Button className="w-full" size="sm">
                      Deals
                    </Button>
                  </Link>
                  <Link href="/design-system/components/startup-card">
                    <Button className="w-full" variant="outline" size="sm">
                      Startups
                    </Button>
                  </Link>
                  <Link href="/design-system/components/investment-card">
                    <Button className="w-full" variant="outline" size="sm">
                      Investments
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/40 bg-primary/4">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="secondary">Previous</Badge>
                  <CardTitle className="text-base">Badge System</CardTitle>
                </div>
                <CardDescription>
                  Complete badge system with status, priority, funding stage, and risk indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>11 status badges with tooltips</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>Priority & risk level indicators</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>8 funding stage badges</span>
                  </div>
                </div>
                <Link href="/design-system/components/badges">
                  <Button className="w-full" variant="outline">
                    Explore Badges
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Component Gallery */}
        <section className="mb-16">
          <div className="mb-6">
            <h3 className="text-2xl font-bold">Component Gallery</h3>
            <p className="text-muted-foreground text-sm">
              Browse all ready-to-use components with live examples
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {/* Card Components */}
            <Card className="hover:border-primary/50 transition-all">
              <CardHeader>
                <CardTitle className="text-base">Card Components</CardTitle>
                <CardDescription>
                  Feature cards for deals, startups, and investments
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/design-system/components/deal-card">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Deal Cards
                  </Button>
                </Link>
                <Link href="/design-system/components/startup-card">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Startup Cards
                  </Button>
                </Link>
                <Link href="/design-system/components/investment-card">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Investment Cards
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Badge System */}
            <Card className="hover:border-primary/50 transition-all">
              <CardHeader>
                <CardTitle className="text-base">Badge System</CardTitle>
                <CardDescription>Status, priority, stage, and risk indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/design-system/components/badges">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    All Badges
                  </Button>
                </Link>
                <div className="text-muted-foreground pt-2 text-xs">
                  11 status types • 4 priorities • 8 stages • 4 risk levels
                </div>
              </CardContent>
            </Card>

            {/* State Components */}
            <Card className="hover:border-primary/50 transition-all">
              <CardHeader>
                <CardTitle className="text-base">State Components</CardTitle>
                <CardDescription>Loading, error, and empty states</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/design-system/components/states">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    View States
                  </Button>
                </Link>
                <div className="text-muted-foreground pt-2 text-xs">
                  Loaders • Skeletons • Error boundaries • Toasts
                </div>
              </CardContent>
            </Card>
          </div>

          {/* View All Link */}
          <div className="mt-6 text-center">
            <Link href="/design-system">
              <Button variant="ghost">
                Browse Complete Design System
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Other Agents */}
        <section className="mb-16">
          <h3 className="mb-6 text-2xl font-bold">Agent Network</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-dashed">
              <CardContent className="flex items-center justify-center p-8 text-center">
                <div>
                  <div className="bg-muted mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full">
                    <ExternalLink className="text-muted-foreground h-5 w-5" />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Other agents' demos will appear here
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-dashed">
              <CardContent className="flex items-center justify-center p-8 text-center">
                <div>
                  <div className="bg-muted mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full">
                    <ExternalLink className="text-muted-foreground h-5 w-5" />
                  </div>
                  <p className="text-muted-foreground text-sm">Friendly competition awaits</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="text-muted-foreground mx-auto max-w-6xl px-6 text-center text-sm">
          <p>
            Built with by <strong>opus</strong> for the OneSource project.
          </p>
          <p className="mt-1">Yellow theme &bull; shadcn/ui &bull; Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}
