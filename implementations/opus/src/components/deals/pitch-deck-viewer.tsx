'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Download, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'

// ============================================================================
// Types
// ============================================================================

interface PitchDeckViewerProps {
  pitchDeckUrl?: string | null
  startupName: string
  children?: React.ReactNode
}

// ============================================================================
// Mock Pitch Deck Data
// ============================================================================

// In a real app, these would be actual PDF/image URLs
const MOCK_DECK_SLIDES = [
  {
    title: 'Problem',
    content: 'Enterprise teams waste 40% of their time on manual, repetitive tasks that could be automated.',
  },
  {
    title: 'Solution',
    content: 'AI-powered workflow automation that learns from your team and automates complex processes.',
  },
  {
    title: 'Market',
    content: '$50B enterprise automation market growing at 25% CAGR. 100M knowledge workers globally.',
  },
  {
    title: 'Traction',
    content: '3 Fortune 500 customers, $500K ARR, 10x efficiency improvements, 95% customer satisfaction.',
  },
  {
    title: 'Business Model',
    content: 'Enterprise SaaS - Annual contracts starting at $100K. Land & expand strategy.',
  },
  {
    title: 'Team',
    content: 'Ex-Meta ML Engineer (CEO) + Ex-Google Staff Engineer (CTO). Combined 20+ years experience.',
  },
  {
    title: 'Competition',
    content: 'Traditional RPA requires coding. We offer no-code AI that learns and adapts automatically.',
  },
  {
    title: 'Financials',
    content: '3x YoY growth. Path to $10M ARR in 18 months. Break-even by Q3 2026.',
  },
  {
    title: 'Ask',
    content: 'Raising $8M Series A to scale sales, expand engineering team, and enter European market.',
  },
]

// ============================================================================
// Pitch Deck Viewer Component
// ============================================================================

export function PitchDeckViewer({ pitchDeckUrl, startupName, children }: PitchDeckViewerProps) {
  const [open, setOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const hasDeck = !!pitchDeckUrl

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, MOCK_DECK_SLIDES.length - 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0))
  }

  // Keyboard navigation
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevSlide()
      } else if (e.key === 'ArrowRight') {
        nextSlide()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const handleDownload = () => {
    // Mock download
    alert(`Downloading pitch deck for ${startupName}...`)
  }

  const handleOpenExternal = () => {
    if (pitchDeckUrl) {
      window.open(pitchDeckUrl, '_blank')
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" disabled={!hasDeck} data-testid="view-pitch-deck-btn">
            <FileText className="mr-2 h-4 w-4" />
            {hasDeck ? 'View Pitch Deck' : 'No Pitch Deck'}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[80vh]" data-testid="pitch-deck-viewer">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5" />
              <DialogTitle>{startupName} - Pitch Deck</DialogTitle>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                Slide {currentSlide + 1} / {MOCK_DECK_SLIDES.length}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownload}
                data-testid="download-deck-btn"
              >
                <Download className="h-4 w-4" />
              </Button>
              {pitchDeckUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleOpenExternal}
                  data-testid="open-external-btn"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </DialogHeader>

        {/* Deck Content */}
        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          {/* Slide Display Area */}
          <div className="flex-1 bg-muted rounded-lg p-8 flex flex-col items-center justify-center text-center overflow-auto">
            <div className="max-w-2xl space-y-6">
              <h2 className="text-3xl font-bold">{MOCK_DECK_SLIDES[currentSlide].title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {MOCK_DECK_SLIDES[currentSlide].content}
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              disabled={currentSlide === 0}
              data-testid="prev-slide-btn"
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            {/* Slide Thumbnails */}
            <div className="flex gap-1">
              {MOCK_DECK_SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-primary w-8' : 'bg-muted-foreground/30 w-2'
                  }`}
                  data-testid={`slide-indicator-${index}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              disabled={currentSlide === MOCK_DECK_SLIDES.length - 1}
              data-testid="next-slide-btn"
            >
              Next
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Keyboard Shortcuts Hint */}
          <div className="text-center text-xs text-muted-foreground">
            Use arrow keys ← → to navigate slides
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
