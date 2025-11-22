#!/usr/bin/env node

/**
 * add-phases.js
 *
 * Adds 'phase' field to all tasks in spec.json
 * Phase: 'ui' = can be done with mock data, 'backend' = needs Supabase
 *
 * Run: node koder/scripts/add-phases.js
 */

const fs = require('fs');
const path = require('path');

const SPEC_PATH = path.resolve(__dirname, '../versions/v0.010/spec.json');

// Define which tasks are UI-only (can be done with mock data)
// Everything else defaults to 'backend'
const UI_TASKS = new Set([
  // Mock Data Infrastructure (all UI)
  '0.0.1',  // TypeScript types from schema
  '0.0.2',  // Mock data JSON files
  '0.0.3',  // Mock data repository layer
  '0.0.4',  // Mock auth context

  // Project Setup (UI parts)
  '0.1.1',  // Initialize Next.js
  '0.1.2',  // Tailwind + shadcn/ui
  '0.1.5',  // ESLint, Prettier
  '0.1.6',  // Vercel deployment
  '0.1.7',  // Documentation

  // Core UI Components (all UI)
  '0.4.1',  // App layout with navigation
  '0.4.2',  // Data table component
  '0.4.3',  // Form components
  '0.4.4',  // Modal and dialog system
  '0.4.5',  // Loading and error states
  '0.4.6',  // Card components
  '0.4.7',  // Badge and status system
  '0.4.8',  // Storybook (optional)

  // Deal Submission (UI parts)
  '1.1.1',  // Deal submission form (UI)
  '1.1.5',  // Startup deals dashboard (UI)
  '1.1.6',  // Deal questionnaire system (UI)

  // Investor Deal Review (UI parts)
  '1.8.1',  // Deals list view (UI)
  '1.8.2',  // Deal filtering and search (UI)
  '1.8.3',  // Deal detail page (UI)
  '1.8.4',  // Deal status workflow (UI)
  '1.8.5',  // Deal comments system (UI)
  '1.8.6',  // Deal tagging (UI)
  '1.8.7',  // Bulk actions (UI)
  '1.8.8',  // Alignment score display (UI)

  // Investment Tracking (UI parts)
  '3.1.3',  // Investment form - Equity (UI)
  '3.1.4',  // Investment form - Convertibles (UI)
  '3.1.5',  // Investment list dashboard (UI)
  '3.1.6',  // Investment detail view (UI)

  // Investor Profile (UI parts)
  '0.5.1',  // Investor profile form (UI)
  '0.5.3',  // Matching weights config (UI)
  '0.5.5',  // Investor profile display (UI)

  // Document Processing (UI parts)
  '0.6.4',  // Document viewer component (UI)

  // Notifications (UI parts)
  '0.7.5',  // Notification UI component (UI)
]);

// Tasks that are backend-only
const BACKEND_TASKS = new Set([
  // Supabase Setup
  '0.1.3',  // Supabase CLI
  '0.1.4',  // Supabase client config

  // All Auth tasks
  '0.2.1', '0.2.2', '0.2.3', '0.2.4', '0.2.5', '0.2.6', '0.2.7', '0.2.8', '0.2.9',

  // All Database tasks
  '0.3.1', '0.3.2', '0.3.3', '0.3.4', '0.3.5', '0.3.6', '0.3.7',

  // Investor Profile (backend parts)
  '0.5.2',  // API routes
  '0.5.4',  // Taxonomy loading (could be either, but needs proper setup)

  // Document Processing (backend parts)
  '0.6.1',  // Supabase Storage setup
  '0.6.2',  // PDF text extraction
  '0.6.3',  // Processing queue
  '0.6.5',  // Text chunking
  '0.6.6',  // Edge cases handling

  // Notifications (backend parts)
  '0.7.1',  // Resend setup
  '0.7.2',  // Email templates
  '0.7.3',  // Email sending utilities
  '0.7.4',  // Notifications table/API

  // Deal Submission (backend parts)
  '1.1.2',  // Deals API routes
  '1.1.3',  // Pitch deck upload
  '1.1.4',  // Submission confirmation + email

  // Investment Tracking (backend parts)
  '3.1.1',  // Investment model
  '3.1.2',  // Investment rounds model
  '3.1.7',  // Financial calculations
  '3.1.8',  // Investment editing
]);

function getPhase(taskId) {
  if (UI_TASKS.has(taskId)) return 'ui';
  if (BACKEND_TASKS.has(taskId)) return 'backend';
  // Default to backend if not explicitly listed
  return 'backend';
}

function addPhasesToSpec(spec) {
  let taskCount = 0;
  let uiCount = 0;
  let backendCount = 0;

  const categories = spec.feature_categories || {};

  for (const [catName, category] of Object.entries(categories)) {
    if (!category.features) continue;

    for (const feature of category.features) {
      if (!feature.tasks) continue;

      for (const task of feature.tasks) {
        const phase = getPhase(task.id);
        task.phase = phase;
        taskCount++;

        if (phase === 'ui') uiCount++;
        else backendCount++;
      }
    }
  }

  return { taskCount, uiCount, backendCount };
}

function main() {
  console.log('Adding phase fields to spec.json...\n');

  // Read spec
  const spec = JSON.parse(fs.readFileSync(SPEC_PATH, 'utf8'));

  // Add phases
  const stats = addPhasesToSpec(spec);

  // Write back
  fs.writeFileSync(SPEC_PATH, JSON.stringify(spec, null, 2) + '\n');

  console.log('Done!\n');
  console.log(`Total tasks: ${stats.taskCount}`);
  console.log(`  UI phase:      ${stats.uiCount} tasks`);
  console.log(`  Backend phase: ${stats.backendCount} tasks`);
  console.log(`\nSpec updated: ${SPEC_PATH}`);
}

main();
