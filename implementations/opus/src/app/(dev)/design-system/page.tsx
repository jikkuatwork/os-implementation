'use client'

import Link from 'next/link'
import { useState, useMemo, useEffect } from 'react'
import { useTheme } from 'next-themes'
import {
  Search,
  Sun,
  Moon,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  ArrowRight,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  COMPONENT_REGISTRY,
  getStatusCounts,
  type ComponentStatus,
} from '@/lib/design-system/registry'

const STATUS_CONFIG: Record<
  ComponentStatus,
  { label: string; icon: typeof CheckCircle2; color: string }
> = {
  ready: { label: 'Ready', icon: CheckCircle2, color: 'text-primary' },
  draft: { label: 'Draft', icon: AlertCircle, color: 'text-warning' },
  skeleton: { label: 'Planned', icon: Clock, color: 'text-muted-foreground' },
}

export default function DesignSystemPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<ComponentStatus | 'all'>('all')

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const statusCounts = getStatusCounts()

  const filteredComponents = useMemo(() => {
    return COMPONENT_REGISTRY.filter((component) => {
      if (searchQuery) {
        const search = searchQuery.toLowerCase()
        const matchesName = component.name.toLowerCase().includes(search)
        const matchesDescription = component.description.toLowerCase().includes(search)
        if (!matchesName && !matchesDescription) return false
      }
      if (statusFilter !== 'all' && component.status !== statusFilter) {
        return false
      }
      return true
    })
  }, [searchQuery, statusFilter])

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="bg-primary flex h-9 w-9 items-center justify-center rounded-lg">
                <Layers className="text-primary-foreground h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Design System</h1>
                <p className="text-muted-foreground text-xs">by opus</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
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

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Hero */}
        <section className="mb-8">
          <h2 className="mb-2 text-3xl font-bold">Component Library</h2>
          <p className="text-muted-foreground">
            Live previews of all UI components. Toggle dark mode to see both themes.
          </p>
        </section>

        {/* Featured: New State Components */}
        <section className="mb-8">
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="bg-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <Sparkles className="text-primary-foreground h-6 w-6" />
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Badge variant="default">New</Badge>
                    <h3 className="font-semibold">State Components Collection</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Complete system for loading, error, and empty states with interactive demos
                  </p>
                </div>
              </div>
              <Link href="/design-system/components/states">
                <Button>
                  Explore
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-3 gap-4">
          <button
            onClick={() => setStatusFilter(statusFilter === 'ready' ? 'all' : 'ready')}
            className={`rounded-lg border p-4 text-left transition-colors ${
              statusFilter === 'ready' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
            }`}
            data-testid="filter-ready"
          >
            <div className="mb-1 flex items-center gap-2">
              <CheckCircle2 className="text-primary h-4 w-4" />
              <span className="text-sm font-medium">Ready</span>
            </div>
            <span className="text-2xl font-bold">{statusCounts.ready}</span>
          </button>
          <button
            onClick={() => setStatusFilter(statusFilter === 'draft' ? 'all' : 'draft')}
            className={`rounded-lg border p-4 text-left transition-colors ${
              statusFilter === 'draft'
                ? 'border-yellow-500 bg-yellow-500/5'
                : 'hover:border-yellow-500/50'
            }`}
            data-testid="filter-draft"
          >
            <div className="mb-1 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-medium">Draft</span>
            </div>
            <span className="text-2xl font-bold">{statusCounts.draft}</span>
          </button>
          <button
            onClick={() => setStatusFilter(statusFilter === 'skeleton' ? 'all' : 'skeleton')}
            className={`rounded-lg border p-4 text-left transition-colors ${
              statusFilter === 'skeleton'
                ? 'border-muted-foreground bg-muted/50'
                : 'hover:border-muted-foreground/50'
            }`}
            data-testid="filter-skeleton"
          >
            <div className="mb-1 flex items-center gap-2">
              <Clock className="text-muted-foreground h-4 w-4" />
              <span className="text-sm font-medium">Planned</span>
            </div>
            <span className="text-2xl font-bold">{statusCounts.skeleton}</span>
          </button>
        </section>

        {/* Search */}
        <section className="mb-8">
          <div className="relative max-w-md">
            <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <Input
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="search-input"
            />
          </div>
        </section>

        {/* Live Component Showcases */}
        <div className="space-y-12">
          {/* Buttons */}
          {filteredComponents.some((c) => c.slug === 'button') && (
            <ComponentShowcase
              title="Button"
              description="Trigger actions and events with customizable styles."
              status="ready"
              slug="button"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">
                    <Sparkles className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button disabled>Disabled</Button>
                  <Button disabled>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading
                  </Button>
                </div>
              </div>
            </ComponentShowcase>
          )}

          {/* Badge */}
          {filteredComponents.some((c) => c.slug === 'badge') && (
            <ComponentShowcase
              title="Badge"
              description="Small labels for status, categories, or counts."
              status="ready"
              slug="badge"
            >
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </ComponentShowcase>
          )}

          {/* Input */}
          {filteredComponents.some((c) => c.slug === 'input') && (
            <ComponentShowcase
              title="Input"
              description="Text input field for forms."
              status="ready"
              slug="input"
            >
              <div className="max-w-sm space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="demo-input">Label</Label>
                  <Input id="demo-input" placeholder="Enter text..." />
                </div>
                <Input placeholder="With placeholder" />
                <Input defaultValue="With default value" />
                <Input disabled placeholder="Disabled" />
              </div>
            </ComponentShowcase>
          )}

          {/* Card */}
          {filteredComponents.some((c) => c.slug === 'card') && (
            <ComponentShowcase
              title="Card"
              description="Container for related content and actions."
              status="ready"
              slug="card"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Card Title</CardTitle>
                    <CardDescription>Card description goes here</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Cards group related content and actions together.
                    </p>
                  </CardContent>
                </Card>
                <Card className="hover:border-primary cursor-pointer transition-colors">
                  <CardHeader>
                    <CardTitle>Interactive Card</CardTitle>
                    <CardDescription>Click me!</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Cards can be made interactive with hover states.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </ComponentShowcase>
          )}

          {/* Skeleton */}
          {filteredComponents.some((c) => c.slug === 'skeleton') && (
            <ComponentShowcase
              title="Skeleton"
              description="Placeholder loading state for content."
              status="ready"
              slug="skeleton"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                  <Skeleton className="h-4 w-[150px]" />
                </div>
                <div className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[150px]" />
                    <Skeleton className="h-4 w-[100px]" />
                  </div>
                </div>
              </div>
            </ComponentShowcase>
          )}

          {/* Table */}
          {filteredComponents.some((c) => c.slug === 'table') && (
            <ComponentShowcase
              title="Table"
              description="Display tabular data with headers and rows."
              status="ready"
              slug="table"
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Stage</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">NeuralFlow AI</TableCell>
                    <TableCell>Series A</TableCell>
                    <TableCell>
                      <Badge>Reviewing</Badge>
                    </TableCell>
                    <TableCell className="text-right">$8,000,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">GreenGrid Energy</TableCell>
                    <TableCell>Seed</TableCell>
                    <TableCell>
                      <Badge variant="secondary">Meeting</Badge>
                    </TableCell>
                    <TableCell className="text-right">$3,000,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">CodeShip Labs</TableCell>
                    <TableCell>Series A</TableCell>
                    <TableCell>
                      <Badge variant="outline">Partner Review</Badge>
                    </TableCell>
                    <TableCell className="text-right">$10,000,000</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </ComponentShowcase>
          )}

          {/* Dialog */}
          {filteredComponents.some((c) => c.slug === 'dialog') && (
            <ComponentShowcase
              title="Dialog"
              description="Modal dialog for important content or actions."
              status="ready"
              slug="dialog"
            >
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Dialog Title</DialogTitle>
                    <DialogDescription>
                      This is a modal dialog. It can contain any content and is useful for
                      confirmations, forms, or displaying important information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p className="text-muted-foreground text-sm">
                      Dialog content goes here. You can add forms, information, or any other
                      content.
                    </p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline">Cancel</Button>
                    <Button>Confirm</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </ComponentShowcase>
          )}

          {/* Dropdown Menu */}
          {filteredComponents.some((c) => c.slug === 'dropdown-menu') && (
            <ComponentShowcase
              title="Dropdown Menu"
              description="Menu that appears on click with a list of actions."
              status="ready"
              slug="dropdown-menu"
            >
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Open Menu</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Share</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ComponentShowcase>
          )}

          {/* Theme Toggle */}
          {filteredComponents.some((c) => c.slug === 'theme-toggle') && (
            <ComponentShowcase
              title="Theme Toggle"
              description="Switch between light and dark modes."
              status="ready"
              slug="theme-toggle"
            >
              <div className="flex items-center gap-4">
                {mounted && (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => setTheme('light')}
                      className={theme === 'light' ? 'border-primary' : ''}
                    >
                      <Sun className="mr-2 h-4 w-4" />
                      Light
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setTheme('dark')}
                      className={theme === 'dark' ? 'border-primary' : ''}
                    >
                      <Moon className="mr-2 h-4 w-4" />
                      Dark
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setTheme('system')}
                      className={theme === 'system' ? 'border-primary' : ''}
                    >
                      System
                    </Button>
                  </>
                )}
              </div>
            </ComponentShowcase>
          )}

          {/* Planned Components */}
          {statusFilter !== 'ready' &&
            filteredComponents.filter((c) => c.status === 'skeleton').length > 0 && (
              <section>
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <Clock className="text-muted-foreground h-5 w-5" />
                  Planned Components
                </h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredComponents
                    .filter((c) => c.status === 'skeleton')
                    .map((component) => (
                      <Card key={component.slug} className="border-dashed">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">{component.name}</CardTitle>
                            <Badge variant="outline">Planned</Badge>
                          </div>
                          <CardDescription>{component.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="bg-muted/30 flex h-20 items-center justify-center rounded-lg border border-dashed">
                            <span className="text-muted-foreground text-sm">Coming Soon</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </section>
            )}
        </div>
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

// Component Showcase wrapper
function ComponentShowcase({
  title,
  description,
  status,
  slug,
  children,
}: {
  title: string
  description: string
  status: ComponentStatus
  slug: string
  children: React.ReactNode
}) {
  const StatusIcon = STATUS_CONFIG[status].icon

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-semibold">{title}</h3>
            <Badge
              variant={
                status === 'ready' ? 'default' : status === 'draft' ? 'secondary' : 'outline'
              }
            >
              <StatusIcon className={`mr-1 h-3 w-3 ${STATUS_CONFIG[status].color}`} />
              {STATUS_CONFIG[status].label}
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1 text-sm">{description}</p>
        </div>
        <Link href={`/design-system/components/${slug}`}>
          <Button variant="ghost" size="sm">
            View Details
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>
      <Card>
        <CardContent className="p-6">{children}</CardContent>
      </Card>
    </section>
  )
}
