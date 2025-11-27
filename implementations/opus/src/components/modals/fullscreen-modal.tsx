'use client'

import * as React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export interface FullscreenModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  showCloseButton?: boolean
}

/**
 * FullscreenModal
 *
 * A full-screen modal for immersive experiences like document viewers,
 * pitch deck presentations, or detailed editors.
 */
export function FullscreenModal({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  showCloseButton = true,
}: FullscreenModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          'h-[calc(100vh-2rem)] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] p-0',
          className
        )}
        showCloseButton={showCloseButton}
      >
        <div className="flex h-full flex-col">
          <DialogHeader className="border-b px-6 py-4">
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          <div className="flex-1 overflow-auto p-6">{children}</div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
