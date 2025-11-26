"use client";

import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface AlignmentScoreBreakdown {
  sector?: number;
  stage?: number;
  geography?: number;
  checkSize?: number;
  thesis?: number;
}

interface AlignmentScoreProps {
  score: number;
  breakdown?: AlignmentScoreBreakdown;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const SIZE_CONFIG = {
  sm: {
    container: "h-1.5",
    text: "text-xs",
    icon: "h-3 w-3",
  },
  md: {
    container: "h-2",
    text: "text-sm",
    icon: "h-4 w-4",
  },
  lg: {
    container: "h-3",
    text: "text-base",
    icon: "h-5 w-5",
  },
};

function getScoreColor(score: number): string {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-yellow-500";
  if (score >= 40) return "bg-orange-500";
  return "bg-red-500";
}

function getScoreLabel(score: number): string {
  if (score >= 80) return "Excellent Match";
  if (score >= 60) return "Good Match";
  if (score >= 40) return "Partial Match";
  return "Low Match";
}

function getScoreIcon(score: number) {
  if (score >= 60) return TrendingUp;
  if (score >= 40) return Minus;
  return TrendingDown;
}

export function AlignmentScore({
  score,
  breakdown,
  size = "md",
  showLabel = false,
  className,
}: AlignmentScoreProps) {
  const config = SIZE_CONFIG[size];
  const scoreColor = getScoreColor(score);
  const scoreLabel = getScoreLabel(score);
  const Icon = getScoreIcon(score);

  const scoreContent = (
    <div className={cn("space-y-1", className)}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className={cn("text-muted-foreground", config.text)}>
            Alignment Score
          </span>
          <div className="flex items-center gap-1">
            <Icon
              className={cn(
                config.icon,
                score >= 60
                  ? "text-green-500"
                  : score >= 40
                  ? "text-yellow-500"
                  : "text-red-500"
              )}
            />
            <span className={cn("font-semibold", config.text)}>{score}%</span>
          </div>
        </div>
      )}
      <div
        className={cn(
          "w-full bg-muted rounded-full overflow-hidden",
          config.container
        )}
      >
        <div
          className={cn("h-full rounded-full transition-all duration-500", scoreColor)}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
      {!showLabel && (
        <span className={cn("font-medium", config.text)}>{score}%</span>
      )}
    </div>
  );

  if (breakdown) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="cursor-help">{scoreContent}</div>
          </TooltipTrigger>
          <TooltipContent side="top" className="w-64 p-3">
            <div className="space-y-2">
              <div className="font-medium text-sm">{scoreLabel}</div>
              <div className="space-y-1.5">
                {breakdown.sector !== undefined && (
                  <BreakdownItem label="Sector Fit" value={breakdown.sector} />
                )}
                {breakdown.stage !== undefined && (
                  <BreakdownItem label="Stage Match" value={breakdown.stage} />
                )}
                {breakdown.geography !== undefined && (
                  <BreakdownItem label="Geography" value={breakdown.geography} />
                )}
                {breakdown.checkSize !== undefined && (
                  <BreakdownItem label="Check Size" value={breakdown.checkSize} />
                )}
                {breakdown.thesis !== undefined && (
                  <BreakdownItem label="Thesis Alignment" value={breakdown.thesis} />
                )}
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return scoreContent;
}

function BreakdownItem({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full", getScoreColor(value))}
            style={{ width: `${value}%` }}
          />
        </div>
        <span className="w-8 text-right font-medium">{value}%</span>
      </div>
    </div>
  );
}
