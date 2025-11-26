"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

// ============================================================================
// Deals Page (Placeholder)
// ============================================================================

export default function DealsPage() {
  return (
    <div className="space-y-6" data-testid="deals-page">
      <div>
        <h1 className="text-2xl font-bold">Deals</h1>
        <p className="text-muted-foreground mt-1">
          Manage and review incoming deal submissions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Deal Pipeline
          </CardTitle>
          <CardDescription>
            This page will display the deal review interface with DataTable.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted p-3 mb-4">
              <FileText className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-1">Coming Soon</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              The deals table component will be implemented in task 0.4.2 (Data Table)
              and task 1.8.1 (Deals List View).
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
