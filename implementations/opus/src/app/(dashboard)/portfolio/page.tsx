'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Briefcase } from 'lucide-react'

// ============================================================================
// Portfolio Page (Placeholder)
// ============================================================================

export default function PortfolioPage() {
  return (
    <div className="space-y-6" data-testid="portfolio-page">
      <div>
        <h1 className="text-2xl font-bold">Portfolio</h1>
        <p className="text-muted-foreground mt-1">
          Track your portfolio companies and investments.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Portfolio Overview
          </CardTitle>
          <CardDescription>View and manage your portfolio companies.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="bg-muted mb-4 rounded-full p-3">
              <Briefcase className="text-muted-foreground h-6 w-6" />
            </div>
            <h3 className="mb-1 text-lg font-semibold">Coming Soon</h3>
            <p className="text-muted-foreground max-w-sm text-sm">
              The portfolio view will be implemented in tasks 3.1.x (Investment Tracking).
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
