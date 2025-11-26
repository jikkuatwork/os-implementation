"use client";

import { useAuth } from "@/contexts/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Settings, User, Building2, Bell, Shield } from "lucide-react";

// ============================================================================
// Settings Page
// ============================================================================

export default function SettingsPage() {
  const { user } = useAuth();

  const settingsSections = [
    {
      title: "Profile",
      description: "Manage your personal information",
      icon: User,
      testId: "settings-profile",
    },
    {
      title: "Organization",
      description: "Team and organization settings",
      icon: Building2,
      testId: "settings-org",
    },
    {
      title: "Notifications",
      description: "Email and alert preferences",
      icon: Bell,
      testId: "settings-notifications",
    },
    {
      title: "Security",
      description: "Password and authentication",
      icon: Shield,
      testId: "settings-security",
    },
  ];

  return (
    <div className="space-y-6" data-testid="settings-page">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account and preferences.
        </p>
      </div>

      {/* Current User Info */}
      {user && (
        <Card data-testid="current-user-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Current Session
            </CardTitle>
            <CardDescription>Your active account details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">
                  {user.profile.first_name} {user.profile.last_name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Organization</span>
                <span className="font-medium">{user.currentOrganization.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Role</span>
                <Badge variant="secondary">{user.currentRole.replace(/_/g, " ")}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings Sections */}
      <div className="grid gap-4 md:grid-cols-2">
        {settingsSections.map((section) => {
          const Icon = section.icon;
          return (
            <Card
              key={section.title}
              className="cursor-pointer hover:border-primary transition-colors"
              data-testid={section.testId}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Icon className="h-4 w-4" />
                  {section.title}
                </CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
