'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, FileText, Loader2, AlertTriangle, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { PageLoader } from '@/components/ui/page-loader'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import {
  CardSkeleton,
  TableSkeleton,
  FormSkeleton,
  DealCardSkeleton,
  ListSkeleton,
} from '@/components/ui/skeleton-variants'
import { toast } from 'sonner'

export default function StatesPage() {
  const [showPageLoader, setShowPageLoader] = useState(false)
  const [showError, setShowError] = useState(false)

  const triggerErrorBoundary = () => {
    setShowError(true)
  }

  const showToasts = () => {
    toast.success('Operation completed successfully!')
    setTimeout(() => toast.error('An error occurred'), 500)
    setTimeout(() => toast.info('Information message'), 1000)
    setTimeout(() => toast.warning('Warning message'), 1500)
  }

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
              <h1 className="text-lg font-bold">State Components</h1>
              <p className="text-muted-foreground text-xs">Loading, error, and empty states</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">State Management</h2>
          <p className="text-muted-foreground">
            Consistent UI states for loading, errors, and empty content across the application.
          </p>
        </section>

        {/* Page Loader */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Page Loader</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Full-screen or inline loading spinner for async operations.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Inline Loader</CardTitle>
              </CardHeader>
              <CardContent>
                <PageLoader fullScreen={false} message="Loading data..." />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Full Screen</CardTitle>
                <CardDescription>Click to preview</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => {
                    setShowPageLoader(true)
                    setTimeout(() => setShowPageLoader(false), 2000)
                  }}
                >
                  Show Full Screen Loader
                </Button>
                {showPageLoader && <PageLoader message="Loading application..." />}
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Empty State */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Empty State</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Placeholder when no content is available with optional action button.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">With Action</CardTitle>
              </CardHeader>
              <CardContent>
                <EmptyState
                  icon={FileText}
                  title="No deals yet"
                  description="Get started by submitting your first deal to the platform."
                  actionLabel="Submit a Deal"
                  onAction={() => toast.info('Navigating to create deal form')}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Without Action</CardTitle>
              </CardHeader>
              <CardContent>
                <EmptyState
                  icon={FileText}
                  title="No notifications"
                  description="You're all caught up! Check back later for new updates."
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Error Boundary */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Error Boundary</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Catches React errors and displays fallback UI with retry option.
          </p>
          <Card>
            <CardContent className="pt-6">
              <ErrorBoundary>
                {showError ? (
                  <ErrorComponent />
                ) : (
                  <div className="py-8 text-center">
                    <p className="text-muted-foreground mb-4 text-sm">
                      The content is rendering successfully
                    </p>
                    <Button variant="destructive" onClick={triggerErrorBoundary}>
                      Trigger Error
                    </Button>
                  </div>
                )}
              </ErrorBoundary>
            </CardContent>
          </Card>
        </section>

        {/* Toast Notifications */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Toast Notifications</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Non-blocking notifications for success, error, info, and warning messages.
          </p>
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <Button onClick={() => toast.success('Success!')} variant="outline">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Success
                </Button>
                <Button onClick={() => toast.error('Error occurred')} variant="outline">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Error
                </Button>
                <Button onClick={() => toast.info('Information')} variant="outline">
                  <Loader2 className="mr-2 h-4 w-4" />
                  Info
                </Button>
                <Button onClick={showToasts} variant="default">
                  Show All
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Skeleton Variants */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Skeleton Variants</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Pre-built skeleton components for common loading patterns.
          </p>
          <div className="space-y-6">
            <div>
              <h4 className="mb-2 text-sm font-medium">Card Skeleton</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <CardSkeleton />
                <CardSkeleton />
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-medium">Table Skeleton</h4>
              <Card>
                <CardContent className="pt-6">
                  <TableSkeleton rows={3} />
                </CardContent>
              </Card>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-medium">Form Skeleton</h4>
              <Card>
                <CardContent className="pt-6">
                  <FormSkeleton fields={3} />
                </CardContent>
              </Card>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-medium">Deal Card Skeleton</h4>
              <DealCardSkeleton />
            </div>

            <div>
              <h4 className="mb-2 text-sm font-medium">List Skeleton</h4>
              <Card>
                <CardContent className="pt-6">
                  <ListSkeleton items={3} />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">When to Use</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Loading States</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Async data fetching</li>
                  <li>Form submissions</li>
                  <li>Page transitions</li>
                  <li>Large file uploads</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Empty States</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Empty lists/tables</li>
                  <li>Search with no results</li>
                  <li>Cleared filters</li>
                  <li>New user onboarding</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Error States</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Failed API requests</li>
                  <li>Network errors</li>
                  <li>React render errors</li>
                  <li>Form validation errors</li>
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

// Component that throws an error for demonstration
function ErrorComponent(): React.ReactElement {
  throw new Error('This is a demonstration error')
}
