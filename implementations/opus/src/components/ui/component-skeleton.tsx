'use client'

import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Box, Code } from 'lucide-react'
import type { ComponentMeta } from '@/lib/design-system/registry'

interface ComponentSkeletonProps {
  component: ComponentMeta
  className?: string
  showProps?: boolean
}

export function ComponentSkeleton({
  component,
  className,
  showProps = true,
}: ComponentSkeletonProps) {
  return (
    <Card
      className={cn('border-muted-foreground/25 border-2 border-dashed', className)}
      data-testid={`skeleton-${component.slug}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Box className="text-muted-foreground h-5 w-5" />
            <CardTitle className="text-lg">{component.name}</CardTitle>
          </div>
          <Badge variant="secondary" className="text-xs">
            Coming Soon
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm">{component.description}</p>
      </CardHeader>
      <CardContent>
        {/* Placeholder visualization */}
        <div className="bg-muted/30 border-muted-foreground/20 flex min-h-[100px] items-center justify-center rounded-lg border border-dashed">
          <div className="text-muted-foreground text-center">
            <Box className="mx-auto mb-2 h-8 w-8 opacity-50" />
            <p className="text-sm font-medium">{component.name}</p>
            <p className="text-xs opacity-75">Not yet implemented</p>
          </div>
        </div>

        {/* Expected props */}
        {showProps && component.props && component.props.length > 0 && (
          <div className="mt-4">
            <div className="text-muted-foreground mb-2 flex items-center gap-1.5 text-xs font-medium">
              <Code className="h-3.5 w-3.5" />
              Expected Props
            </div>
            <div className="space-y-1">
              {component.props.map((prop) => (
                <div
                  key={prop.name}
                  className="bg-muted/50 flex items-center gap-2 rounded px-2 py-1 font-mono text-xs"
                >
                  <span className="text-foreground">{prop.name}</span>
                  {prop.required && <span className="text-destructive">*</span>}
                  <span className="text-muted-foreground">:</span>
                  <span className="text-primary/80 truncate">{prop.type}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Mini version for listings
interface ComponentSkeletonMiniProps {
  name: string
  className?: string
}

export function ComponentSkeletonMini({ name, className }: ComponentSkeletonMiniProps) {
  return (
    <div
      className={cn(
        'bg-muted/30 border-muted-foreground/20 flex items-center justify-center rounded-lg border border-dashed p-4',
        className
      )}
    >
      <div className="text-muted-foreground text-center">
        <Box className="mx-auto mb-1 h-6 w-6 opacity-50" />
        <p className="text-xs font-medium">{name}</p>
      </div>
    </div>
  )
}
