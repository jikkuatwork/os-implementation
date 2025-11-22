# CLAUDE.md — Agent Instructions for OneSource

> **TL;DR**: Run `node koder/scripts/status.js` to see current state.
> Run `node koder/scripts/next-tasks.js --phase ui` to find work.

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
koder/
├── versions/
│   ├── index.json              # {"current": "v0.010", "versions": [...]}
│   └── v0.010/
│       ├── spec.json           # Features + tasks (FROZEN - never edit)
│       ├── progress.json       # Task status (MUTABLE - edit this)
│       └── artefacts/
│           └── complete-schema.sql  # Database schema for types
├── scripts/
│   ├── status.js               # Show progress + phase breakdown
│   ├── next-tasks.js           # Find ready tasks (--phase ui|backend)
│   ├── validate-specs.js       # Validate spec structure + phase field
│   ├── validate-dependencies.js # Check circular deps
│   └── validate-integrity.js   # Verify counts/checksums
└── plans/
    └── 02_ui-first-restructure.md  # Implementation rationale
```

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
| Total tasks      | 73                       |
| UI phase tasks   | 37 (144 hours)           |
| Backend tasks    | 36 (133 hours)           |
| Agent-friendly   | 68/73 (93%)              |
| Total hours      | 277                      |

--------------------------------------------------------------------------------

*Last updated: 2025-11-22*
