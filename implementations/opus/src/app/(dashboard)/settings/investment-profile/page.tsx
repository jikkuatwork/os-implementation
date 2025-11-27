'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useAuth } from '@/contexts/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'
import { investmentsRepository } from '@/lib/repositories/investments'
import { Loader2, Save, TrendingUp } from 'lucide-react'
import type { FundingStage, InvestorProfile } from '@/types/database'
import taxonomy from '@/data/taxonomy.json'

// ============================================================================
// Constants
// ============================================================================

const FUNDING_STAGES: { value: FundingStage; label: string }[] = [
  { value: 'pre_seed', label: 'Pre-Seed' },
  { value: 'seed', label: 'Seed' },
  { value: 'series_a', label: 'Series A' },
  { value: 'series_b', label: 'Series B' },
  { value: 'series_c', label: 'Series C' },
  { value: 'series_d_plus', label: 'Series D+' },
  { value: 'growth', label: 'Growth' },
  { value: 'ipo', label: 'IPO' },
]

// ============================================================================
// Form Schema
// ============================================================================

const investorProfileSchema = z.object({
  thesis: z.string().min(50, 'Thesis must be at least 50 characters'),
  anti_thesis: z.string().optional(),
  preferred_stages: z.array(z.string()).min(1, 'Select at least one stage'),
  preferred_industries: z.array(z.string()).min(1, 'Select at least one industry'),
  preferred_geographies: z.array(z.string()).min(1, 'Select at least one geography'),
  check_size_min: z.number().min(0, 'Must be at least 0').optional(),
  check_size_max: z.number().min(0, 'Must be at least 0').optional(),
  weight_industry: z.number().min(0).max(100),
  weight_stage: z.number().min(0).max(100),
  weight_geography: z.number().min(0).max(100),
  weight_check_size: z.number().min(0).max(100),
})

type InvestorProfileFormData = z.infer<typeof investorProfileSchema>

// ============================================================================
// Investment Profile Page
// ============================================================================

export default function InvestmentProfilePage() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const form = useForm<InvestorProfileFormData>({
    resolver: zodResolver(investorProfileSchema),
    defaultValues: {
      thesis: '',
      anti_thesis: '',
      preferred_stages: [],
      preferred_industries: [],
      preferred_geographies: [],
      check_size_min: undefined,
      check_size_max: undefined,
      weight_industry: 25,
      weight_stage: 25,
      weight_geography: 25,
      weight_check_size: 25,
    },
  })

  // Load existing profile
  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.currentOrganization?.id) return

      try {
        setLoading(true)
        const profile = await investmentsRepository.getInvestorProfile(
          user.currentOrganization.id
        )

        if (profile) {
          form.reset({
            thesis: profile.thesis,
            anti_thesis: profile.anti_thesis || '',
            preferred_stages: profile.preferred_stages,
            preferred_industries: profile.preferred_industries,
            preferred_geographies: profile.preferred_geographies,
            check_size_min: profile.check_size_min || undefined,
            check_size_max: profile.check_size_max || undefined,
            weight_industry: profile.matching_weights.industry,
            weight_stage: profile.matching_weights.stage,
            weight_geography: profile.matching_weights.geography,
            weight_check_size: profile.matching_weights.check_size,
          })
        }
      } catch (error) {
        console.error('Failed to load profile:', error)
        toast.error('Failed to load investment profile')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [user?.currentOrganization?.id])

  // Save profile
  const onSubmit = async (data: InvestorProfileFormData) => {
    if (!user?.currentOrganization?.id) return

    try {
      setSaving(true)

      const profileData: Partial<InvestorProfile> = {
        thesis: data.thesis,
        anti_thesis: data.anti_thesis || null,
        preferred_stages: data.preferred_stages as FundingStage[],
        preferred_industries: data.preferred_industries,
        preferred_geographies: data.preferred_geographies,
        check_size_min: data.check_size_min || null,
        check_size_max: data.check_size_max || null,
        matching_weights: {
          industry: data.weight_industry,
          stage: data.weight_stage,
          geography: data.weight_geography,
          check_size: data.weight_check_size,
        },
      }

      await investmentsRepository.updateInvestorProfile(user.currentOrganization.id, profileData)
      toast.success('Investment profile saved successfully')
    } catch (error) {
      console.error('Failed to save profile:', error)
      toast.error('Failed to save investment profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6" data-testid="investment-profile-page">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Investment Profile</h1>
        <p className="text-muted-foreground mt-1">
          Define your investment thesis, preferences, and matching criteria.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Investment Thesis */}
          <Card>
            <CardHeader>
              <CardTitle>Investment Thesis</CardTitle>
              <CardDescription>
                Describe what you're looking for in a startup investment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="thesis"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thesis</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="We invest in early-stage B2B SaaS companies solving enterprise workflow problems..."
                        className="min-h-32"
                        data-testid="thesis-input"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What types of companies do you invest in? (minimum 50 characters)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="anti_thesis"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Anti-Thesis (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="We do not invest in consumer marketplaces, hardware, or biotech..."
                        className="min-h-24"
                        data-testid="anti-thesis-input"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What types of companies do you explicitly NOT invest in?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Preferred Stages */}
          <Card>
            <CardHeader>
              <CardTitle>Preferred Funding Stages</CardTitle>
              <CardDescription>Select all stages you typically invest in</CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="preferred_stages"
                render={() => (
                  <FormItem>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                      {FUNDING_STAGES.map((stage) => (
                        <FormField
                          key={stage.value}
                          control={form.control}
                          name="preferred_stages"
                          render={({ field }) => (
                            <FormItem className="flex items-start space-x-2 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(stage.value)}
                                  onCheckedChange={(checked) => {
                                    const value = field.value || []
                                    if (checked) {
                                      field.onChange([...value, stage.value])
                                    } else {
                                      field.onChange(value.filter((v) => v !== stage.value))
                                    }
                                  }}
                                  data-testid={`stage-${stage.value}`}
                                />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer">
                                {stage.label}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Preferred Industries */}
          <Card>
            <CardHeader>
              <CardTitle>Preferred Industries</CardTitle>
              <CardDescription>Select all industries you invest in</CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="preferred_industries"
                render={() => (
                  <FormItem>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {taxonomy.categories.map((category) => (
                        <FormField
                          key={category.id}
                          control={form.control}
                          name="preferred_industries"
                          render={({ field }) => (
                            <FormItem className="flex items-start space-x-2 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(category.id)}
                                  onCheckedChange={(checked) => {
                                    const value = field.value || []
                                    if (checked) {
                                      field.onChange([...value, category.id])
                                    } else {
                                      field.onChange(value.filter((v) => v !== category.id))
                                    }
                                  }}
                                  data-testid={`industry-${category.id}`}
                                />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer">
                                {category.name}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Preferred Geographies */}
          <Card>
            <CardHeader>
              <CardTitle>Preferred Geographies</CardTitle>
              <CardDescription>Select regions where you invest</CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="preferred_geographies"
                render={() => (
                  <FormItem>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {taxonomy.geographies.map((geo) => (
                        <FormField
                          key={geo.id}
                          control={form.control}
                          name="preferred_geographies"
                          render={({ field }) => (
                            <FormItem className="flex items-start space-x-2 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(geo.id)}
                                  onCheckedChange={(checked) => {
                                    const value = field.value || []
                                    if (checked) {
                                      field.onChange([...value, geo.id])
                                    } else {
                                      field.onChange(value.filter((v) => v !== geo.id))
                                    }
                                  }}
                                  data-testid={`geography-${geo.id}`}
                                />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer">
                                {geo.name}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Check Size Range */}
          <Card>
            <CardHeader>
              <CardTitle>Check Size Range</CardTitle>
              <CardDescription>Typical investment amount per deal (USD)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="check_size_min"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Minimum ($)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="250000"
                          data-testid="check-size-min"
                          value={field.value ?? ''}
                          onChange={(e) => {
                            const value = e.target.value === '' ? undefined : Number(e.target.value)
                            field.onChange(value)
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="check_size_max"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maximum ($)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="2000000"
                          data-testid="check-size-max"
                          value={field.value ?? ''}
                          onChange={(e) => {
                            const value = e.target.value === '' ? undefined : Number(e.target.value)
                            field.onChange(value)
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Matching Weights */}
          <Card>
            <CardHeader>
              <CardTitle>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Matching Weights
                </div>
              </CardTitle>
              <CardDescription>
                Adjust how important each factor is when calculating deal alignment scores (total
                should equal 100)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="weight_industry"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel>Industry Match</FormLabel>
                      <span className="text-sm font-medium">{field.value}%</span>
                    </div>
                    <FormControl>
                      <Slider
                        min={0}
                        max={100}
                        step={5}
                        value={[field.value]}
                        onValueChange={(value) => field.onChange(value[0])}
                        data-testid="weight-industry-slider"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="weight_stage"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel>Stage Match</FormLabel>
                      <span className="text-sm font-medium">{field.value}%</span>
                    </div>
                    <FormControl>
                      <Slider
                        min={0}
                        max={100}
                        step={5}
                        value={[field.value]}
                        onValueChange={(value) => field.onChange(value[0])}
                        data-testid="weight-stage-slider"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="weight_geography"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel>Geography Match</FormLabel>
                      <span className="text-sm font-medium">{field.value}%</span>
                    </div>
                    <FormControl>
                      <Slider
                        min={0}
                        max={100}
                        step={5}
                        value={[field.value]}
                        onValueChange={(value) => field.onChange(value[0])}
                        data-testid="weight-geography-slider"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="weight_check_size"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel>Check Size Match</FormLabel>
                      <span className="text-sm font-medium">{field.value}%</span>
                    </div>
                    <FormControl>
                      <Slider
                        min={0}
                        max={100}
                        step={5}
                        value={[field.value]}
                        onValueChange={(value) => field.onChange(value[0])}
                        data-testid="weight-check-size-slider"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Reset to defaults button */}
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    form.setValue('weight_industry', 25)
                    form.setValue('weight_stage', 25)
                    form.setValue('weight_geography', 25)
                    form.setValue('weight_check_size', 25)
                  }}
                  data-testid="reset-weights-btn"
                >
                  Reset to Defaults
                </Button>
              </div>

              {/* Preview of weight impact */}
              <div className="bg-muted rounded-lg p-4">
                <h4 className="text-sm font-medium mb-2">Weight Impact Preview</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  How a hypothetical deal would score:
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Perfect industry match</span>
                    <span className="font-medium">
                      +{form.watch('weight_industry')} points
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Perfect stage match</span>
                    <span className="font-medium">
                      +{form.watch('weight_stage')} points
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Perfect geography match</span>
                    <span className="font-medium">
                      +{form.watch('weight_geography')} points
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Perfect check size match</span>
                    <span className="font-medium">
                      +{form.watch('weight_check_size')} points
                    </span>
                  </div>
                </div>
              </div>

              {/* Total weight indicator */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total:</span>
                  <span
                    className={`text-sm font-bold ${
                      form.watch('weight_industry') +
                        form.watch('weight_stage') +
                        form.watch('weight_geography') +
                        form.watch('weight_check_size') ===
                      100
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-destructive'
                    }`}
                  >
                    {form.watch('weight_industry') +
                      form.watch('weight_stage') +
                      form.watch('weight_geography') +
                      form.watch('weight_check_size')}
                    %
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button type="submit" disabled={saving} data-testid="save-profile-btn">
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Profile
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
