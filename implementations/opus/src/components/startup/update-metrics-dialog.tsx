'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { Edit } from 'lucide-react'

// ============================================================================
// Update Metrics Dialog
// ============================================================================

export interface Metrics {
  mrr: string
  customers: string
  cac: string
  runway: string
  ltv: string
  nrr: string
  teamSize: string
  burn: string
}

interface UpdateMetricsDialogProps {
  children?: React.ReactNode
  currentMetrics?: Metrics
  onSave?: (metrics: Metrics) => void
}

const defaultMetrics: Metrics = {
  mrr: '250000',
  customers: '450',
  cac: '120',
  runway: '18',
  ltv: '850000',
  nrr: '95',
  teamSize: '32',
  burn: '180000',
}

export function UpdateMetricsDialog({ children, currentMetrics, onSave }: UpdateMetricsDialogProps) {
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  // Form state
  const [metrics, setMetrics] = useState<Metrics>(defaultMetrics)

  // Sync with currentMetrics when dialog opens or props change
  useEffect(() => {
    if (currentMetrics) {
      setMetrics(currentMetrics)
    }
  }, [currentMetrics, open])

  const handleSave = async () => {
    setSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    if (onSave) {
      onSave(metrics)
    }
    
    setSaving(false)
    setOpen(false)
  }

  const handleChange = (field: keyof Metrics, value: string) => {
    setMetrics((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" className="gap-2">
            <Edit className="h-4 w-4" />
            Update Metrics
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Update Your Metrics</DialogTitle>
          <DialogDescription>
            Keep your dashboard current by updating your key performance indicators
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="growth" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="growth">Growth</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>

          {/* Growth Metrics */}
          <TabsContent value="growth" className="space-y-4 mt-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="mrr">Monthly Recurring Revenue ($)</Label>
                  <Input
                    id="mrr"
                    type="number"
                    value={metrics.mrr}
                    onChange={(e) => handleChange('mrr', e.target.value)}
                    placeholder="250000"
                  />
                  <p className="text-xs text-muted-foreground">Current MRR</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customers">Active Customers</Label>
                  <Input
                    id="customers"
                    type="number"
                    value={metrics.customers}
                    onChange={(e) => handleChange('customers', e.target.value)}
                    placeholder="450"
                  />
                  <p className="text-xs text-muted-foreground">Total active paying customers</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ltv">Lifetime Value ($)</Label>
                  <Input
                    id="ltv"
                    type="number"
                    value={metrics.ltv}
                    onChange={(e) => handleChange('ltv', e.target.value)}
                    placeholder="850000"
                  />
                  <p className="text-xs text-muted-foreground">Average customer LTV</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nrr">Net Revenue Retention (%)</Label>
                  <Input
                    id="nrr"
                    type="number"
                    value={metrics.nrr}
                    onChange={(e) => handleChange('nrr', e.target.value)}
                    placeholder="95"
                    min="0"
                    max="200"
                  />
                  <p className="text-xs text-muted-foreground">Last 12 months NRR</p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Financial Metrics */}
          <TabsContent value="financial" className="space-y-4 mt-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cac">Customer Acquisition Cost ($)</Label>
                  <Input
                    id="cac"
                    type="number"
                    value={metrics.cac}
                    onChange={(e) => handleChange('cac', e.target.value)}
                    placeholder="120"
                  />
                  <p className="text-xs text-muted-foreground">Average CAC</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="burn">Monthly Burn ($)</Label>
                  <Input
                    id="burn"
                    type="number"
                    value={metrics.burn}
                    onChange={(e) => handleChange('burn', e.target.value)}
                    placeholder="180000"
                  />
                  <p className="text-xs text-muted-foreground">Monthly cash burn</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="runway">Runway (months)</Label>
                  <Input
                    id="runway"
                    type="number"
                    value={metrics.runway}
                    onChange={(e) => handleChange('runway', e.target.value)}
                    placeholder="18"
                  />
                  <p className="text-xs text-muted-foreground">Months of runway remaining</p>
                </div>
                <div className="space-y-2">
                  <Label>LTV/CAC Ratio</Label>
                  <div className="flex items-center h-10 px-3 border rounded-md bg-muted">
                    <span className="font-semibold">
                      {(parseFloat(metrics.ltv || '0') / (parseFloat(metrics.cac) || 1)).toFixed(1)}x
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Calculated automatically</p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Team Metrics */}
          <TabsContent value="team" className="space-y-4 mt-4">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="teamSize">Team Size</Label>
                <Input
                  id="teamSize"
                  type="number"
                  value={metrics.teamSize}
                  onChange={(e) => handleChange('teamSize', e.target.value)}
                  placeholder="32"
                />
                <p className="text-xs text-muted-foreground">Total full-time employees</p>
              </div>

              <Card className="bg-muted/50">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>Tip:</strong> Update your metrics monthly to keep investors informed
                    and maintain transparency. Regular updates build trust and show progress.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Metrics'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
