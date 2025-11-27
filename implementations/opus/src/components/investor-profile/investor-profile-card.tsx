'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { TrendingUp, DollarSign, MapPin, Building2, Target, XCircle } from 'lucide-react'
import type { InvestorProfile, FundingStage } from '@/types/database'
import taxonomy from '@/data/taxonomy.json'

// ============================================================================
// Constants
// ============================================================================

const FUNDING_STAGE_LABELS: Record<FundingStage, string> = {
  pre_seed: 'Pre-Seed',
  seed: 'Seed',
  series_a: 'Series A',
  series_b: 'Series B',
  series_c: 'Series C',
  series_d_plus: 'Series D+',
  growth: 'Growth',
  ipo: 'IPO',
}

// Helper to format currency
function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`
  } else if (amount >= 1000) {
    return `$${(amount / 1000).toFixed(0)}K`
  }
  return `$${amount.toLocaleString()}`
}

// Helper to get industry name from ID
function getIndustryName(industryId: string): string {
  const category = taxonomy.categories.find((c) => c.id === industryId)
  return category?.name || industryId
}

// Helper to get geography name from ID
function getGeographyName(geoId: string): string {
  const geo = taxonomy.geographies.find((g) => g.id === geoId)
  return geo?.name || geoId
}

// ============================================================================
// InvestorProfileCard Component
// ============================================================================

interface InvestorProfileCardProps {
  profile: InvestorProfile
  className?: string
  compact?: boolean
}

export function InvestorProfileCard({ profile, className, compact = false }: InvestorProfileCardProps) {
  return (
    <Card className={className} data-testid="investor-profile-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          Investment Profile
        </CardTitle>
        <CardDescription>Investment preferences and matching criteria</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Thesis */}
        {!compact && (
          <div>
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Investment Thesis
            </h4>
            <p className="text-sm text-muted-foreground">{profile.thesis}</p>
          </div>
        )}

        {/* Anti-Thesis */}
        {!compact && profile.anti_thesis && (
          <div>
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <XCircle className="h-4 w-4" />
              Anti-Thesis
            </h4>
            <p className="text-sm text-muted-foreground">{profile.anti_thesis}</p>
          </div>
        )}

        {compact && <Separator />}

        {/* Preferred Stages */}
        <div>
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Preferred Stages
          </h4>
          <div className="flex flex-wrap gap-2">
            {profile.preferred_stages.map((stage) => (
              <Badge key={stage} variant="outline" data-testid={`stage-badge-${stage}`}>
                {FUNDING_STAGE_LABELS[stage]}
              </Badge>
            ))}
          </div>
        </div>

        {/* Preferred Industries */}
        <div>
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Preferred Industries
          </h4>
          <div className="flex flex-wrap gap-2">
            {profile.preferred_industries.map((industry) => (
              <Badge key={industry} variant="secondary" data-testid={`industry-badge-${industry}`}>
                {getIndustryName(industry)}
              </Badge>
            ))}
          </div>
        </div>

        {/* Preferred Geographies */}
        <div>
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Preferred Geographies
          </h4>
          <div className="flex flex-wrap gap-2">
            {profile.preferred_geographies.map((geo) => (
              <Badge key={geo} variant="outline" data-testid={`geography-badge-${geo}`}>
                {getGeographyName(geo)}
              </Badge>
            ))}
          </div>
        </div>

        {/* Check Size Range */}
        {(profile.check_size_min || profile.check_size_max) && (
          <div>
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Check Size Range
            </h4>
            <div className="text-sm">
              {profile.check_size_min && profile.check_size_max ? (
                <span data-testid="check-size-range">
                  {formatCurrency(profile.check_size_min)} - {formatCurrency(profile.check_size_max)}
                </span>
              ) : profile.check_size_min ? (
                <span>Minimum: {formatCurrency(profile.check_size_min)}</span>
              ) : (
                <span>Maximum: {formatCurrency(profile.check_size_max!)}</span>
              )}
            </div>
          </div>
        )}

        {/* Matching Weights */}
        {!compact && (
          <>
            <Separator />
            <div>
              <h4 className="text-sm font-semibold mb-3">Matching Weights</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Industry</span>
                    <span className="font-medium">{profile.matching_weights.industry}%</span>
                  </div>
                  <Progress value={profile.matching_weights.industry} className="h-2" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Stage</span>
                    <span className="font-medium">{profile.matching_weights.stage}%</span>
                  </div>
                  <Progress value={profile.matching_weights.stage} className="h-2" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Geography</span>
                    <span className="font-medium">{profile.matching_weights.geography}%</span>
                  </div>
                  <Progress value={profile.matching_weights.geography} className="h-2" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Check Size</span>
                    <span className="font-medium">{profile.matching_weights.check_size}%</span>
                  </div>
                  <Progress value={profile.matching_weights.check_size} className="h-2" />
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
