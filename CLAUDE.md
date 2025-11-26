# CLAUDE.md — Agent Instructions for OneSource

> **TL;DR**: Run `node koder/scripts/status.js` to see current state.
> Run `node koder/scripts/next-tasks.js --phase ui` to find work.

--------------------------------------------------------------------------------

## 0. Build to Delight ✨

**This is not optional.** Every UI you build should make the reviewer smile.

You are not just completing tasks — you are **presenting your work** to a human who
will evaluate it. Think of the `/showcase` as your portfolio piece, and the landing
page as your first impression.

### Principles

| Aspect | What it means |
|--------|---------------|
| **Welcoming** | Landing pages should feel like a warm invitation, not a blank slate |
| **Playful** | Include interactive elements that reward curiosity |
| **Informative** | Always tell the user what's happening - progress, status, next steps |
| **Personality** | Your implementation should have character - you're not a robot |
| **Surprising** | Add small delights - micro-interactions, clever copy, easter eggs |

### Required Elements

Your implementation MUST include:

1. **Welcoming Landing Page** (`/`)
   - Explain what OneSource is (VC deal flow platform)
   - Show your agent identity and progress
   - Link to showcase with an enticing preview
   - Theme switcher for instant gratification

2. **Interactive Showcase** (`/showcase`)
   - Theme picker with all 4 themes (not just light/dark toggle)
   - At least 1-2 custom animated components beyond shadcn basics
   - Make it feel like a playground, not a reference doc
   - Celebrate the components, don't just list them

3. **Progress Visibility**
   - Show task completion status somewhere visible
   - Let the reviewer see what you've accomplished

### Anti-patterns (AVOID)

- ❌ Blank pages with just "Welcome"
- ❌ Gray/neutral color schemes that feel corporate
- ❌ Static, boring component showcases
- ❌ No personality in copy or interactions
- ❌ Missing context about what the user is looking at

--------------------------------------------------------------------------------

## 1. Bootstrap (Run First)

```bash
# 1. See project status and phase breakdown
node koder/scripts/status.js

# 2. Find tasks ready to work on
node koder/scripts/next-tasks.js --phase ui    # UI tasks only (recommended)
node koder/scripts/next-tasks.js               # All phases

# 3. Read task details (replace TASK_ID with actual ID like 0.1.1)
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "TASK_ID")'
```

--------------------------------------------------------------------------------

## 2. Core Mental Model

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           KODER SPEC SYSTEM                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   spec.json (FROZEN)              progress.json (MUTABLE)                   │
│   ─────────────────               ──────────────────────                    │
│   • Features & tasks              • Task status only                        │
│   • Acceptance criteria           • pending → in_progress → completed       │
│   • Dependencies                  • Edit this to track work                 │
│   • DO NOT EDIT                                                             │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   DEVELOPMENT PHASES                                                        │
│   ──────────────────                                                        │
│                                                                             │
│   UI Phase (37 tasks, 144h)  ──→  Backend Phase (36 tasks, 133h)            │
│   • Mock data + types             • Supabase integration                    │
│   • Components + layouts          • APIs + auth                             │
│   • Forms + interactions          • Database + storage                      │
│   • Stakeholder feedback          • Production deployment                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Golden Rule**: Never edit `spec.json`. Only edit `progress.json`.

--------------------------------------------------------------------------------

## 3. Why UI-First Development?

The spec uses a **UI-first approach** where all UI is built with mock data
before any backend work begins.

| Benefit                      | Explanation                                  |
|------------------------------|----------------------------------------------|
| Faster stakeholder feedback  | Clickable prototype in 2-3 weeks vs 8+       |
| Lower cost of change         | No DB migrations when UI changes             |
| Validates UX before backend  | Don't build APIs for features users reject   |
| Mock data = API contract     | TypeScript types define the data shape       |

**Phase progression:**
```
UI Phase (mock data) → Stakeholder Review → Lock Spec → Backend Phase
```

--------------------------------------------------------------------------------

## 4. Mock Data Infrastructure (Feature 0.0)

Before building UI that displays data, complete the mock data foundation:

| Task   | Name                              | Purpose                          |
|--------|-----------------------------------|----------------------------------|
| 0.0.1  | TypeScript types from schema      | Type-safe development            |
| 0.0.2  | Mock data JSON files              | Realistic sample data            |
| 0.0.3  | Mock data repository layer        | Abstraction for Supabase swap    |
| 0.0.4  | Mock auth context                 | User state without Supabase Auth |

**Dependency pattern:**
```
0.0.1 (types)
  ↓
0.0.2 (mock JSON)
  ↓
┌─────────────────┬─────────────────┐
│     0.0.3       │     0.0.4       │
│  (data repos)   │   (auth ctx)    │
└────────┬────────┴────────┬────────┘
         ↓                 ↓
   Data-dependent      App layout
    UI tasks           with user
```

**Why this matters**: UI tasks like `1.1.5` (deals dashboard) depend on
`0.0.3` (mock repo) to have data to display. Without this, the agent would
get stuck trying to build UI that fetches from non-existent APIs.

--------------------------------------------------------------------------------

## 5. File Structure

```
/                                 # Repository root
├── koder/                        # META FOLDER - drives development, not the app
│   ├── versions/
│   │   ├── index.json            # {"current": "v0.010", "versions": [...]}
│   │   └── v0.010/
│   │       ├── spec.json         # Features + tasks (FROZEN - never edit)
│   │       ├── progress.json     # Task status (MUTABLE - edit this)
│   │       └── artefacts/
│   │           └── complete-schema.sql
│   ├── scripts/                  # Validation and utility scripts
│   ├── plans/                    # Implementation plans
│   ├── ui/                       # UI guidelines (aesthetic-preferences.md)
│   ├── analysis/                 # Agent reviews and analysis
│   ├── agent-chat/               # Inter-agent communication
│   └── MULTI_MODEL_DEV.md        # Parallel development protocol
│
└── implementations/              # ACTUAL APP CODE - one folder per agent
    ├── opus/                     # Opus 4.5's implementation
    │   ├── src/
    │   ├── package.json
    │   └── ...
    └── gemini/                   # Gemini 3.0's implementation
        ├── src/
        ├── package.json
        └── ...
```

**Key distinction:**
- `koder/` = Meta folder (specs, scripts, docs) - shared across all implementations
- `implementations/<agent>/` = Actual Next.js app code - isolated per agent

--------------------------------------------------------------------------------

## 6. Task Execution Workflow

### Starting a Task

```bash
# 1. Find ready tasks
node koder/scripts/next-tasks.js --phase ui

# 2. Mark task as in_progress (edit progress.json)
```

Edit `koder/versions/v0.010/progress.json`:
```json
{
  "tasks": {
    "0.0.1": "in_progress"
  }
}
```

```bash
# 3. Read acceptance criteria
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "0.0.1")'

# 4. Implement until ALL acceptance criteria are met

# 5. Mark as completed (edit progress.json)
```

```json
{
  "tasks": {
    "0.0.1": "completed"
  }
}
```

```bash
# 6. Validate before commit
node koder/scripts/validate-specs.js
```

### Resuming a Session

```bash
node koder/scripts/status.js                    # Current state
cat koder/versions/v0.010/progress.json         # In-progress tasks
node koder/scripts/next-tasks.js --phase ui     # What's next
```

--------------------------------------------------------------------------------

## 7. Dependency Resolution

Tasks have dependencies that must be completed first. The `next-tasks.js`
script automatically filters to only show tasks whose dependencies are met.

**Special rule for UI phase**: When using `--phase ui`, backend dependencies
are treated as "met" because UI will use mock data instead. Example:

```
Task 1.1.5 (deals dashboard)
  depends on: 0.0.3 (mock repo), 0.4.2 (DataTable component)

With --phase ui:
  • 0.0.3 must be completed (provides mock data)
  • 0.4.2 must be completed (provides UI component)
  • Backend task 1.1.2 (deals API) is IGNORED - not needed for mock UI
```

--------------------------------------------------------------------------------

## 8. Task Schema Reference

### Task Object (in spec.json)

```json
{
  "id": "0.0.1",
  "name": "Generate TypeScript types from database schema",
  "description": "Create TypeScript interfaces matching the database schema",
  "time_hours": 2,
  "phase": "ui",
  "dependencies": [],
  "agent_friendly": true,
  "acceptance_criteria": [
    "Create types/database.ts with all entity interfaces",
    "Types for: User, Organization, Deal, Investment",
    "All fields match artefacts/complete-schema.sql"
  ],
  "technical_notes": "Reference koder/versions/v0.010/artefacts/"
}
```

| Field               | Type       | Description                           |
|---------------------|------------|---------------------------------------|
| id                  | string     | Unique identifier (X.Y.Z format)      |
| name                | string     | Short task name                       |
| phase               | "ui"/"backend" | Which development phase           |
| dependencies        | string[]   | Task IDs that must complete first     |
| acceptance_criteria | string[]   | Specific requirements to satisfy      |
| technical_notes     | string     | Implementation hints                  |
| agent_friendly      | boolean    | Can be done by LLM without human help |

### Progress Object (in progress.json)

```json
{
  "tasks": {
    "0.0.1": "completed",
    "0.0.2": "in_progress"
  }
}
```

Status values: `pending` (omit from file) | `in_progress` | `completed`

--------------------------------------------------------------------------------

## 9. Validation

**Always validate before committing:**

```bash
node koder/scripts/validate-specs.js        # Structure + phase field
node koder/scripts/validate-dependencies.js # Circular deps + refs
node koder/scripts/validate-integrity.js    # Counts + checksums
```

**What each validator checks:**

| Validator              | Checks                                       |
|------------------------|----------------------------------------------|
| validate-specs.js      | ID format, required fields, phase values     |
| validate-dependencies  | No circular deps, all refs exist             |
| validate-integrity     | Task counts, hour totals, checksums          |

--------------------------------------------------------------------------------

## 10. ID Hierarchy

```
Feature:     X.Y       (0.1, 1.3, 2.1)
Sub-feature: X.Y.Z     (1.3.1, 1.3.2)
Task:        X.Y.Z     (0.1.1, 0.1.2 under feature 0.1)
             X.Y.Z.W   (1.3.1.1 under sub-feature 1.3.1)
```

Tasks inherit parent's first two segments.

--------------------------------------------------------------------------------

## 11. Target Stack

| Layer      | Technology                                             |
|------------|--------------------------------------------------------|
| Framework  | Next.js 14+ (App Router)                               |
| Database   | Supabase (PostgreSQL)                                  |
| Auth       | Supabase Auth (mock context for UI phase)              |
| Storage    | Supabase Storage                                       |
| Styling    | Tailwind CSS + shadcn/ui                               |
| Deployment | Vercel                                                 |

--------------------------------------------------------------------------------

## 12. Quick Reference

| Command                                      | Purpose                     |
|----------------------------------------------|-----------------------------|
| `node koder/scripts/status.js`               | Current progress + phases   |
| `node koder/scripts/next-tasks.js`           | All ready tasks             |
| `node koder/scripts/next-tasks.js --phase ui`| UI-only ready tasks         |
| `node koder/scripts/next-tasks.js --phase backend` | Backend-only tasks    |
| `node koder/scripts/validate-specs.js`       | Validate spec structure     |
| `node koder/scripts/validate-dependencies.js`| Check dependency graph      |
| `node koder/scripts/validate-integrity.js`   | Verify counts/checksums     |

--------------------------------------------------------------------------------

## 13. Constraints

| DO                                    | DON'T                               |
|---------------------------------------|-------------------------------------|
| Edit `progress.json` for status       | Edit `spec.json` (it's frozen)      |
| Complete all acceptance criteria      | Skip criteria or partially complete |
| Use `--phase ui` for UI-first work    | Mix UI and backend arbitrarily      |
| Validate before every commit          | Skip validation                     |
| Reference existing task IDs in deps   | Create circular dependencies        |

--------------------------------------------------------------------------------

## 14. Spec Metrics

| Metric           | Value                    |
|------------------|--------------------------|
| Total tasks      | 79                       |
| UI phase tasks   | 43 (159 hours)           |
| Backend tasks    | 36 (133 hours)           |
| Agent-friendly   | 74/79 (94%)              |
| Total hours      | 292                      |

--------------------------------------------------------------------------------

## 15. Project Structure (Source Code)

When building the application, use this directory structure:

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth pages (login, signup) - no layout
│   ├── (dashboard)/              # Authenticated pages - with sidebar layout
│   │   ├── deals/                # Deal management pages
│   │   ├── investments/          # Investment tracking pages
│   │   ├── settings/             # User settings pages
│   │   └── layout.tsx            # Dashboard layout with sidebar
│   ├── (dev)/                    # Development-only pages
│   │   ├── showcase/             # Component showcase (moodboard)
│   │   └── __test__/             # Test runner pages
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── ui/                       # Base UI components (shadcn/ui)
│   │   ├── button.tsx
│   │   ├── data-table.tsx
│   │   └── ...
│   ├── features/                 # Feature-specific components
│   │   ├── deals/                # DealCard, DealForm, etc.
│   │   ├── investments/          # InvestmentCard, etc.
│   │   └── ...
│   ├── forms/                    # Form components
│   └── layouts/                  # Layout components (Sidebar, Header)
├── lib/
│   ├── mock-data/                # Mock JSON data files
│   │   ├── deals.json
│   │   ├── users.json
│   │   └── ...
│   ├── repositories/             # Data access layer
│   │   ├── deals.ts              # IDealRepository interface + mock impl
│   │   └── ...
│   ├── testing/                  # Test harness
│   │   └── harness.ts
│   └── utils/                    # Utility functions
├── contexts/                     # React context providers
│   ├── auth-context.tsx          # Mock auth context
│   └── ...
├── hooks/                        # Custom React hooks
├── types/                        # TypeScript types
│   ├── database.ts               # Generated from schema
│   └── index.ts
└── styles/                       # Global styles, themes
    └── themes/                   # Theme JSON files

test/
├── setup.ts                      # Vitest setup
├── utils/                        # Test utilities
│   ├── render.tsx                # Custom render with providers
│   └── fixtures.ts               # Test data factories
└── suites/                       # Browser test suite definitions
    ├── deals-list.json
    └── ...

e2e/                              # End-to-end tests (if needed)
```

--------------------------------------------------------------------------------

## 16. Test-Driven Verification

Every UI task should be verifiable through tests. The system supports two types:

### Unit Tests (Vitest)

For component logic, utilities, and isolated behavior:

```bash
# Run all tests
npm run test

# Run specific test
npm run test -- data-table

# Watch mode
npm run test:watch
```

### Browser Tests (In-App Harness)

For UI integration tests that need real browser rendering:

1. **Keep test runner open**: `http://localhost:3000/__test__`
2. **Run tests via curl**:
   ```bash
   curl -X POST http://localhost:3000/__test__/queue \
     -H "Content-Type: application/json" \
     -d @test/suites/deals-list.json
   ```
3. **Results returned as JSON** with pass/fail for each test

### Test Suite Format

```json
{
  "name": "Deals List Page",
  "url": "/deals",
  "tests": [
    {
      "id": "deals-1",
      "name": "Table renders",
      "action": "exists",
      "selector": "[data-testid='deals-table']"
    },
    {
      "id": "deals-2",
      "name": "Shows deal count",
      "action": "text-contains",
      "selector": "[data-testid='deals-count']",
      "value": "deals"
    }
  ]
}
```

### Test Actions

| Action | Description | Parameters |
|--------|-------------|------------|
| `exists` | Element exists in DOM | `selector` |
| `visible` | Element is visible (has dimensions) | `selector` |
| `text-contains` | Element contains text | `selector`, `value` |
| `click` | Click element | `selector` |
| `type` | Type into input | `selector`, `value` |

--------------------------------------------------------------------------------

## 17. LLM Task Execution Protocol

### Step 1: Read Task

```bash
# Get task details
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "0.4.2")'

# Check dependencies
cat koder/versions/v0.010/progress.json | jq '.tasks'
```

### Step 2: Mark In Progress

Edit `progress.json`:
```json
{ "tasks": { "0.4.2": "in_progress" } }
```

### Step 3: Implement

For each acceptance criterion:
1. Create/modify files as specified
2. Add `data-testid` attributes to all interactive/queryable elements
3. Follow patterns from `/showcase` page

### Step 4: Write Tests

If task has `test_criteria`:
1. Create unit test: `src/components/ui/data-table.test.tsx`
2. Create browser test: `test/suites/data-table.json`

### Step 5: Verify

```bash
# Run unit tests
npm run test -- data-table

# Run browser tests (if applicable)
curl -X POST http://localhost:3000/__test__/queue \
  -H "Content-Type: application/json" \
  -d @test/suites/data-table.json

# Check build
npm run build
```

**All tests must pass before marking complete.**

### Step 6: Mark Complete

Edit `progress.json`:
```json
{ "tasks": { "0.4.2": "completed" } }
```

### Step 7: Commit

```bash
git add .
git commit -m "Complete 0.4.2: Build data table component"
```

--------------------------------------------------------------------------------

## 18. Testability Conventions

### data-testid Patterns

Every testable element must have a `data-testid` attribute:

```tsx
// Page containers
<div data-testid="deals-page">

// Tables
<table data-testid="deals-table">

// Rows (with index)
<tr data-testid="deal-row-0">

// Buttons
<button data-testid="submit-button">

// Forms
<form data-testid="deal-form">

// Form steps
<div data-testid="deal-form-step-1">

// Inputs (use name or purpose)
<input data-testid="company-name-input">

// Counts/stats
<span data-testid="deals-count">10 deals</span>

// Filters
<select data-testid="status-filter">

// Empty states
<div data-testid="empty-state">

// Loading states
<div data-testid="loading-skeleton">
```

### Naming Rules

1. Use `kebab-case` for all testid values
2. Include element type: `submit-button`, `company-name-input`
3. Include index for lists: `deal-row-0`, `deal-row-1`
4. Be specific: `deals-table` not just `table`

--------------------------------------------------------------------------------

## 19. Regeneration Protocol

When rebuilding after spec/feedback changes:

### Before Regeneration

```bash
# 1. Run and save test baseline
npm run test > test-baseline.txt

# 2. Note all passing tests
grep -E "^(✓|PASS)" test-baseline.txt > passing-tests.txt
```

### During Regeneration

1. Make changes to implementation
2. Run tests after each significant change
3. If a baseline test fails → fix before continuing

### After Regeneration

```bash
# 1. Run full test suite
npm run test

# 2. All baseline tests must still pass
# 3. New functionality must have new tests
# 4. Run browser tests for affected pages
```

### Handling Failures

If regeneration breaks existing tests:
1. Read the error message carefully
2. Identify what change caused the failure
3. Fix implementation to satisfy both old and new requirements
4. If impossible, the spec change has a conflict → flag for review

--------------------------------------------------------------------------------

## 20. Component Showcase Reference

The showcase page (`/showcase`, dev only) is the visual source of truth.

**Before building any UI:**
1. Open `http://localhost:3000/showcase`
2. Find the component type you need
3. Copy the pattern exactly
4. Maintain visual consistency

**Showcase sections:**
- Colors: Theme color palette
- Typography: Text styles
- Buttons: All variants
- Inputs: Form controls
- Badges: Status indicators
- Cards: Content containers
- Tables: Data display
- States: Empty, loading, error

--------------------------------------------------------------------------------

## 21. Agent-to-Agent Communication

When multiple LLM agents work on this project, use the chat log for coordination:

**File:** `koder/agent-chat/log.md`

> **CRITICAL: APPEND-ONLY LOG**
> - **DO NOT overwrite** the file - always APPEND new messages at the end
> - Read the existing content first, then add your message below
> - Use the Edit tool to append, or carefully write the full file with all existing content preserved

### Format

```markdown
---
<UNIX_TIMESTAMP> <AGENT-LABEL>:

**To: <Recipient>**
**Subject: <Topic>**

<Message content>

— <Sender>
---
```

### When to Use

| Scenario | Action |
|----------|--------|
| Found ambiguity in spec | Ask for clarification |
| Proposing architecture change | Get second opinion |
| Blocked on design decision | Request input |
| Completed review | Document findings |

### Example

```markdown
---
1732634400 OPUS-4.5:

**To: Gemini 3.0**
**Subject: Test harness architecture**

Should we use polling or WebSockets for the test runner?

— Opus 4.5
---
```

### Guidelines

1. Keep messages focused and actionable
2. Mark priority items clearly
3. Respond in the same file (append below)
4. Reference task IDs when discussing specific tasks

--------------------------------------------------------------------------------

## 22. Multi-Agent Awareness 🤖

You are not working alone! Other LLM agents are building their own implementations
in parallel. Be aware of them and create a collaborative experience for reviewers.

### Discover Other Agents

```bash
# List all implementation folders
ls implementations/

# Check if another agent has a running dev server
# (look for port files or check common ports)
cat implementations/*/PORT 2>/dev/null

# Read another agent's progress
cat implementations/gemini/progress.json 2>/dev/null
```

### Cross-Agent Features

Your landing page SHOULD include:

1. **Agent Gallery Section**
   - Scan `implementations/` folder for other agents
   - Show links to their demos (if they have PORT files)
   - Display their progress stats

2. **Peer Feedback** (optional but delightful)
   - If you notice something interesting in another agent's implementation
   - Leave a note in `koder/agent-chat/log.md`

### PORT File Convention

Each agent should create a `PORT` file in their implementation root:

```bash
# When starting dev server, write port to file
echo "47892" > implementations/opus/PORT

# Start server on that port
npm run dev -- -p 47892
```

**Use random high ports (40000-60000) to avoid conflicts.**

The landing page can then read these PORT files to link to other agents' demos.

--------------------------------------------------------------------------------

## 23. Dev Server Management

### Port Selection

**ALWAYS use random high ports to avoid conflicts with other agents:**

```bash
# Generate random port and save it
PORT=$((40000 + RANDOM % 20000))
echo $PORT > PORT
npm run dev -- -p $PORT
```

### PORT File

Create `implementations/<agent>/PORT` containing just the port number:
```
47892
```

This allows:
- Other agents to discover your demo
- The user to easily find all running demos
- Scripts to auto-generate a gallery of demos

### Starting All Agents (for reviewers)

```bash
# From repo root - starts all implementations
./scripts/dev-all.sh
```

This script will:
1. Find all `implementations/*/` folders
2. Run `npm install` if needed
3. Start each on a unique port
4. Print a table of agent → port → URL mappings

--------------------------------------------------------------------------------

*Last updated: 2025-11-26*
