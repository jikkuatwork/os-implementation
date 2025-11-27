'use client'

import Link from 'next/link'
import { Building2, Users, ExternalLink, Calendar } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Organization } from '@/types/database'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

interface StartupCardProps {
  startup: Organization
  onClick?: () => void
  className?: string
  skeleton?: boolean
  teamSize?: number
  foundingYear?: number
}

export function StartupCard({
  startup,
  onClick,
  className,
  skeleton = false,
  teamSize,
  foundingYear,
}: StartupCardProps) {
  if (skeleton) {
    return <StartupCardSkeleton className={className} />
  }

  return (
    <Card
      className={cn(
        'group hover:border-primary/50 transition-all duration-200 hover:shadow-lg',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      data-testid={`startup-card-${startup.id}`}
    >
      <CardHeader>
        <div className="flex items-start gap-3">
          {/* Logo */}
          <div
            className={cn(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2',
              startup.logo_url ? 'bg-background' : 'bg-muted'
            )}
          >
            {startup.logo_url ? (
              <img
                src={startup.logo_url}
                alt={`${startup.name} logo`}
                className="h-10 w-10 rounded object-contain"
              />
            ) : (
              <Building2 className="text-muted-foreground h-6 w-6" />
            )}
          </div>

          {/* Name and description */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="truncate text-base">{startup.name}</CardTitle>
              {startup.type === 'startup' && (
                <Badge variant="secondary" className="text-xs">
                  Startup
                </Badge>
              )}
            </div>
            <CardDescription className="mt-1 line-clamp-2">
              {startup.description || 'No description available'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Metrics */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {teamSize !== undefined && (
              <div className="text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{teamSize} team members</span>
              </div>
            )}
            {foundingYear && (
              <div className="text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Founded {foundingYear}</span>
              </div>
            )}
            {startup.city && startup.country && (
              <div className="text-muted-foreground">
                📍 {startup.city}, {startup.country}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            {startup.website && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={(e) => {
                  e.stopPropagation()
                  window.open(startup.website!, '_blank', 'noopener,noreferrer')
                }}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Website
              </Button>
            )}
            <Link
              href={`/startups/${startup.id}`}
              onClick={(e) => e.stopPropagation()}
              className="flex-1"
            >
              <Button
                variant="outline"
                size="sm"
                className="group-hover:bg-primary group-hover:text-primary-foreground w-full"
              >
                View Profile
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function StartupCardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn('', className)} data-testid="startup-card-skeleton">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Skeleton className="h-12 w-12 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 flex-1" />
            <Skeleton className="h-9 flex-1" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
