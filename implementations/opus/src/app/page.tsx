'use client'

import Link from 'next/link'
import { Sparkles, Sun, Moon, Layers, Rocket } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getStatusCounts } from '@/lib/design-system/registry'
import { useEffect, useState } from 'react'

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const statusCounts = getStatusCounts()

  return (
    <div className="bg-background flex min-h-screen flex-col">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary flex h-9 w-9 items-center justify-center rounded-lg">
              <Sparkles className="text-primary-foreground h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">OneSource</h1>
              <p className="text-muted-foreground text-xs">by opus</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                <Rocket className="mr-2 h-4 w-4" />
                App
              </Button>
            </Link>
            <Link href="/design-system">
              <Button variant="outline" size="sm">
                <Layers className="mr-2 h-4 w-4" />
                Design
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

      {/* Main Content */}
      <main className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="mx-auto w-full max-w-2xl space-y-8 text-center">
          {/* Hero */}
          <div>
            <Badge className="mb-4" variant="secondary">
              Agent: opus
            </Badge>
            <h2 className="from-primary to-primary/60 mb-4 bg-gradient-to-r bg-clip-text text-4xl font-bold text-transparent">
              OneSource
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Next-generation VC deal flow platform connecting startups with investors.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto" data-testid="launch-app">
                <Rocket className="mr-2 h-4 w-4" />
                Launch App
              </Button>
            </Link>
            <Link href="/design-system" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                data-testid="explore-design-system"
              >
                <Layers className="mr-2 h-4 w-4" />
                Design System
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <Card className="border-primary/30">
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-primary text-3xl font-bold">{statusCounts.ready}</div>
                  <div className="text-muted-foreground text-sm">Ready</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">{statusCounts.draft}</div>
                  <div className="text-muted-foreground text-sm">Draft</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-3xl font-bold">
                    {statusCounts.skeleton}
                  </div>
                  <div className="text-muted-foreground text-sm">Planned</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <div className="text-muted-foreground text-sm">
            Next.js 16 • Tailwind CSS v4 • shadcn/ui • TypeScript • Radix UI
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="text-muted-foreground mx-auto max-w-4xl px-6 text-center text-sm">
          Built by <strong>opus</strong> for the OneSource project
        </div>
      </footer>
    </div>
  )
}
