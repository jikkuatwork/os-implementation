'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, TrendingUp, TrendingDown, Edit, Send, Users, ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth'
import { dealsRepository } from '@/lib/repositories/deals'
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, TooltipProps } from 'recharts'
import { SendUpdateDialog, type Update } from '@/components/startup/send-update-dialog'
import { UpdateMetricsDialog, type Metrics } from '@/components/startup/update-metrics-dialog'
import type { Deal } from '@/types/database'
import { toast } from 'sonner'

// ============================================================================
// Mock Data for Startup KPIs
// ============================================================================

const initialMetrics: Metrics = {
  mrr: '250000',
  customers: '450',
  cac: '120',
  runway: '18',
  ltv: '850000',
  nrr: '95',
  teamSize: '32',
  burn: '180000',
}

const revenueData = [
  { month: 'Jul', revenue: 160 },
  { month: 'Aug', revenue: 180 },
  { month: 'Sep', revenue: 200 },
  { month: 'Oct', revenue: 220 },
  { month: 'Nov', revenue: 240 },
  { month: 'Dec', revenue: 250 },
]

const customerGrowthData = [
  { month: 'Jul', customers: 390, target: 380 },
  { month: 'Aug', customers: 405, target: 400 },
  { month: 'Sep', customers: 420, target: 415 },
  { month: 'Oct', customers: 435, target: 430 },
  { month: 'Nov', customers: 445, target: 445 },
  { month: 'Dec', customers: 450, target: 460 },
]

// Sparkline data for metric cards
const mrrTrendData = [
  { value: 200 },
  { value: 210 },
  { value: 205 },
  { value: 220 },
  { value: 240 },
  { value: 250 },
]

const customersTrendData = [
  { value: 390 },
  { value: 405 },
  { value: 420 },
  { value: 435 },
  { value: 445 },
  { value: 450 },
]

const teamSizeTrendData = [
  { value: 27 },
  { value: 28 },
  { value: 29 },
  { value: 30 },
  { value: 31 },
  { value: 32 },
]

const burnTrendData = [
  { value: 195 },
  { value: 190 },
  { value: 188 },
  { value: 185 },
  { value: 182 },
  { value: 180 },
]

const initialUpdates: Update[] = [
  {
    id: '1',
    title: 'December 2024 Update',
    date: 'Jan 5, 2025',
    preview: 'Strong finish to 2024! We hit $250K MRR, grew our customer base to 450, and expanded the team. Q1 2025 focus: enterprise segment and launching new features...',
    recipients: 8,
    views: 6,
  },
  {
    id: '2',
    title: 'November 2024 Update',
    date: 'Dec 3, 2024',
    preview: 'Continued momentum with 20% MoM growth. Closed 2 major enterprise deals. Preparing for Series B fundraise in Q1 2025...',
    recipients: 8,
    views: 8,
  },
  {
    id: '3',
    title: 'October 2024 Update',
    date: 'Nov 2, 2024',
    preview: 'Great quarter! Revenue up 28%, launched new enterprise features, and hired VP of Sales...',
    recipients: 8,
    views: 8,
  },
]

// ============================================================================
// Helper Functions
// ============================================================================

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`
  return `$${value}`
}

function formatNumber(value: number): string {
  return value.toLocaleString()
}

// ============================================================================
// Custom Tooltip Components
// ============================================================================

interface CustomRevenueTooltipProps extends TooltipProps<number, string> {}

function CustomRevenueTooltip({ active, payload, label }: CustomRevenueTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  return (
    <div className="bg-background border border-border rounded-lg shadow-lg p-3">
      <div className="text-sm font-medium mb-1">{label}</div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-foreground"></div>
        <span className="text-sm text-muted-foreground">MRR:</span>
        <span className="text-sm font-semibold">${payload[0].value}K</span>
      </div>
    </div>
  )
}

interface CustomCustomerTooltipProps extends TooltipProps<number, string> {}

function CustomCustomerTooltip({ active, payload, label }: CustomCustomerTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  return (
    <div className="bg-background border border-border rounded-lg shadow-lg p-3 min-w-[160px]">
      <div className="text-sm font-medium mb-2">{label}</div>
      <div className="space-y-1">
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              ></div>
              <span className="text-xs text-muted-foreground">{entry.name}:</span>
            </div>
            <span className="text-sm font-semibold">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================================================
// Metric Card Component
// ============================================================================

interface MetricCardProps {
  title: string
  value: string
  subtitle: string
  change?: number
  trend?: 'up' | 'down' | 'neutral'
  highlighted?: boolean
  isPercentage?: boolean
  sparklineData?: Array<{ value: number }>
}

function MetricCard({ title, value, subtitle, change, trend, highlighted, isPercentage, sparklineData }: MetricCardProps) {
  const getTrendColor = () => {
    if (!change || trend === 'neutral') return 'text-muted-foreground'

    // For metrics where increase is good
    if (title.includes('Revenue') || title.includes('Customers') || title.includes('LTV') || title.includes('Retention') || title.includes('Team')) {
      return trend === 'up' ? 'text-green-600' : 'text-red-600'
    }

    // For metrics where decrease is good (CAC, Burn)
    if (title.includes('Cost') || title.includes('Burn')) {
      return trend === 'down' ? 'text-green-600' : 'text-red-600'
    }

    return trend === 'up' ? 'text-green-600' : 'text-red-600'
  }

  const getTrendIcon = () => {
    if (!change || trend === 'neutral') return null
    return trend === 'up' ? '↑' : '↓'
  }

  const getSparklineColor = () => {
    if (!trend || trend === 'neutral') return 'hsl(var(--muted-foreground))'

    // For metrics where increase is good
    if (title.includes('Revenue') || title.includes('Customers') || title.includes('LTV') || title.includes('Retention') || title.includes('Team')) {
      return trend === 'up' ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)'
    }

    // For metrics where decrease is good (CAC, Burn)
    if (title.includes('Cost') || title.includes('Burn')) {
      return trend === 'down' ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)'
    }

    return trend === 'up' ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)'
  }

  return (
    <Card className={`${highlighted ? 'border-2 border-foreground/20 shadow-md' : 'border'} transition-all`}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between mb-2">
          <div className="text-3xl font-bold tracking-tight">{value}</div>
          {sparklineData && (
            <div className="h-12 w-24 -mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparklineData}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={getSparklineColor()}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
        <div className="text-sm font-medium text-muted-foreground mb-2">{title}</div>
        {change !== undefined && (
          <div className={`text-xs font-medium ${getTrendColor()}`}>
            {getTrendIcon()} {Math.abs(change)}% {subtitle}
          </div>
        )}
        {change === undefined && (
          <div className="text-xs text-muted-foreground">{subtitle}</div>
        )}
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Main Dashboard Page
// ============================================================================

export default function StartupDashboardPage() {
  const router = useRouter()
  const { user, isFounder } = useAuth()
  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)
  
  // Dashboard State
  const [metrics, setMetrics] = useState<Metrics>(initialMetrics)
  const [updates, setUpdates] = useState<Update[]>(initialUpdates)

  // Redirect non-founders
  useEffect(() => {
    if (!isFounder && user) {
      router.replace('/dashboard')
    }
  }, [isFounder, user, router])

  // Load deals
  useEffect(() => {
    async function loadDeals() {
      if (!user?.profile.default_organization_id) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const data = await dealsRepository.getByStartup(user.profile.default_organization_id)
        setDeals(data)
      } catch (error) {
        console.error('Failed to load deals:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDeals()
  }, [user])

  const handleUpdateMetrics = (newMetrics: Metrics) => {
    setMetrics(newMetrics)
    toast.success('Metrics updated successfully', {
      description: 'Your dashboard has been updated with the latest figures.'
    })
  }

  const handleSendUpdate = (newUpdate: Update) => {
    setUpdates([newUpdate, ...updates])
    toast.success('Update sent successfully', {
      description: `Sent to ${newUpdate.recipients} investors.`
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12" data-testid="startup-dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Track your key metrics and keep investors updated</p>
        </div>
        <SendUpdateDialog onSend={handleSendUpdate} />
      </div>

      {/* Key Metrics Grid */}
      <div>
        <h2 className="text-xl font-semibold mb-4 tracking-tight">Key Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Monthly Recurring Revenue"
            value={formatCurrency(parseFloat(metrics.mrr))}
            subtitle="from last month"
            change={25}
            trend="up"
            highlighted
            sparklineData={mrrTrendData}
          />
          <MetricCard
            title="Active Customers"
            value={formatNumber(parseFloat(metrics.customers))}
            subtitle="from last month"
            change={15}
            trend="up"
            sparklineData={customersTrendData}
          />
          <MetricCard
            title="Customer Acquisition Cost"
            value={formatCurrency(parseFloat(metrics.cac))}
            subtitle="from last month"
            change={8}
            trend="down"
          />
          <MetricCard
            title="Runway Remaining"
            value={`${metrics.runway}mo`}
            subtitle="At current burn"
          />
        </div>
      </div>

      {/* More Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Lifetime Value"
          value={formatCurrency(parseFloat(metrics.ltv))}
          subtitle={`LTV/CAC: ${(parseFloat(metrics.ltv) / parseFloat(metrics.cac)).toFixed(1)}x`}
        />
        <MetricCard
          title="Net Revenue Retention"
          value={`${metrics.nrr}%`}
          subtitle="Last 12 months"
        />
        <MetricCard
          title="Team Size"
          value={formatNumber(parseFloat(metrics.teamSize))}
          subtitle="this quarter"
          change={5}
          trend="up"
          sparklineData={teamSizeTrendData}
        />
        <MetricCard
          title="Monthly Burn"
          value={formatCurrency(parseFloat(metrics.burn))}
          subtitle="from last month"
          change={5}
          trend="up" 
          sparklineData={burnTrendData}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Revenue Growth Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Growth</CardTitle>
              <CardDescription>Monthly recurring revenue trend</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="month"
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    tickFormatter={(value) => `$${value}K`}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
                    content={<CustomRevenueTooltip />}
                  />
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--foreground))" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="hsl(var(--foreground))" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <Bar
                    dataKey="revenue"
                    fill="url(#colorRevenue)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Customer Growth Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Growth</CardTitle>
              <CardDescription>Active customers vs target growth</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={customerGrowthData}>
                  <defs>
                    <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--foreground))" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="hsl(var(--foreground))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="month"
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip content={<CustomCustomerTooltip />} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="customers"
                    stroke="hsl(var(--foreground))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorCustomers)"
                    name="Actual Customers"
                  />
                  <Area
                    type="monotone"
                    dataKey="target"
                    stroke="hsl(var(--muted-foreground))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fillOpacity={0}
                    name="Target"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent Updates */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Updates Sent</CardTitle>
              <CardDescription>Communication history with your investors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {updates.map((update, index) => (
                  <Card
                    key={update.id}
                    className={`${index === 0 ? 'border-2 border-foreground/10' : 'border'} hover:border-foreground/30 transition-colors cursor-pointer`}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">{update.title}</div>
                        <div className="text-sm text-muted-foreground">{update.date}</div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {update.preview}
                      </p>
                      <div className="flex items-center text-xs text-muted-foreground gap-3">
                        <span>Sent to {update.recipients} investors</span>
                        <span>•</span>
                        <span>{update.views} views</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 space-y-6">
            {/* Quick Actions */}
            <Card className="border-2 border-foreground/10">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <SendUpdateDialog onSend={handleSendUpdate}>
                  <Button className="w-full gap-2">
                    <Send className="h-4 w-4" />
                    Send New Update
                  </Button>
                </SendUpdateDialog>
                <UpdateMetricsDialog currentMetrics={metrics} onSave={handleUpdateMetrics}>
                  <Button variant="outline" className="w-full gap-2">
                    <Edit className="h-4 w-4" />
                    Update Metrics
                  </Button>
                </UpdateMetricsDialog>
                <Button variant="outline" className="w-full gap-2">
                  <Users className="h-4 w-4" />
                  View Investors
                </Button>
              </CardContent>
            </Card>

            {/* Investor Visibility */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Investor Visibility</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Horizon Ventures</span>
                    <Badge variant="secondary">Full access</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Catalyst Capital</span>
                    <Badge variant="secondary">Full access</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Angels (3)</span>
                    <Badge variant="outline">Basic metrics</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Learn how to make the most of your investor updates and dashboard.
                </p>
                <Button variant="link" className="p-0 h-auto text-sm text-foreground font-semibold">
                  View Documentation
                  <ArrowUpRight className="ml-1 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
