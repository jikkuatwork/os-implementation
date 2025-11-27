'use client'

import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageLoaderProps {
  message?: string
  fullScreen?: boolean
  className?: string
}

export function PageLoader({ message, fullScreen = true, className }: PageLoaderProps) {
  if (fullScreen) {
    return (
      <div
        className={cn(
          'bg-background flex h-screen w-screen items-center justify-center',
          className
        )}
        data-testid="page-loader"
      >
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="text-primary h-8 w-8 animate-spin" />
          {message && <p className="text-muted-foreground text-sm">{message}</p>}
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn('flex min-h-[200px] items-center justify-center', className)}
      data-testid="page-loader"
    >
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="text-primary h-8 w-8 animate-spin" />
        {message && <p className="text-muted-foreground text-sm">{message}</p>}
      </div>
    </div>
  )
}
