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
                  <Badge variant="default">New</Badge>
                  <CardTitle className="text-base">State Components</CardTitle>
                </div>
                <CardDescription>
                  Complete loading, error, and empty state system with toast notifications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>Page loader & skeleton variants</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>Error boundaries with retry</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>Toast notifications system</span>
                  </div>
                </div>
                <Link href="/design-system/components/states">
                  <Button className="w-full">
                    Explore State Components
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Code Quality Tools</CardTitle>
                <CardDescription>
                  ESLint, Prettier, and TypeScript strict mode configured
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>Format on save enabled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>Tailwind class sorting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary h-4 w-4" />
                    <span>Zero lint errors</span>
                  </div>
                </div>
                <Button className="w-full" variant="outline" disabled>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  All Set Up
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Design System Preview */}
        <section className="mb-16">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl font-bold">Design System Preview</h3>
            <Link href="/design-system">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <Card className="overflow-hidden">
            <CardContent className="p-8">
              <div className="grid gap-8 md:grid-cols-3">
                {/* Buttons Preview */}
                <div>
                  <h4 className="text-muted-foreground mb-4 text-sm font-medium">Buttons</h4>
                  <div className="space-y-2">
                    <Button className="w-full">Primary</Button>
                    <Button variant="secondary" className="w-full">
                      Secondary
                    </Button>
                    <Button variant="outline" className="w-full">
                      Outline
                    </Button>
                  </div>
                </div>

                {/* Badges Preview */}
                <div>
                  <h4 className="text-muted-foreground mb-4 text-sm font-medium">Badges</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                  </div>
                </div>

                {/* Theme Preview */}
                <div>
                  <h4 className="text-muted-foreground mb-4 text-sm font-medium">Theme Colors</h4>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="bg-primary aspect-square rounded-lg" title="Primary" />
                    <div className="bg-secondary aspect-square rounded-lg" title="Secondary" />
                    <div className="bg-muted aspect-square rounded-lg" title="Muted" />
                    <div className="bg-accent aspect-square rounded-lg" title="Accent" />
                    <div className="bg-destructive aspect-square rounded-lg" title="Destructive" />
                    <div className="bg-card aspect-square rounded-lg border" title="Card" />
                    <div className="bg-popover aspect-square rounded-lg border" title="Popover" />
                    <div
                      className="bg-background aspect-square rounded-lg border"
                      title="Background"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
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
                    Other agents&apos; demos will appear here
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
