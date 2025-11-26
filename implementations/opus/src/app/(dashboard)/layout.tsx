"use client";

import { useState, useEffect } from "react";
import { AuthProvider } from "@/contexts/auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Skeleton } from "@/components/ui/skeleton";

// ============================================================================
// Dashboard Layout
// ============================================================================

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load sidebar state from localStorage
  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("onesource_sidebar_collapsed");
    if (saved !== null) {
      setSidebarCollapsed(JSON.parse(saved));
    }
  }, []);

  // Save sidebar state to localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("onesource_sidebar_collapsed", JSON.stringify(sidebarCollapsed));
    }
  }, [sidebarCollapsed, mounted]);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <div className="h-screen w-screen overflow-hidden flex" data-testid="dashboard-layout">
        {/* Skeleton sidebar */}
        <div className="hidden md:flex w-64 border-r bg-muted/30">
          <div className="flex flex-col w-full">
            <div className="h-14 border-b px-4 flex items-center">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-5 w-24 ml-2" />
            </div>
            <div className="p-2 space-y-1">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-10 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
        {/* Skeleton main area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="h-14 border-b px-4 flex items-center justify-between">
            <Skeleton className="h-8 w-8 md:hidden" />
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </div>
          <div className="flex-1 overflow-auto p-6">
            <Skeleton className="h-8 w-48 mb-4" />
            <Skeleton className="h-4 w-64 mb-8" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-32 rounded-lg" />
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <AuthProvider>
      <div
        className="h-screen w-screen overflow-hidden flex"
        data-testid="dashboard-layout"
      >
        {/* Desktop Sidebar - Hidden on mobile */}
        <div className="hidden md:flex">
          <Sidebar
            collapsed={sidebarCollapsed}
            onCollapsedChange={setSidebarCollapsed}
          />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header
            mobileMenuOpen={mobileMenuOpen}
            onMobileMenuOpenChange={setMobileMenuOpen}
          />

          {/* Page Content - Scrollable */}
          <div className="flex-1 overflow-auto p-6" data-testid="dashboard-content">
            {children}
          </div>
        </main>
      </div>
    </AuthProvider>
  );
}
