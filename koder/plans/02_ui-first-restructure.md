# UI-First Development Restructure Plan

**Created:** 2025-11-22
**Status:** Draft
**Complexity:** Medium
**Impact:** High - Complete restructure of version phases

---

## Executive Summary

This plan restructures the existing v0.010 spec into a **UI-first development approach** where:

1. **Phase 1 (v0.010-ui):** Build complete UI with mock data - a clickable prototype
2. **Feedback Loop:** Iterate with stakeholders until UI/UX is approved
3. **Phase 2 (v0.010-backend):** Integrate Supabase and implement full backend
4. **Future Phases:** Continue with remaining features post-integration

### Key Principles

- **UI before backend** - Validate user experience before implementing infrastructure
- **Mock data as contract** - TypeScript interfaces define the data shape contract
- **Progressive disclosure** - Two UI versions: minimal (core) → full (all features)
- **Spec lock before backend** - No backend work until stakeholders approve UI

### Benefits

| Benefit | Impact |
|---------|--------|
| Faster stakeholder feedback | 2-4 weeks earlier |
| Reduced rework risk | Schema changes don't waste backend work |
| Parallel development potential | UI and schema design can overlap |
| Lower cost of change | UI-only changes are cheaper than DB migrations |

---

## New Version Structure

### Current Structure (Before)

```
koder/versions/
├── v0.010/          ← Mixed UI + Backend (266 hours)
│   ├── spec.json
│   └── progress.json
├── deferred/
└── ideas/
```

### New Structure (After)

```
koder/versions/
├── v0.010-ui/               ← UI + Mock Data (~80 hours)
│   ├── spec.json
│   ├── progress.json
│   └── artefacts/
│       ├── mock-data/       ← Static JSON for prototyping
│       └── types/           ← TypeScript interfaces
├── v0.010-ui-full/          ← Extended UI (~40 hours, optional)
│   ├── spec.json
│   └── progress.json
├── v0.020-backend/          ← Supabase Integration (~150 hours)
│   ├── spec.json
│   └── progress.json
├── v0.030-features/         ← AI & Analytics (~100 hours)
│   ├── spec.json
│   └── progress.json
├── deferred/
└── ideas/
```

---

## Phase Breakdown

### v0.010-ui: Core UI Prototype (Minimal)

**Purpose:** Clickable prototype demonstrating core workflows
**Duration:** 2-3 weeks (solo developer)
**Deployment:** Vercel (Hobby tier)
**Data:** Static JSON mock data

#### Scope

| Include | Exclude |
|---------|---------|
| Next.js 14 + App Router | Supabase setup |
| Tailwind CSS + shadcn/ui | Database schema |
| Core UI components | Authentication (real) |
| Deal submission form | RLS policies |
| Investor deal list/detail | Document processing |
| Basic navigation/layout | Email/notifications |
| Mock auth context | API routes (real) |

#### Features (Core Workflow)

```
0.1-ui   Project Setup (Next.js only)
0.4-ui   Core UI Components
1.1-ui   Deal Submission Form (mock submit)
1.8-ui   Investor Deal Review Interface (mock data)
```

#### Deliverable

- Deployed URL on Vercel
- Startup can "submit" a deal (stored in localStorage)
- Investor can browse/filter/view deals (from mock JSON)
- Role switcher in dev toolbar (startup ↔ investor)

---

### v0.010-ui-full: Extended UI Prototype

**Purpose:** Complete UI for all planned v0.010 features
**Duration:** 1-2 weeks additional
**Prerequisite:** v0.010-ui approved by stakeholders

#### Additional Features

```
3.1-ui   Investment Tracking Forms (mock CRUD)
0.5-ui   Investor Profile Form (mock save)
0.7-ui   Notification Bell (mock notifications)
```

#### Deliverable

- Full feature coverage for v0.010 scope
- All screens and workflows visible
- Data relationships demonstrated with mock data

---

### v0.020-backend: Supabase Integration

**Purpose:** Connect approved UI to real backend
**Duration:** 4-6 weeks
**Prerequisite:** UI spec locked (no more UI changes expected)

#### Features

```
0.1.3    Supabase CLI + Local Dev
0.1.4    Supabase Client Configuration
0.2.*    Authentication & Authorization (all tasks)
0.3.*    Database Schema & Migrations (all tasks)
0.5.*    Investor Profile (backend)
0.6.*    Document Processing Pipeline
0.7.*    Notification Infrastructure
1.1-api  Deal Submission API
1.8-api  Deal Review API
3.1-api  Investment Tracking API
```

#### Deliverable

- Production-ready application
- Real authentication with Supabase Auth
- Data persisted in PostgreSQL
- File uploads to Supabase Storage

---

### v0.030-features: AI & Analytics

**Purpose:** Add AI-powered features and analytics
**Duration:** 4-6 weeks
**Prerequisite:** v0.020-backend complete

#### Features

```
1.3.*    Automated Deal Classification
1.6      Theme Alignment Scoring
1.10     Pitch Deck Quality Assessment
2.1.*    Startup KPI Dashboard
```

---

## Implementation Plan

### Phase 1: Create v0.010-ui Spec

**Estimated Time:** 2 hours

#### Todo 1.1: Create version directory structure

```bash
mkdir -p koder/versions/v0.010-ui/artefacts/mock-data
mkdir -p koder/versions/v0.010-ui/artefacts/types
```

#### Todo 1.2: Create v0.010-ui/spec.json

Extract UI-only tasks from current v0.010 spec:

```json
{
  "version": "v0.010-ui",
  "label": "Core UI Prototype",
  "type": "ui-prototype",
  "estimated_hours": 80,
  "data_source": "mock",
  "deployment": {
    "platform": "vercel",
    "tier": "hobby",
    "env_vars": ["NEXT_PUBLIC_FEATURE_SET=minimal"]
  },
  "feature_categories": {
    "foundation": {
      "name": "Foundation",
      "description": "Core setup and UI components (no backend)",
      "features": [
        {
          "id": "0.1-ui",
          "name": "Project Setup (UI Only)",
          "description": "Initialize Next.js project without Supabase",
          "evaluation": {
            "effort": "Low",
            "time_weeks": "0.5",
            "complexity": "Low",
            "business_priority": "Critical",
            "risk_level": "Low"
          },
          "dependencies": [],
          "tasks": [
            {
              "id": "0.1.1",
              "name": "Initialize Next.js 14 project with App Router",
              "time_hours": 2,
              "dependencies": [],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Next.js 14+ project created with npx create-next-app@latest",
                "TypeScript configured with strict mode",
                "App Router enabled (src/app directory)",
                "Project runs with npm run dev without errors"
              ]
            },
            {
              "id": "0.1.2",
              "name": "Configure Tailwind CSS and shadcn/ui",
              "time_hours": 3,
              "dependencies": ["0.1.1"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Tailwind CSS installed and configured",
                "shadcn/ui initialized",
                "Base components installed: button, input, card, dialog, dropdown-menu, table, badge, tabs",
                "Test component renders successfully"
              ]
            },
            {
              "id": "0.1.5",
              "name": "Configure ESLint and Prettier",
              "time_hours": 1,
              "dependencies": ["0.1.1"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "ESLint configured with Next.js rules",
                "Prettier installed and configured",
                "npm run lint passes without errors"
              ]
            },
            {
              "id": "0.1.6-ui",
              "name": "Set up Vercel deployment",
              "time_hours": 1,
              "dependencies": ["0.1.1"],
              "agent_friendly": false,
              "acceptance_criteria": [
                "Project connected to Vercel",
                "Auto-deploy configured for main branch",
                "Preview deployments enabled"
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "0.4-ui",
          "name": "Core UI Components",
          "description": "Reusable components for the application",
          "evaluation": {
            "effort": "Medium",
            "time_weeks": "1.5",
            "complexity": "Medium",
            "business_priority": "Critical",
            "risk_level": "Low"
          },
          "dependencies": ["0.1-ui"],
          "tasks": [
            {
              "id": "0.4.1",
              "name": "Create app layout with navigation",
              "time_hours": 4,
              "dependencies": ["0.1.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Dashboard layout with sidebar and main content area",
                "Responsive sidebar: collapsible on mobile",
                "Header with user avatar dropdown",
                "Navigation items: Dashboard, Deals, Portfolio, Settings",
                "Active state highlighting for current route"
              ]
            },
            {
              "id": "0.4.2",
              "name": "Build data table component",
              "time_hours": 5,
              "dependencies": ["0.1.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "DataTable component using shadcn/ui Table",
                "Column sorting with visual indicators",
                "Column filtering with dropdowns",
                "Pagination with page size selector",
                "Row selection with checkboxes",
                "Loading skeleton state",
                "Empty state with custom message"
              ]
            },
            {
              "id": "0.4.3",
              "name": "Create form components with validation",
              "time_hours": 4,
              "dependencies": ["0.1.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Form components with react-hook-form + zod",
                "Error message display below fields",
                "Support: text, textarea, select, checkbox, file upload",
                "Multi-step form component for wizards",
                "Form submission loading state"
              ]
            },
            {
              "id": "0.4.4",
              "name": "Build modal and dialog system",
              "time_hours": 3,
              "dependencies": ["0.1.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Confirmation dialog component",
                "Form modal component",
                "Full-screen modal for complex views",
                "Keyboard support: Escape to close"
              ]
            },
            {
              "id": "0.4.5",
              "name": "Create loading and error states",
              "time_hours": 2,
              "dependencies": ["0.1.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Page-level loading spinner",
                "Skeleton components for cards, tables",
                "Error boundary with retry button",
                "Toast notifications",
                "Empty state component"
              ]
            },
            {
              "id": "0.4.6",
              "name": "Build card components",
              "time_hours": 3,
              "dependencies": ["0.1.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "DealCard with status badge, startup name, stage",
                "InvestmentCard with amount, date, valuation",
                "Card hover states and click handling",
                "Responsive grid layout for card lists"
              ]
            },
            {
              "id": "0.4.7",
              "name": "Create badge and status system",
              "time_hours": 2,
              "dependencies": ["0.1.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "StatusBadge with color coding per status",
                "StageBadge for funding stages",
                "Badge variants: solid, outline, subtle"
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "mock-data",
          "name": "Mock Data Layer",
          "description": "Static data and TypeScript types for prototyping",
          "evaluation": {
            "effort": "Low",
            "time_weeks": "0.5",
            "complexity": "Low",
            "business_priority": "Critical",
            "risk_level": "Low"
          },
          "dependencies": ["0.1-ui"],
          "tasks": [
            {
              "id": "mock.1",
              "name": "Generate TypeScript types from schema",
              "time_hours": 2,
              "dependencies": [],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create lib/types/database.ts with all entity types",
                "Types match schema.sql structure exactly",
                "Export Deal, Organization, User, Investment types",
                "Include enum types: DealStatus, FundingStage, etc."
              ],
              "technical_notes": "Derive from koder/versions/v0.010/artefacts/schema.sql"
            },
            {
              "id": "mock.2",
              "name": "Create mock data JSON files",
              "time_hours": 3,
              "dependencies": ["mock.1"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create lib/mock-data/deals.json with 20+ deals",
                "Create lib/mock-data/organizations.json (VCs and startups)",
                "Create lib/mock-data/users.json (test users per role)",
                "Create lib/mock-data/investments.json",
                "Data is realistic and demonstrates all status types"
              ]
            },
            {
              "id": "mock.3",
              "name": "Implement data repository abstraction",
              "time_hours": 3,
              "dependencies": ["mock.2"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create lib/data/repository.ts interface",
                "Create lib/data/mock/index.ts implementation",
                "Methods: getDeals, getDeal, createDeal, updateDeal",
                "Methods: getInvestments, createInvestment",
                "Simulated delays (300ms) for realistic UX"
              ]
            },
            {
              "id": "mock.4",
              "name": "Create mock auth context",
              "time_hours": 2,
              "dependencies": ["mock.1"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create lib/auth/mock-context.tsx",
                "Support switching between mock users",
                "Mock users: vc-partner, vc-analyst, startup-founder",
                "Persist selected user in localStorage",
                "Dev toolbar component for user switching"
              ]
            }
          ],
          "enabled": true
        }
      ]
    },
    "deal_flow": {
      "name": "Deal Flow (UI)",
      "description": "Deal submission and review interfaces",
      "features": [
        {
          "id": "1.1-ui",
          "name": "Deal Submission Form (UI)",
          "description": "Multi-step form for startups to submit deals",
          "evaluation": {
            "effort": "Medium",
            "time_weeks": "1",
            "complexity": "Medium",
            "business_priority": "Critical",
            "risk_level": "Low"
          },
          "dependencies": ["0.4-ui", "mock-data"],
          "tasks": [
            {
              "id": "1.1.1-ui",
              "name": "Create deal submission multi-step form",
              "time_hours": 8,
              "dependencies": ["0.4.3"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create app/submit/page.tsx",
                "Step 1: Company basics (name, website, one-liner)",
                "Step 2: Team information (founder details, team size)",
                "Step 3: Funding details (stage, amount raising)",
                "Step 4: Pitch deck upload (file input, preview)",
                "Step 5: Review and submit",
                "Progress indicator and back/next navigation",
                "Form validation with zod",
                "Submit saves to localStorage (mock)"
              ]
            },
            {
              "id": "1.1.5-ui",
              "name": "Build startup deals dashboard",
              "time_hours": 4,
              "dependencies": ["0.4.2", "mock.3"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create app/(dashboard)/my-deals/page.tsx",
                "Table showing submitted deals with status",
                "Status badge for each deal",
                "Click to view deal details",
                "Empty state for no deals"
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "1.8-ui",
          "name": "Investor Deal Review Interface (UI)",
          "description": "VCs view and review submitted deals",
          "evaluation": {
            "effort": "Medium-High",
            "time_weeks": "1.5",
            "complexity": "Medium",
            "business_priority": "Critical",
            "risk_level": "Low"
          },
          "dependencies": ["0.4-ui", "mock-data"],
          "tasks": [
            {
              "id": "1.8.1-ui",
              "name": "Build deals list view",
              "time_hours": 6,
              "dependencies": ["0.4.2", "mock.3"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create app/(dashboard)/deals/page.tsx",
                "DataTable with columns: startup name, stage, status, date",
                "Sortable columns",
                "Status badges with color coding",
                "Row click navigates to deal detail",
                "Loading skeleton while fetching"
              ]
            },
            {
              "id": "1.8.2-ui",
              "name": "Implement deal filtering and search",
              "time_hours": 4,
              "dependencies": ["1.8.1-ui"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Status filter dropdown",
                "Stage filter dropdown",
                "Search input (filters client-side)",
                "Clear all filters button",
                "URL-persisted filters (useSearchParams)"
              ]
            },
            {
              "id": "1.8.3-ui",
              "name": "Build deal detail page",
              "time_hours": 8,
              "dependencies": ["1.8.1-ui", "0.4.4"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Create app/(dashboard)/deals/[id]/page.tsx",
                "Header: startup name, stage, status badge",
                "Tabs: Overview, Pitch Deck, Team, Activity",
                "Overview tab: one-liner, description, funding details",
                "Pitch Deck tab: placeholder for PDF viewer",
                "Team tab: founder info, team size",
                "Back button to deals list"
              ]
            },
            {
              "id": "1.8.4-ui",
              "name": "Implement deal status workflow UI",
              "time_hours": 4,
              "dependencies": ["1.8.3-ui"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Status dropdown on deal detail page",
                "Status options: New, Reviewing, Pass, Meeting, Partner Review",
                "Confirmation dialog for Pass (with reason field)",
                "Optimistic UI update on status change",
                "Toast notification on success"
              ]
            },
            {
              "id": "1.8.5-ui",
              "name": "Build deal comments UI",
              "time_hours": 3,
              "dependencies": ["1.8.3-ui"],
              "agent_friendly": true,
              "acceptance_criteria": [
                "Comments section in Activity tab",
                "Add comment textarea with submit",
                "Display comments chronologically",
                "Show author name, timestamp",
                "Comments stored in memory (mock)"
              ]
            }
          ],
          "enabled": true
        }
      ]
    }
  },
  "artefacts": {
    "mock_data": "./artefacts/mock-data/",
    "types": "./artefacts/types/"
  },
  "success_criteria": [
    "Startup can complete deal submission flow end-to-end",
    "Investor can browse, filter, and view deals",
    "Investor can change deal status",
    "UI is responsive (mobile + desktop)",
    "Deployed and accessible via Vercel URL"
  ],
  "stakeholder_review": {
    "required": true,
    "approval_gates": [
      "Deal submission flow approved",
      "Investor review interface approved",
      "Navigation and layout approved",
      "Mobile responsiveness approved"
    ]
  }
}
```

#### Todo 1.3: Create v0.010-ui/progress.json

```json
{
  "tasks": {}
}
```

#### Todo 1.4: Update koder/versions/index.json

```json
{
  "current": "v0.010-ui",
  "versions": [
    {
      "id": "v0.010-ui",
      "label": "Core UI Prototype",
      "type": "ui-prototype",
      "status": "active"
    },
    {
      "id": "v0.010-ui-full",
      "label": "Extended UI Prototype",
      "type": "ui-prototype",
      "status": "planned",
      "prerequisite": "v0.010-ui"
    },
    {
      "id": "v0.020-backend",
      "label": "Supabase Integration",
      "type": "backend",
      "status": "planned",
      "prerequisite": "v0.010-ui-full"
    },
    {
      "id": "v0.010",
      "label": "Core Deal Flow (Original)",
      "type": "full-stack",
      "status": "archived",
      "note": "Superseded by UI-first approach"
    }
  ]
}
```

---

### Phase 2: Create Mock Data Infrastructure

**Estimated Time:** 4 hours

#### Todo 2.1: Create TypeScript types from schema

**File:** `artefacts/types/database.ts`

Generate TypeScript interfaces that match the schema.sql exactly. These types become the contract between UI and future backend.

```typescript
// Example structure (full implementation in task)
export type DealStatus =
  | 'draft'
  | 'submitted'
  | 'new'
  | 'reviewing'
  | 'pass'
  | 'meeting_scheduled'
  | 'partner_review'
  | 'due_diligence'
  | 'investment'
  | 'rejected'
  | 'archived';

export type FundingStage =
  | 'pre_seed'
  | 'seed'
  | 'series_a'
  | 'series_b'
  | 'series_c'
  | 'series_d_plus'
  | 'growth';

export interface Deal {
  id: string;
  startup_id: string;
  fund_id: string;
  startup_name: string;
  one_liner: string;
  description: string | null;
  current_stage: FundingStage;
  fundraising_stage: FundingStage | null;
  target_amount: number | null;
  status: DealStatus;
  // ... all fields from schema
}
```

#### Todo 2.2: Create mock data JSON files

Create realistic mock data that exercises all UI states:

**deals.json:**
- 5 deals in 'new' status
- 3 deals in 'reviewing' status
- 2 deals in 'pass' status
- 2 deals in 'meeting_scheduled'
- Various stages (pre_seed, seed, series_a)

**organizations.json:**
- 2 VC funds (Investigate VC, Demo Capital)
- 5 startups with realistic data

**users.json:**
- Test users for each role with credentials

#### Todo 2.3: Implement repository pattern

Create abstraction layer that can later be swapped for Supabase:

```typescript
// lib/data/repository.ts
export interface DataRepository {
  deals: {
    list(filters?: DealFilters): Promise<Deal[]>;
    get(id: string): Promise<Deal | null>;
    create(data: CreateDealInput): Promise<Deal>;
    update(id: string, data: UpdateDealInput): Promise<Deal>;
  };
  // ... other entities
}

// lib/data/mock/index.ts
export const mockRepository: DataRepository = {
  deals: {
    async list(filters) {
      await delay(300); // Simulate network
      return filterDeals(mockDeals, filters);
    },
    // ...
  }
};
```

---

### Phase 3: Create Extended UI Spec (v0.010-ui-full)

**Estimated Time:** 1 hour

#### Todo 3.1: Create v0.010-ui-full spec.json

Additional features beyond minimal prototype:

```json
{
  "version": "v0.010-ui-full",
  "label": "Extended UI Prototype",
  "extends": "v0.010-ui",
  "additional_features": [
    {
      "id": "3.1-ui",
      "name": "Investment Tracking Forms (UI)",
      "tasks": [
        "Investment creation form - Equity",
        "Investment creation form - Convertibles",
        "Investment list dashboard",
        "Investment detail view"
      ]
    },
    {
      "id": "0.5-ui",
      "name": "Investor Profile Form (UI)",
      "tasks": [
        "Investment thesis form",
        "Stage/industry preferences",
        "Check size configuration"
      ]
    },
    {
      "id": "0.7-ui",
      "name": "Notification UI Components",
      "tasks": [
        "Notification bell in header",
        "Notification dropdown",
        "Notification list page"
      ]
    }
  ]
}
```

---

### Phase 4: Create Backend Integration Spec (v0.020-backend)

**Estimated Time:** 2 hours

#### Todo 4.1: Create v0.020-backend spec.json

Move all Supabase-related tasks here:

```json
{
  "version": "v0.020-backend",
  "label": "Supabase Integration",
  "type": "backend",
  "prerequisite": {
    "version": "v0.010-ui-full",
    "condition": "stakeholder_approval"
  },
  "feature_categories": {
    "infrastructure": {
      "features": [
        {
          "id": "0.1-backend",
          "name": "Supabase Setup",
          "tasks": [
            "0.1.3 - Install Supabase CLI",
            "0.1.4 - Configure Supabase client"
          ]
        },
        {
          "id": "0.2",
          "name": "Authentication & Authorization",
          "tasks": ["0.2.1 through 0.2.9 (all auth tasks)"]
        },
        {
          "id": "0.3",
          "name": "Database Schema & Migrations",
          "tasks": ["0.3.1 through 0.3.7 (all DB tasks)"]
        }
      ]
    },
    "api_integration": {
      "features": [
        {
          "id": "1.1-api",
          "name": "Deal Submission API",
          "tasks": [
            "Connect form to Supabase",
            "Implement RLS policies",
            "File upload to Storage"
          ]
        },
        {
          "id": "1.8-api",
          "name": "Deal Review API",
          "tasks": [
            "Connect list to Supabase",
            "Implement status workflow",
            "Real comments storage"
          ]
        }
      ]
    }
  }
}
```

---

### Phase 5: Update Scripts and Dashboard

**Estimated Time:** 2 hours

#### Todo 5.1: Update status.js to handle UI versions

Modify `koder/scripts/status.js` to recognize version types:

```javascript
// Add version type support
const versionType = spec.type || 'full-stack';
console.log(`Version: ${spec.version} (${versionType})`);

if (versionType === 'ui-prototype') {
  console.log('Data Source: Mock data');
  console.log('Backend: None (UI only)');
}
```

#### Todo 5.2: Update next-tasks.js for UI versions

Ensure task discovery works with new version structure.

#### Todo 5.3: Update validation scripts

Add validation for:
- Version type field
- Prerequisite chains
- Mock data file existence

---

## Environment Variable Strategy

### Development (Mock Data)

```bash
# .env.local
NEXT_PUBLIC_USE_MOCK=true
NEXT_PUBLIC_FEATURE_SET=minimal
```

### Staging (Mock Data, Full Features)

```bash
# Vercel Environment Variables
NEXT_PUBLIC_USE_MOCK=true
NEXT_PUBLIC_FEATURE_SET=full
```

### Production (Real Data)

```bash
# Vercel Environment Variables
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
```

---

## Deployment Strategy

### Two Vercel Projects from Same Repo

| Project | URL | FEATURE_SET | Purpose |
|---------|-----|-------------|---------|
| onesource-demo | demo.onesource.app | minimal | Stakeholder reviews |
| onesource-preview | preview.onesource.app | full | Internal testing |

Both deploy from `main` branch. Different env vars control feature visibility.

### Branching Strategy (Alternative)

If you prefer branch-based:

```
main                 → onesource-preview (full features)
├── release/demo-v1  → onesource-demo (minimal, tagged release)
└── release/demo-v2  → onesource-demo (update when ready)
```

**Recommendation:** Start with env var approach. Simpler, less git overhead.

---

## Stakeholder Review Process

### Gate 1: Core Workflow (After v0.010-ui)

**Reviewers:** Primary stakeholders
**Focus:**
- [ ] Deal submission flow complete and intuitive?
- [ ] Investor review interface usable?
- [ ] Navigation logical?
- [ ] Mobile experience acceptable?

**Outcomes:**
- Approve → Proceed to v0.010-ui-full
- Request changes → Iterate on v0.010-ui
- Major pivot → Update spec, restart

### Gate 2: Full Feature Set (After v0.010-ui-full)

**Reviewers:** All stakeholders
**Focus:**
- [ ] Investment tracking forms complete?
- [ ] Investor profile setup clear?
- [ ] All workflows demonstrated?
- [ ] Ready for backend integration?

**Outcomes:**
- Approve → Lock spec, proceed to v0.020-backend
- Request changes → Iterate
- Scope reduction → Move features to later phase

### Spec Lock Checklist

Before starting v0.020-backend:

- [ ] All UI screens approved
- [ ] All workflows validated
- [ ] Data model confirmed (TypeScript types)
- [ ] No pending UI change requests
- [ ] Stakeholder sign-off documented

---

## Risk Mitigation

### Risk: Mock Data Diverges from Real Schema

**Mitigation:**
- Generate types directly from schema.sql
- Keep schema.sql as source of truth
- Review types before starting UI work

### Risk: UI Assumptions Don't Work with Real Data

**Mitigation:**
- Mock data includes edge cases (empty states, long text, etc.)
- Test with realistic data volumes (100+ deals)
- Include error states in mock responses

### Risk: Stakeholder Feedback Causes Major Rework

**Mitigation:**
- Get feedback early (after minimal prototype)
- Iterate in small batches
- Document decisions to avoid re-litigation

---

## Timeline Summary

| Phase | Duration | Output |
|-------|----------|--------|
| v0.010-ui | 2-3 weeks | Clickable prototype (minimal) |
| Stakeholder Review 1 | 1 week | Feedback + approval |
| v0.010-ui-full | 1-2 weeks | Full feature UI |
| Stakeholder Review 2 | 1 week | Final approval + spec lock |
| v0.020-backend | 4-6 weeks | Production-ready app |

**Total to production:** 10-14 weeks (vs 22 weeks in original spec)

**Benefit:** 4-8 weeks of feedback incorporated BEFORE backend work.

---

## Success Criteria

### Phase 1 Complete (v0.010-ui)

- [ ] Next.js project deployed to Vercel
- [ ] Core UI components built and documented
- [ ] Deal submission flow functional (mock)
- [ ] Investor deal list/detail functional (mock)
- [ ] Mock auth context allows role switching
- [ ] Shareable URL provided to stakeholders

### Phase 2 Complete (v0.010-ui-full)

- [ ] Investment tracking UI complete
- [ ] Investor profile form complete
- [ ] Notification UI components complete
- [ ] All v0.010 features visually demonstrated

### Spec Lock Achieved

- [ ] Stakeholder approval documented
- [ ] No open UI change requests
- [ ] TypeScript types finalized
- [ ] Mock data covers all edge cases

---

## Next Steps

1. **Review this plan** with team/stakeholders
2. **Create directory structure** for v0.010-ui
3. **Create v0.010-ui/spec.json** with UI-only tasks
4. **Generate TypeScript types** from schema.sql
5. **Start implementation** of v0.010-ui
6. **Deploy to Vercel** when basic UI is ready
7. **Schedule stakeholder review** for Gate 1

---

## Appendix: Feature ID Mapping

### Original → UI Version

| Original ID | UI Version ID | Feature |
|-------------|---------------|---------|
| 0.1.1 | 0.1.1 | Next.js setup (same) |
| 0.1.2 | 0.1.2 | Tailwind/shadcn (same) |
| 0.1.3 | - | Supabase CLI (moved to v0.020-backend) |
| 0.1.4 | - | Supabase client (moved to v0.020-backend) |
| 0.4.* | 0.4.* | UI components (same) |
| 1.1.1 | 1.1.1-ui | Deal form (UI only) |
| 1.1.2 | - | Deal API (moved to v0.020-backend) |
| 1.8.* | 1.8.*-ui | Review interface (UI only) |
| 0.2.* | - | Auth (moved to v0.020-backend) |
| 0.3.* | - | Database (moved to v0.020-backend) |

### New Tasks (UI-specific)

| ID | Task |
|----|------|
| mock.1 | Generate TypeScript types |
| mock.2 | Create mock data files |
| mock.3 | Implement repository pattern |
| mock.4 | Create mock auth context |
