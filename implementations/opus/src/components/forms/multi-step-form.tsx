'use client'

import * as React from 'react'
import { UseFormReturn } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import { CheckCircle2, Circle } from 'lucide-react'

export interface FormStep {
  id: string
  title: string
  description?: string
  fields: string[] // Field names to validate for this step
  content: React.ReactNode
}

interface MultiStepFormProps {
  steps: FormStep[]
  form: UseFormReturn<any>
  onSubmit: (data: any) => void | Promise<void>
  isSubmitting?: boolean
  className?: string
}

export function MultiStepForm({
  steps,
  form,
  onSubmit,
  isSubmitting = false,
  className,
}: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = React.useState(0)
  const currentStepData = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1
  const isFirstStep = currentStep === 0

  const progress = ((currentStep + 1) / steps.length) * 100

  const validateCurrentStep = async () => {
    const fields = currentStepData.fields
    if (fields.length === 0) return true

    const result = await form.trigger(fields as any)
    return result
  }

  const handleNext = async () => {
    const isValid = await validateCurrentStep()
    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmitWrapper = form.handleSubmit(async (data) => {
    if (isLastStep) {
      const isValid = await validateCurrentStep()
      if (isValid) {
        await onSubmit(data)
      }
    } else {
      handleNext()
    }
  })

  return (
    <div className={cn('space-y-6', className)}>
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Step {currentStep + 1} of {steps.length}
          </span>
          <span className="font-medium">{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Step Indicators */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep

          return (
            <div key={step.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (index < currentStep) {
                      setCurrentStep(index)
                    }
                  }}
                  disabled={index > currentStep}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors',
                    isCompleted && 'bg-primary border-primary text-primary-foreground',
                    isCurrent && 'border-primary text-primary',
                    !isCompleted &&
                      !isCurrent &&
                      'border-muted text-muted-foreground cursor-not-allowed'
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>
                <span
                  className={cn(
                    'mt-2 text-xs font-medium',
                    isCurrent && 'text-primary',
                    !isCurrent && 'text-muted-foreground'
                  )}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'mx-2 h-0.5 flex-1',
                    index < currentStep ? 'bg-primary' : 'bg-muted'
                  )}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Current Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{currentStepData.title}</CardTitle>
          {currentStepData.description && (
            <CardDescription>{currentStepData.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitWrapper} className="space-y-6">
            {currentStepData.content}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={isFirstStep || isSubmitting}
              >
                Previous
              </Button>
              <div className="flex gap-2">
                {!isLastStep && (
                  <Button type="submit" disabled={isSubmitting}>
                    Next
                  </Button>
                )}
                {isLastStep && (
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
