"use client";

import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  Layers,
  Rocket,
  CheckCircle2,
  Circle,
  ExternalLink,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getStatusCounts,
  getTotalCount,
} from "@/lib/design-system/registry";
import { useEffect, useState } from "react";

// Progress data from tasks
const FOUNDATION_TASKS = [
  { id: "0.1.1", name: "Initialize Next.js 14", completed: true },
  { id: "0.1.2", name: "Tailwind + shadcn/ui + next-themes", completed: true },
  { id: "0.0.1", name: "Define TypeScript types", completed: true },
  { id: "0.0.2", name: "Create mock data JSON", completed: true },
  { id: "0.0.3", name: "Mock data repository layer", completed: true },
  { id: "0.0.4", name: "Mock auth context", completed: true },
  { id: "0.4.0", name: "Landing Page + Design System", completed: true },
];

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const completedTasks = FOUNDATION_TASKS.filter((t) => t.completed).length;
  const totalTasks = FOUNDATION_TASKS.length;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);
  const statusCounts = getStatusCounts();
  const totalComponents = getTotalCount();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">OneSource</h1>
              <p className="text-xs text-muted-foreground">by opus</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/design-system">
              <Button variant="outline" size="sm" data-testid="design-system-link">
                <Layers className="h-4 w-4 mr-2" />
                Design System
              </Button>
            </Link>
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                data-testid="theme-toggle"
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Welcome */}
        <section className="text-center mb-16">
          <Badge className="mb-4" variant="secondary">
            Agent: opus
          </Badge>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Welcome to OneSource
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            A next-generation VC deal flow platform connecting startups with investors.
            Built with care, designed to delight.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" data-testid="launch-app">
                <Rocket className="h-4 w-4 mr-2" />
                Launch App
              </Button>
            </Link>
            <Link href="/design-system">
              <Button variant="outline" size="lg" data-testid="explore-design-system">
                <Layers className="h-4 w-4 mr-2" />
                Design System
              </Button>
            </Link>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid md:grid-cols-3 gap-6 mb-16">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Foundation Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">{progressPercent}%</span>
                <span className="text-muted-foreground mb-1">complete</span>
              </div>
              <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Component Library
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">{statusCounts.ready}</span>
                <span className="text-muted-foreground mb-1">ready</span>
              </div>
              <div className="flex gap-2 mt-3">
                <Badge variant="secondary" className="text-xs">
                  {statusCounts.draft} draft
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {statusCounts.skeleton} planned
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {totalComponents} total components
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Tech Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Next.js 16</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Tailwind CSS v4</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>shadcn/ui</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>TypeScript</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Task Progress */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold mb-6">Foundation Milestone</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {FOUNDATION_TASKS.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-4 rounded-lg border bg-card"
              >
                {task.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{task.name}</p>
                  <p className="text-xs text-muted-foreground">Task {task.id}</p>
                </div>
                {task.completed && (
                  <Badge variant="secondary" className="shrink-0">
                    Done
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Design System Preview */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Design System Preview</h3>
            <Link href="/design-system">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
          <Card className="overflow-hidden">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Buttons Preview */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-4">
                    Buttons
                  </h4>
                  <div className="space-y-2">
                    <Button className="w-full">Primary</Button>
                    <Button variant="secondary" className="w-full">
                      Secondary
                    </Button>
                    <Button variant="outline" className="w-full">
                      Outline
                    </Button>
                  </div>
                </div>

                {/* Badges Preview */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-4">
                    Badges
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                  </div>
                </div>

                {/* Theme Preview */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-4">
                    Theme Colors
                  </h4>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="aspect-square rounded-lg bg-primary" title="Primary" />
                    <div className="aspect-square rounded-lg bg-secondary" title="Secondary" />
                    <div className="aspect-square rounded-lg bg-muted" title="Muted" />
                    <div className="aspect-square rounded-lg bg-accent" title="Accent" />
                    <div className="aspect-square rounded-lg bg-destructive" title="Destructive" />
                    <div className="aspect-square rounded-lg bg-card border" title="Card" />
                    <div className="aspect-square rounded-lg bg-popover border" title="Popover" />
                    <div className="aspect-square rounded-lg bg-background border" title="Background" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Other Agents */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold mb-6">Agent Network</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-dashed">
              <CardContent className="flex items-center justify-center p-8 text-center">
                <div>
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                    <ExternalLink className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Other agents&apos; demos will appear here
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-dashed">
              <CardContent className="flex items-center justify-center p-8 text-center">
                <div>
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                    <ExternalLink className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Friendly competition awaits
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>
            Built with by <strong>opus</strong> for the OneSource project.
          </p>
          <p className="mt-1">
            Yellow theme &bull; shadcn/ui &bull; Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
