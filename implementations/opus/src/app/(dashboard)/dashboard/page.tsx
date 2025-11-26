"use client";

import { useAuth } from "@/contexts/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Briefcase, TrendingUp, Users } from "lucide-react";

// ============================================================================
// Dashboard Home Page
// ============================================================================

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    {
      title: "Active Deals",
      value: "24",
      description: "8 new this week",
      icon: FileText,
      testId: "stat-deals",
    },
    {
      title: "Portfolio",
      value: "12",
      description: "Companies tracked",
      icon: Briefcase,
      testId: "stat-portfolio",
    },
    {
      title: "Pipeline Value",
      value: "$4.2M",
      description: "Potential investments",
      icon: TrendingUp,
      testId: "stat-pipeline",
    },
    {
      title: "Team",
      value: "6",
      description: "Active members",
      icon: Users,
      testId: "stat-team",
    },
  ];

  return (
    <div className="space-y-8" data-testid="dashboard-page">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold" data-testid="dashboard-welcome">
          Welcome back, {user?.profile.first_name || "there"}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with your deal flow today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} data-testid={stat.testId}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Recent Deals */}
        <Card data-testid="recent-deals-card">
          <CardHeader>
            <CardTitle>Recent Deals</CardTitle>
            <CardDescription>Latest submissions to review</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "NeuralFlow AI", stage: "Seed", status: "New" },
                { name: "GreenGrid Energy", stage: "Series A", status: "Reviewing" },
                { name: "HealthSync", stage: "Pre-seed", status: "Meeting" },
              ].map((deal, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{deal.name}</p>
                    <p className="text-sm text-muted-foreground">{deal.stage}</p>
                  </div>
                  <Badge
                    variant={
                      deal.status === "New"
                        ? "default"
                        : deal.status === "Reviewing"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {deal.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card data-testid="quick-actions-card">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { label: "Review new submissions", count: 8 },
                { label: "Pending partner reviews", count: 3 },
                { label: "Scheduled meetings", count: 5 },
                { label: "Follow-up tasks", count: 12 },
              ].map((action, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent cursor-pointer transition-colors"
                >
                  <span className="text-sm font-medium">{action.label}</span>
                  <Badge variant="secondary">{action.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
