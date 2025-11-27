'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  Sparkles,
  Sun,
  Moon,
  Layers,
  Rocket,
  BarChart3,
  Briefcase,
  FileText,
  Settings,
  Upload,
  FolderOpen,
  ArrowRight,
  Building2,
  TrendingUp,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useEffect, useState } from 'react'

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="bg-background flex min-h-screen flex-col">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 relative">
              <Image 
                src="/logo/black.svg" 
                alt="Onesource Logo" 
                fill
                className="dark:hidden object-contain" 
              />
              <Image 
                src="/logo/white.svg" 
                alt="Onesource Logo" 
                fill
                className="hidden dark:block object-contain" 
              />
            </div>
            <div>
              <h1 className="text-lg font-bold">Onesource | Wireframe</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/design-system">
              <Button variant="ghost" size="sm">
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

      {/* Main Content */}
      <main className="flex-1 px-6 py-12">
        <div className="mx-auto w-full max-w-7xl space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <Badge className="mb-2" variant="secondary">
              Minimal Walkable Prototype
            </Badge>
            <h2 className="from-primary to-primary/60 bg-gradient-to-r bg-clip-text text-5xl font-bold text-transparent">
              OneSource
            </h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Next-generation VC deal flow platform connecting startups with investors.
              Explore all features with mock data.
            </p>
          </div>

          {/* Quick Start */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard">
              <Button size="lg" data-testid="launch-app">
                <Rocket className="mr-2 h-5 w-5" />
                Launch Investor View
              </Button>
            </Link>
            <Link href="/my-deals">
              <Button size="lg" variant="outline">
                <Building2 className="mr-2 h-5 w-5" />
                View as Startup
              </Button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Investor Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">For Investors</h3>
              </div>

              <Card className="group hover:shadow-lg transition-all cursor-pointer" data-testid="dashboard-card">
                <Link href="/dashboard" className="block">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <BarChart3 className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="flex items-center justify-between">
                          Dashboard
                          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardTitle>
                        <CardDescription>Overview of your deal pipeline and metrics</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Link>
              </Card>

              <Card className="group hover:shadow-lg transition-all cursor-pointer" data-testid="deals-card">
                <Link href="/deals" className="block">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Briefcase className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="flex items-center justify-between">
                          Deal Pipeline
                          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardTitle>
                        <CardDescription>
                          Review deals with filters, bulk actions, and status management
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Link>
              </Card>

              <Card className="group hover:shadow-lg transition-all cursor-pointer" data-testid="deal-detail-card">
                <Link href="/deals/deal-001" className="block">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="flex items-center justify-between">
                          Deal Details
                          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardTitle>
                        <CardDescription>
                          View sample deal with tabs, comments, tags, and status changes
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Link>
              </Card>

              <Card className="group hover:shadow-lg transition-all cursor-pointer" data-testid="settings-card">
                <Link href="/settings" className="block">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Settings className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="flex items-center justify-between">
                          Investment Profile
                          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardTitle>
                        <CardDescription>Configure your investment thesis and preferences</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Link>
              </Card>
            </div>

            {/* Startup Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">For Startups</h3>
              </div>

              <Card className="group hover:shadow-lg transition-all cursor-pointer" data-testid="submit-deal-card">
                <Link href="/submit/horizon-ventures" className="block">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Upload className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="flex items-center justify-between">
                          Submit Deal
                          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardTitle>
                        <CardDescription>
                          Complete 5-step form to submit your startup to investors
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Link>
              </Card>

              <Card className="group hover:shadow-lg transition-all cursor-pointer" data-testid="my-deals-card">
                <Link href="/my-deals" className="block">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <FolderOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="flex items-center justify-between">
                          My Submissions
                          <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardTitle>
                        <CardDescription>Track your deal submissions and their status</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Link>
              </Card>

              {/* Feature Highlights */}
              <Card className="border-primary/30 bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-lg">Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Multi-step deal submission with validation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Advanced filtering by status, stage, and alignment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Bulk actions for archiving and exporting deals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Internal comments and collaboration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Custom tags with color coding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Status management with history tracking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Real-time metrics and pipeline analytics</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tech Stack */}
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <div className="text-center space-y-3">
                <p className="text-sm font-medium text-muted-foreground">Built With</p>
                <div className="flex flex-wrap justify-center gap-3 text-sm">
                  <Badge variant="secondary">Next.js 14+</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                  <Badge variant="secondary">Tailwind CSS</Badge>
                  <Badge variant="secondary">shadcn/ui</Badge>
                  <Badge variant="secondary">Radix UI</Badge>
                  <Badge variant="secondary">TanStack Table</Badge>
                  <Badge variant="secondary">React Hook Form</Badge>
                  <Badge variant="secondary">Zod</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="text-muted-foreground mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm mb-2">
            Built by <strong>opus</strong> for the OneSource project
          </p>
          <p className="text-xs">
            Minimal Walkable Prototype • All features use mock data • No database required
          </p>
        </div>
      </footer>
    </div>
  )
}
