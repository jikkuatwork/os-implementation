'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MultiStepForm, FormStep } from '@/components/forms/multi-step-form'
import { toast } from 'sonner'
import { useState } from 'react'

const dealFormSchema = z.object({
  // Step 1: Basic Info
  startupName: z.string().min(2, 'Startup name is required'),
  oneLiner: z.string().min(10, 'One-liner must be at least 10 characters'),
  website: z.string().url('Must be a valid URL').optional().or(z.literal('')),

  // Step 2: Funding
  currentStage: z.string().min(1, 'Please select a stage'),
  targetAmount: z.string().min(1, 'Target amount is required'),
  amountRaised: z.string().optional(),

  // Step 3: Team
  teamSize: z.string().min(1, 'Team size is required'),
  foundingYear: z.string().min(4, 'Please enter a valid year'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
})

export default function MultiStepFormPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof dealFormSchema>>({
    resolver: zodResolver(dealFormSchema),
    defaultValues: {
      startupName: '',
      oneLiner: '',
      website: '',
      currentStage: '',
      targetAmount: '',
      amountRaised: '',
      teamSize: '',
      foundingYear: '',
      description: '',
    },
  })

  const onSubmit = async (values: z.infer<typeof dealFormSchema>) => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    toast.success('Deal submitted successfully!')
    console.log(values)
    form.reset()
  }

  const steps: FormStep[] = [
    {
      id: 'basic',
      title: 'Basic Info',
      description: 'Tell us about your startup',
      fields: ['startupName', 'oneLiner', 'website'],
      content: (
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="startupName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Startup Name</FormLabel>
                <FormControl>
                  <Input placeholder="Acme Inc" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="oneLiner"
            render={({ field }) => (
              <FormItem>
                <FormLabel>One-liner</FormLabel>
                <FormControl>
                  <Input placeholder="AI-powered platform that..." {...field} />
                </FormControl>
                <FormDescription>A brief description of what you do</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website (Optional)</FormLabel>
                <FormControl>
                  <Input type="url" placeholder="https://example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      ),
    },
    {
      id: 'funding',
      title: 'Funding',
      description: 'Tell us about your funding',
      fields: ['currentStage', 'targetAmount', 'amountRaised'],
      content: (
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="currentStage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Stage</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a stage" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="pre_seed">Pre-Seed</SelectItem>
                    <SelectItem value="seed">Seed</SelectItem>
                    <SelectItem value="series_a">Series A</SelectItem>
                    <SelectItem value="series_b">Series B</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="targetAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Target Amount (USD)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="1000000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="amountRaised"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount Already Raised (Optional)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="250000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      ),
    },
    {
      id: 'team',
      title: 'Team',
      description: 'Tell us about your team',
      fields: ['teamSize', 'foundingYear', 'description'],
      content: (
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="teamSize"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Team Size</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="5" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="foundingYear"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Founding Year</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="2023" {...field} />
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
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us more about your startup, vision, and traction..."
                    className="min-h-[120px] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Minimum 50 characters</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      ),
    },
  ]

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
              <h1 className="text-lg font-bold">Multi-Step Form Component</h1>
              <p className="text-muted-foreground text-xs">Wizard-style forms with validation</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Multi-Step Form</h2>
          <p className="text-muted-foreground mb-4">
            A wizard-style form component that breaks complex forms into manageable steps. Features
            progress tracking, step validation, and seamless navigation.
          </p>
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm">
                <strong>Perfect for:</strong> Complex onboarding flows, deal submissions, investment
                profiles, and any form with multiple sections.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Live Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Live Example</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            Try completing the deal submission form with step-by-step validation
          </p>
          <Form {...form}>
            <MultiStepForm
              steps={steps}
              form={form}
              onSubmit={onSubmit}
              isSubmitting={isSubmitting}
            />
          </Form>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Key Features</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Progress Tracking</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Visual progress bar and step indicators show users where they are in the process.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Step Validation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Each step validates its fields before allowing progression to the next step.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Navigation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Users can navigate backwards to edit previous steps, but forward only when valid.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">State Persistence</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Form values persist across steps using React Hook Form's state management.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Flexible Content</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Each step can contain any form fields or custom content you need.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Loading States</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-muted-foreground">
                  Built-in loading state handling with disabled buttons during submission.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Code Example */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Usage Example</h3>
          <Card>
            <CardContent className="pt-6">
              <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
                <code>{`import { MultiStepForm, FormStep } from '@/components/forms/multi-step-form'

const steps: FormStep[] = [
  {
    id: 'step1',
    title: 'Basic Info',
    description: 'Enter your basic information',
    fields: ['name', 'email'], // Fields to validate
    content: (
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
          </FormItem>
        )}
      />
    ),
  },
  // More steps...
]

<Form {...form}>
  <MultiStepForm
    steps={steps}
    form={form}
    onSubmit={handleSubmit}
    isSubmitting={loading}
  />
</Form>`}</code>
              </pre>
            </CardContent>
          </Card>
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h3 className="mb-4 text-xl font-semibold">Best Practices</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">✅ Do</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Keep steps logical and grouped</li>
                  <li>Validate each step independently</li>
                  <li>Show clear progress indicators</li>
                  <li>Allow backwards navigation</li>
                  <li>Use descriptive step titles</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">❌ Don't</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-inside list-disc space-y-1">
                  <li>Create too many small steps</li>
                  <li>Skip step-level validation</li>
                  <li>Make steps depend on future data</li>
                  <li>Lose data when going backwards</li>
                  <li>Hide the progress indicator</li>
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
