"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Code } from "lucide-react";
import type { ComponentMeta } from "@/lib/design-system/registry";

interface ComponentSkeletonProps {
  component: ComponentMeta;
  className?: string;
  showProps?: boolean;
}

export function ComponentSkeleton({
  component,
  className,
  showProps = true,
}: ComponentSkeletonProps) {
  return (
    <Card
      className={cn(
        "border-dashed border-2 border-muted-foreground/25",
        className
      )}
      data-testid={`skeleton-${component.slug}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Box className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">{component.name}</CardTitle>
          </div>
          <Badge variant="secondary" className="text-xs">
            Coming Soon
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{component.description}</p>
      </CardHeader>
      <CardContent>
        {/* Placeholder visualization */}
        <div className="flex items-center justify-center min-h-[100px] bg-muted/30 rounded-lg border border-dashed border-muted-foreground/20">
          <div className="text-center text-muted-foreground">
            <Box className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-medium">{component.name}</p>
            <p className="text-xs opacity-75">Not yet implemented</p>
          </div>
        </div>

        {/* Expected props */}
        {showProps && component.props && component.props.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
              <Code className="h-3.5 w-3.5" />
              Expected Props
            </div>
            <div className="space-y-1">
              {component.props.map((prop) => (
                <div
                  key={prop.name}
                  className="flex items-center gap-2 text-xs font-mono bg-muted/50 rounded px-2 py-1"
                >
                  <span className="text-foreground">{prop.name}</span>
                  {prop.required && (
                    <span className="text-destructive">*</span>
                  )}
                  <span className="text-muted-foreground">:</span>
                  <span className="text-primary/80 truncate">{prop.type}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Mini version for listings
interface ComponentSkeletonMiniProps {
  name: string;
  className?: string;
}

export function ComponentSkeletonMini({
  name,
  className,
}: ComponentSkeletonMiniProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center p-4 bg-muted/30 rounded-lg border border-dashed border-muted-foreground/20",
        className
      )}
    >
      <div className="text-center text-muted-foreground">
        <Box className="h-6 w-6 mx-auto mb-1 opacity-50" />
        <p className="text-xs font-medium">{name}</p>
      </div>
    </div>
  );
}
