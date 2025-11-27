'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, ArrowRight, Check, Upload, FileText, Loader2 } from 'lucide-react'
import type { FundingStage } from '@/types/database'

// ============================================================================
// Constants & Schema
// ============================================================================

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

const dealSubmissionSchema = z.object({
  // Step 1: Company Basics
  startup_name: z.string().min(2, 'Company name must be at least 2 characters'),
  website: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  one_liner: z.string().min(10, 'One-liner must be at least 10 characters').max(200),
  description: z.string().min(50, 'Description must be at least 50 characters').max(2000),

  // Step 2: Team
  founders: z
    .array(
      z.object({
        name: z.string().min(2),
        role: z.string().min(2),
        linkedin_url: z.string().url().optional().or(z.literal('')),
      })
    )
    .min(1, 'At least one founder is required'),
  team_size: z.number().min(1).max(10000),

  // Step 3: Funding
  current_stage: z.enum(['pre_seed', 'seed', 'series_a', 'series_b', 'series_c', 'series_d_plus', 'growth', 'ipo']),
  fundraising_stage: z.enum(['pre_seed', 'seed', 'series_a', 'series_b', 'series_c', 'series_d_plus', 'growth', 'ipo']),
  target_amount: z.number().min(1000, 'Target amount must be at least $1,000'),
  amount_raised: z.number().min(0).optional(),

  // Step 4: Pitch Deck
  pitch_deck_url: z.string().optional(),
})

type DealSubmissionForm = z.infer<typeof dealSubmissionSchema>

const STEPS = [
  { id: 1, name: 'Company Basics', description: 'Tell us about your company' },
  { id: 2, name: 'Team', description: 'Founder and team information' },
  { id: 3, name: 'Funding', description: 'Fundraising details' },
  { id: 4, name: 'Pitch Deck', description: 'Upload your presentation' },
  { id: 5, name: 'Review', description: 'Review and submit' },
]

// ============================================================================
// Deal Submission Page
// ============================================================================

export default function DealSubmissionPage({ params }: { params: { fundSlug: string } }) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [uploadingFile, setUploadingFile] = useState(false)

  const form = useForm<DealSubmissionForm>({
    resolver: zodResolver(dealSubmissionSchema),
    defaultValues: {
      startup_name: '',
      website: '',
      one_liner: '',
      description: '',
      founders: [{ name: '', role: '', linkedin_url: '' }],
      team_size: 1,
      current_stage: 'pre_seed',
      fundraising_stage: 'seed',
      target_amount: 100000,
      amount_raised: 0,
      pitch_deck_url: '',
    },
  })

  // Load draft from localStorage
  useEffect(() => {
    const draft = localStorage.getItem(`deal-draft-${params.fundSlug}`)
    if (draft) {
      try {
        const parsed = JSON.parse(draft)
        form.reset(parsed)
      } catch (e) {
        console.error('Failed to load draft:', e)
      }
    }
  }, [params.fundSlug, form])

  // Save draft to localStorage
  const saveDraft = () => {
    const values = form.getValues()
    localStorage.setItem(`deal-draft-${params.fundSlug}`, JSON.stringify(values))
  }

  // Handle file upload (mock)
  const handleFileUpload = async (file: File) => {
    setUploadingFile(true)
    try {
      // Mock upload - in real app, upload to storage
      await new Promise((resolve) => setTimeout(resolve, 1500))
      form.setValue('pitch_deck_url', `/uploads/${file.name}`)
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploadingFile(false)
    }
  }

  const nextStep = async () => {
    // Validate current step fields
    const fieldsToValidate = getFieldsForStep(currentStep)
    const isValid = await form.trigger(fieldsToValidate)

    if (isValid) {
      saveDraft()
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const onSubmit = async (data: DealSubmissionForm) => {
    try {
      setSubmitting(true)
      // Mock submission
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log('Submitting deal:', data)

      // Clear draft
      localStorage.removeItem(`deal-draft-${params.fundSlug}`)

      // Redirect to confirmation
      router.push(`/submit/${params.fundSlug}/success`)
    } catch (error) {
      console.error('Submission failed:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const progress = (currentStep / STEPS.length) * 100

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={() => router.push('/')} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold mb-2">Submit Your Deal</h1>
          <p className="text-muted-foreground">
            Complete the form below to submit your startup for consideration
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Step {currentStep} of {STEPS.length}
            </span>
            <Button variant="outline" size="sm" onClick={saveDraft}>
              Save Draft
            </Button>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="mt-4 flex justify-between">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className={`text-xs ${step.id === currentStep ? 'text-foreground font-medium' : 'text-muted-foreground'}`}
              >
                {step.name}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <Card>
              <CardHeader>
                <CardTitle>{STEPS[currentStep - 1].name}</CardTitle>
                <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Step 1: Company Basics */}
                {currentStep === 1 && <Step1Fields form={form} />}

                {/* Step 2: Team */}
                {currentStep === 2 && <Step2Fields form={form} />}

                {/* Step 3: Funding */}
                {currentStep === 3 && <Step3Fields form={form} />}

                {/* Step 4: Pitch Deck */}
                {currentStep === 4 && (
                  <Step4Fields
                    form={form}
                    uploadingFile={uploadingFile}
                    onFileUpload={handleFileUpload}
                  />
                )}

                {/* Step 5: Review */}
                {currentStep === 5 && <Step5Review form={form} />}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 1}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              {currentStep < STEPS.length ? (
                <Button type="button" onClick={nextStep}>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={submitting}>
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {submitting ? 'Submitting...' : 'Submit Deal'}
                  <Check className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

// ============================================================================
// Step Components
// ============================================================================

function Step1Fields({ form }: { form: any }) {
  return (
    <>
      <FormField
        control={form.control}
        name="startup_name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Company Name *</FormLabel>
            <FormControl>
              <Input placeholder="Acme Inc" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="website"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Website</FormLabel>
            <FormControl>
              <Input placeholder="https://example.com" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="one_liner"
        render={({ field }) => (
          <FormItem>
            <FormLabel>One-Liner *</FormLabel>
            <FormControl>
              <Input placeholder="AI-powered sales automation platform" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Description *</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Tell us more about what your company does..."
                rows={5}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  )
}

function Step2Fields({ form }: { form: any }) {
  return (
    <>
      <div>
        <h4 className="font-medium mb-4">Founders</h4>
        {form.watch('founders').map((_: any, index: number) => (
          <div key={index} className="space-y-4 p-4 border rounded-lg mb-4">
            <FormField
              control={form.control}
              name={`founders.${index}.name`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={`founders.${index}.role`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role *</FormLabel>
                  <FormControl>
                    <Input placeholder="CEO & Co-Founder" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={`founders.${index}.linkedin_url`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>LinkedIn URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://linkedin.com/in/johndoe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            const current = form.getValues('founders')
            form.setValue('founders', [...current, { name: '', role: '', linkedin_url: '' }])
          }}
        >
          + Add Another Founder
        </Button>
      </div>

      <FormField
        control={form.control}
        name="team_size"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Team Size *</FormLabel>
            <FormControl>
              <Input
                type="number"
                placeholder="5"
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  )
}

function Step3Fields({ form }: { form: any }) {
  return (
    <>
      <FormField
        control={form.control}
        name="current_stage"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Current Stage *</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {Object.entries(STAGE_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="fundraising_stage"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Raising For *</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {Object.entries(STAGE_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="target_amount"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Target Amount ($) *</FormLabel>
            <FormControl>
              <Input
                type="number"
                placeholder="1000000"
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="amount_raised"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Amount Already Raised ($)</FormLabel>
            <FormControl>
              <Input
                type="number"
                placeholder="250000"
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value) || 0)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  )
}

function Step4Fields({
  form,
  uploadingFile,
  onFileUpload,
}: {
  form: any
  uploadingFile: boolean
  onFileUpload: (file: File) => void
}) {
  const pitchDeckUrl = form.watch('pitch_deck_url')

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed rounded-lg p-8 text-center">
        {pitchDeckUrl ? (
          <div className="flex flex-col items-center gap-4">
            <FileText className="h-12 w-12 text-primary" />
            <div>
              <p className="font-medium">Pitch deck uploaded</p>
              <p className="text-sm text-muted-foreground">{pitchDeckUrl.split('/').pop()}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => form.setValue('pitch_deck_url', '')}
            >
              Remove
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <Upload className="h-12 w-12 text-muted-foreground" />
            <div>
              <p className="font-medium">Upload your pitch deck</p>
              <p className="text-sm text-muted-foreground">PDF, max 100MB</p>
            </div>
            <label htmlFor="file-upload">
              <Button type="button" variant="outline" disabled={uploadingFile} asChild>
                <span>
                  {uploadingFile && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {uploadingFile ? 'Uploading...' : 'Choose File'}
                </span>
              </Button>
              <input
                id="file-upload"
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) onFileUpload(file)
                }}
              />
            </label>
          </div>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        Your pitch deck will be securely stored and only shared with the fund you're submitting to.
      </p>
    </div>
  )
}

function Step5Review({ form }: { form: any }) {
  const values = form.getValues()

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium mb-2">Company Information</h4>
        <div className="text-sm space-y-1 text-muted-foreground">
          <p>Name: {values.startup_name}</p>
          <p>Website: {values.website || 'Not provided'}</p>
          <p>One-liner: {values.one_liner}</p>
        </div>
      </div>
      <div>
        <h4 className="font-medium mb-2">Team</h4>
        <div className="text-sm space-y-1 text-muted-foreground">
          <p>Founders: {values.founders.length}</p>
          <p>Team size: {values.team_size}</p>
        </div>
      </div>
      <div>
        <h4 className="font-medium mb-2">Funding</h4>
        <div className="text-sm space-y-1 text-muted-foreground">
          <p>Current stage: {STAGE_LABELS[values.current_stage as FundingStage]}</p>
          <p>Raising for: {STAGE_LABELS[values.fundraising_stage as FundingStage]}</p>
          <p>Target: ${values.target_amount.toLocaleString()}</p>
        </div>
      </div>
      <div>
        <h4 className="font-medium mb-2">Pitch Deck</h4>
        <p className="text-sm text-muted-foreground">
          {values.pitch_deck_url ? 'Uploaded' : 'Not uploaded'}
        </p>
      </div>
    </div>
  )
}

// Helper to get fields for validation per step
function getFieldsForStep(step: number): (keyof DealSubmissionForm)[] {
  switch (step) {
    case 1:
      return ['startup_name', 'website', 'one_liner', 'description']
    case 2:
      return ['founders', 'team_size']
    case 3:
      return ['current_stage', 'fundraising_stage', 'target_amount', 'amount_raised']
    case 4:
      return ['pitch_deck_url']
    default:
      return []
  }
}
