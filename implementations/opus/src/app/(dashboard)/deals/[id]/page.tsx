'use client'

import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Building2,
  DollarSign,
  Calendar,
  Users,
  FileText,
  TrendingUp,
  RefreshCcw,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { StatusChangeDialog } from '@/components/deals/status-change-dialog'
import { DealComments } from '@/components/deals/deal-comments'
import { DealTags } from '@/components/deals/deal-tags'
import { PitchDeckViewer } from '@/components/deals/pitch-deck-viewer'
import { dealsRepository } from '@/lib/repositories/deals'
import { formatDate, formatRelativeTime } from '@/lib/utils'
import { useAuth } from '@/contexts/auth'
import type {
  DealWithRelations,
  DealStatus,
  FundingStage,
  TeamMember,
  DealComment,
  DealTag,
} from '@/types/database'

// ============================================================================
// Constants
// ============================================================================

const STATUS_CONFIG: Record<
  DealStatus,
  { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }
> = {
  draft: { label: 'Draft', variant: 'outline' },
  submitted: { label: 'Submitted', variant: 'secondary' },
  new: { label: 'New', variant: 'default' },
  reviewing: { label: 'Reviewing', variant: 'default' },
  pass: { label: 'Pass', variant: 'secondary' },
  meeting_scheduled: { label: 'Meeting Scheduled', variant: 'default' },
  partner_review: { label: 'Partner Review', variant: 'default' },
  due_diligence: { label: 'Due Diligence', variant: 'default' },
  investment: { label: 'Investment', variant: 'default' },
  rejected: { label: 'Rejected', variant: 'destructive' },
  archived: { label: 'Archived', variant: 'outline' },
}

const STAGE_LABELS: Record<FundingStage, string> = {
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

// ============================================================================
// Deal Detail Page
// ============================================================================

export default function DealDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const [deal, setDeal] = useState<DealWithRelations | null>(null)
  const [loading, setLoading] = useState(true)
  const [statusDialogOpen, setStatusDialogOpen] = useState(false)
  const [comments, setComments] = useState<DealComment[]>([])
  const [commentsLoading, setCommentsLoading] = useState(false)
  const [tags, setTags] = useState<DealTag[]>([])

  useEffect(() => {
    async function loadDeal() {
      try {
        setLoading(true)
        const data = await dealsRepository.getByIdWithRelations(id)
        setDeal(data)
        // Load comments and tags
        const [commentsData, tagsData] = await Promise.all([
          dealsRepository.getComments(id),
          dealsRepository.getTags(id),
        ])
        setComments(commentsData)
        setTags(tagsData)
      } catch (error) {
        console.error('Failed to load deal:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDeal()
  }, [id])

  // Handle status change
  const handleStatusChange = async (newStatus: DealStatus, notes: string) => {
    if (!deal) return

    try {
      await dealsRepository.updateStatus(deal.id, newStatus, notes)

      // Reload deal to get updated data
      const updatedDeal = await dealsRepository.getByIdWithRelations(id)
      setDeal(updatedDeal)
    } catch (error) {
      console.error('Failed to update status:', error)
      throw error
    }
  }

  // Handle add comment
  const handleAddComment = async (content: string, isInternal: boolean) => {
    if (!deal || !user) return

    try {
      setCommentsLoading(true)
      const newComment = await dealsRepository.addComment(deal.id, content, user.id, isInternal)
      setComments((prev) => [newComment, ...prev])
    } catch (error) {
      console.error('Failed to add comment:', error)
      throw error
    } finally {
      setCommentsLoading(false)
    }
  }

  // Handle delete comment
  const handleDeleteComment = async (commentId: string) => {
    try {
      setCommentsLoading(true)
      // Note: In a real app, this would call an API to delete the comment
      // For now, just remove it from the UI
      setComments((prev) => prev.filter((c) => c.id !== commentId))
    } catch (error) {
      console.error('Failed to delete comment:', error)
      throw error
    } finally {
      setCommentsLoading(false)
    }
  }

  // Handle add tag
  const handleAddTag = async (name: string, color: string) => {
    if (!deal || !user) return

    try {
      const newTag = await dealsRepository.addTag(deal.id, name, deal.fund_id, color)
      setTags((prev) => [...prev, newTag])
    } catch (error) {
      console.error('Failed to add tag:', error)
      throw error
    }
  }

  // Handle remove tag
  const handleRemoveTag = async (tagId: string) => {
    try {
      await dealsRepository.removeTag(tagId)
      setTags((prev) => prev.filter((t) => t.id !== tagId))
    } catch (error) {
      console.error('Failed to remove tag:', error)
      throw error
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (!deal) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <FileText className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Deal not found</h2>
        <p className="text-muted-foreground mt-2">The deal you're looking for doesn't exist.</p>
        <Button className="mt-4" onClick={() => router.push('/deals')}>
          Back to Deals
        </Button>
      </div>
    )
  }

  const statusConfig = STATUS_CONFIG[deal.status]

  return (
    <div className="space-y-6" data-testid="deal-detail-page">
      {/* Header */}
      <div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/deals')}
          className="mb-4"
          data-testid="back-to-deals-btn"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Deals
        </Button>

        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="h-6 w-6 text-muted-foreground" />
              <h1 className="text-3xl font-bold" data-testid="deal-startup-name">
                {deal.startup_name}
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">{deal.one_liner}</p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline">{STAGE_LABELS[deal.current_stage]}</Badge>
              <Badge variant={statusConfig.variant} data-testid="deal-status-badge">
                {statusConfig.label}
              </Badge>
              {deal.alignment_score !== null && (
                <Badge
                  variant={deal.alignment_score >= 80 ? 'default' : 'secondary'}
                  className="text-base px-3 py-1"
                  data-testid="deal-alignment-badge"
                >
                  <TrendingUp className="mr-1 h-4 w-4" />
                  {deal.alignment_score}% Match
                </Badge>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStatusDialogOpen(true)}
              data-testid="change-status-btn"
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Change Status
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6" data-testid="deal-tabs">
        <TabsList>
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="team" data-testid="tab-team">Team</TabsTrigger>
          <TabsTrigger value="pitch-deck" data-testid="tab-pitch-deck">Pitch Deck</TabsTrigger>
          <TabsTrigger value="questionnaire" data-testid="tab-questionnaire">Questionnaire</TabsTrigger>
          <TabsTrigger value="activity" data-testid="tab-activity">Activity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">Description</h4>
                  <p className="text-sm">{deal.description || 'No description provided'}</p>
                </div>

                {deal.website && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Website</h4>
                    <a
                      href={deal.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      {deal.website}
                    </a>
                  </div>
                )}

                {deal.founding_year && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Founded</h4>
                    <p className="text-sm">{deal.founding_year}</p>
                  </div>
                )}

                {deal.team_size && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Team Size</h4>
                    <p className="text-sm">{deal.team_size} people</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Funding Details */}
            <Card>
              <CardHeader>
                <CardTitle>Funding Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Current Stage</h4>
                    <p className="text-sm font-medium">{STAGE_LABELS[deal.current_stage]}</p>
                  </div>

                  {deal.fundraising_stage && (
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Raising For</h4>
                      <p className="text-sm font-medium">{STAGE_LABELS[deal.fundraising_stage]}</p>
                    </div>
                  )}
                </div>

                {deal.target_amount && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Target Amount</h4>
                    <p className="text-lg font-semibold text-primary">
                      {formatCurrency(deal.target_amount)}
                    </p>
                  </div>
                )}

                {deal.amount_raised && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Amount Raised</h4>
                    <p className="text-sm font-medium">{formatCurrency(deal.amount_raised)}</p>
                  </div>
                )}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Submitted</span>
                    <span>{deal.submitted_at ? formatDate(deal.submitted_at) : 'N/A'}</span>
                  </div>
                  {deal.reviewed_at && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Reviewed</span>
                      <span>{formatRelativeTime(deal.reviewed_at)}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alignment Breakdown */}
          {deal.alignment_breakdown && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Alignment Score Breakdown
                </CardTitle>
                <CardDescription>
                  How well this deal matches your investment criteria
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  {Object.entries(deal.alignment_breakdown).map(([key, score]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold">{score}%</div>
                      <div className="text-sm text-muted-foreground capitalize">
                        {key.replace('_', ' ')}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tags */}
          <Card>
            <CardContent className="pt-6">
              <DealTags
                dealId={deal.id}
                tags={tags}
                fundId={deal.fund_id}
                onAddTag={handleAddTag}
                onRemoveTag={handleRemoveTag}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Team Members
              </CardTitle>
              <CardDescription>Founders and key team members</CardDescription>
            </CardHeader>
            <CardContent>
              {deal.team_info && deal.team_info.length > 0 ? (
                <div className="space-y-4">
                  {deal.team_info.map((member: TeamMember, index: number) => (
                    <div key={index} className="border-b last:border-0 pb-4 last:pb-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold">{member.name}</h4>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                          {member.bio && <p className="text-sm mt-2">{member.bio}</p>}
                        </div>
                        {member.linkedin_url && (
                          <Button variant="outline" size="sm" asChild>
                            <a
                              href={member.linkedin_url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              LinkedIn
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No team information provided
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pitch Deck Tab */}
        <TabsContent value="pitch-deck">
          {(() => {
            const pitchDeckDoc = deal.documents?.find((doc) => doc.file_type === 'pitch_deck')
            return (
              <Card>
                <CardHeader>
                  <CardTitle>Pitch Deck</CardTitle>
                  <CardDescription>Company presentation and slides</CardDescription>
                </CardHeader>
                <CardContent>
                  {pitchDeckDoc ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            View the full pitch deck presentation with all slides and details.
                          </p>
                        </div>
                        <PitchDeckViewer pitchDeckUrl={pitchDeckDoc.file_url} startupName={deal.startup_name} />
                      </div>
                      <Separator />
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Document Type:</span>
                          <span className="ml-2 font-medium">PDF Presentation</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Last Updated:</span>
                          <span className="ml-2 font-medium">{formatDate(pitchDeckDoc.uploaded_at)}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No Pitch Deck Available</h3>
                      <p className="text-sm text-muted-foreground max-w-md">
                        The startup hasn't uploaded a pitch deck yet. Contact them to request one.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })()}
        </TabsContent>

        {/* Questionnaire Tab */}
        <TabsContent value="questionnaire" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Questionnaire Responses</CardTitle>
              <CardDescription>Answers to your fund's custom questions</CardDescription>
            </CardHeader>
            <CardContent>
              {deal.questionnaire_data && Object.keys(deal.questionnaire_data).length > 0 ? (
                <div className="space-y-6">
                  {Object.entries(deal.questionnaire_data).map(([question, answer]) => (
                    <div key={question}>
                      <h4 className="font-medium mb-2 capitalize">
                        {question.replace(/_/g, ' ')}
                      </h4>
                      <p className="text-sm text-muted-foreground">{String(answer)}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No questionnaire responses
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          {/* Comments Section */}
          <DealComments
            dealId={deal.id}
            comments={comments}
            onAddComment={handleAddComment}
            onDeleteComment={handleDeleteComment}
          />

          {/* Status History */}
          <Card>
            <CardHeader>
              <CardTitle>Status History</CardTitle>
              <CardDescription>History of status changes</CardDescription>
            </CardHeader>
            <CardContent>
              {deal.status_history && deal.status_history.length > 0 ? (
                <div className="space-y-4">
                  {deal.status_history.map((history) => (
                    <div key={history.id} className="flex gap-4 items-start">
                      <div className="bg-primary rounded-full h-2 w-2 mt-2" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium">
                            Status changed to{' '}
                            <Badge variant="outline" className="ml-1">
                              {STATUS_CONFIG[history.to_status].label}
                            </Badge>
                          </p>
                          <span className="text-xs text-muted-foreground">
                            {formatRelativeTime(history.changed_at)}
                          </span>
                        </div>
                        {history.notes && (
                          <p className="text-sm text-muted-foreground mt-1">{history.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">No status changes yet</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Status Change Dialog */}
      <StatusChangeDialog
        open={statusDialogOpen}
        onOpenChange={setStatusDialogOpen}
        currentStatus={deal.status}
        dealId={deal.id}
        dealName={deal.startup_name}
        onStatusChange={handleStatusChange}
      />
    </div>
  )
}
