# CLAUDE.md

## Bootstrap

```bash
# 1. Get current state
node koder/scripts/status.js

# 2. Find next task
node koder/scripts/next-tasks.js

# 3. Read task details from spec
cat koder/versions/v0.010/spec.json | jq '.feature_categories.foundation.features[0]'
```

## Core Mental Model

```
SPEC (frozen)     →  WHAT to build
PROGRESS (mutable) →  STATUS of work
```

**Golden Rule:** Never edit `spec.json`. Only edit `progress.json`.

## File Locations

```
koder/
├── versions/
│   ├── index.json           ← {"current": "v0.010", "versions": [...]}
│   ├── v0.010/
│   │   ├── spec.json        ← Features + tasks + acceptance criteria (FROZEN)
│   │   ├── progress.json    ← Task status tracking (MUTABLE)
│   │   └── artefacts/       ← Schema, diagrams, outputs
│   ├── deferred/            ← Evaluated, not scheduled
│   └── ideas/               ← Raw concepts
├── scripts/                 ← Validation + utilities
└── dashboard/               ← Web viewer
```

## Operations

### 1. Update Task Status

Edit `koder/versions/v0.010/progress.json`:

```json
{
  "tasks": {
    "0.1.1": "in_progress"
  }
}
```

Status values: `pending` (default, omit) | `in_progress` | `completed`

### 2. Find Task Spec

Task specs live in `spec.json` under features:

```json
{
  "id": "0.1.1",
  "name": "Initialize Next.js 14 project",
  "time_hours": 2,
  "agent_friendly": true,
  "acceptance_criteria": [
    "Next.js 14+ project created",
    "TypeScript configured with strict mode",
    "App Router enabled"
  ],
  "technical_notes": "Use npx create-next-app@latest"
}
```

**Implement against `acceptance_criteria`**. Each criterion = a requirement to satisfy.

### 3. Add an Idea

Edit `koder/versions/ideas/spec.json`:

```json
{
  "items": [
    {
      "id": "idea-001",
      "name": "AI-powered deal scoring",
      "description": "Use LLM to score deals based on thesis fit",
      "source": "user-request",
      "added": "2025-11-22"
    }
  ]
}
```

### 4. Disable a Feature (Don't Delete)

In `spec.json`, add `"enabled": false`:

```json
{
  "id": "1.5",
  "name": "Feature to disable",
  "enabled": false
}
```

## ID Hierarchy

```
Feature:     X.Y       (0.1, 1.3, 2.1)
Sub-feature: X.Y.Z     (1.3.1, 1.3.2)
Task:        X.Y.Z     (0.1.1, 0.1.2 under feature 0.1)
             X.Y.Z.W   (1.3.1.1 under sub-feature 1.3.1)
```

Tasks inherit parent's first two segments: Feature `0.1` → Tasks `0.1.1`, `0.1.2`, etc.

## Validation

Run before committing:

```bash
node koder/scripts/validate-specs.js        # ID format, required fields
node koder/scripts/validate-dependencies.js # Circular deps, missing refs
node koder/scripts/validate-integrity.js    # Counts, checksums
```

## Phase-Based Development

Tasks are tagged with `phase: "ui"` or `phase: "backend"`:

- **UI phase**: Can be built with mock data (forms, components, layouts)
- **Backend phase**: Requires Supabase (APIs, auth, database, storage)

### UI-First Workflow

Build all UI first with mock data, get stakeholder feedback, then integrate backend:

```bash
# 1. See phase breakdown
node koder/scripts/status.js

# 2. Work on UI tasks only
node koder/scripts/next-tasks.js --phase ui

# 3. When UI complete, switch to backend
node koder/scripts/next-tasks.js --phase backend
```

### Why UI-First?

- Faster stakeholder feedback (2-3 weeks vs 8+ weeks)
- Validate UX before backend work
- Lower cost of change (no DB migrations)
- Mock data acts as API contract

## Workflow: Implement a Task

```bash
# 1. Check what's ready (optionally filter by phase)
node koder/scripts/next-tasks.js
node koder/scripts/next-tasks.js --phase ui

# 2. Mark as in_progress (edit progress.json)
# {"tasks": {"0.1.1": "in_progress"}}

# 3. Read acceptance criteria from spec.json

# 4. Implement until all criteria met

# 5. Mark as completed (edit progress.json)
# {"tasks": {"0.1.1": "completed"}}

# 6. Validate
node koder/scripts/validate-specs.js
```

## Workflow: Resume Session

```bash
# What's the current state?
node koder/scripts/status.js

# Any tasks in_progress?
cat koder/versions/v0.010/progress.json

# What's next?
node koder/scripts/next-tasks.js
```

## Constraints

| DO | DON'T |
|----|-------|
| Edit `progress.json` for status | Edit `spec.json` (frozen) |
| Use `enabled: false` to disable | Delete features/tasks |
| Reference existing IDs in deps | Create circular dependencies |
| Follow ID hierarchy | Reuse version numbers |
| Validate before commit | Skip validation |

## Data Schemas

### spec.json (Top Level)

```json
{
  "version": "v0.010",
  "label": "Core Deal Flow",
  "estimated_hours": 266,
  "feature_categories": {
    "foundation": {
      "name": "Foundation",
      "features": [...]
    }
  }
}
```

### Feature

```json
{
  "id": "0.1",
  "name": "Project Setup",
  "description": "...",
  "evaluation": {
    "business_priority": "Critical",
    "complexity": "Low",
    "risk_level": "Low"
  },
  "dependencies": [],
  "tasks": [...]
}
```

### Task

```json
{
  "id": "0.1.1",
  "name": "Initialize Next.js project",
  "description": "...",
  "time_hours": 2,
  "phase": "ui",
  "agent_friendly": true,
  "acceptance_criteria": ["..."],
  "technical_notes": "..."
}
```

Phase values: `ui` (mock data OK) | `backend` (needs Supabase)

### progress.json

```json
{
  "tasks": {
    "0.1.1": "completed",
    "0.1.2": "in_progress"
  }
}
```

Omit pending tasks (default state).

## Quick Reference

| Command | Purpose |
|---------|---------|
| `node koder/scripts/status.js` | Current progress + phase breakdown |
| `node koder/scripts/next-tasks.js` | Find ready tasks (all phases) |
| `node koder/scripts/next-tasks.js --phase ui` | Find ready UI tasks only |
| `node koder/scripts/next-tasks.js --phase backend` | Find ready backend tasks only |
| `node koder/scripts/validate-specs.js` | Validate spec structure |
| `node koder/scripts/validate-dependencies.js` | Check dependency graph |
| `node koder/scripts/validate-integrity.js` | Verify counts/checksums |

## Target Stack (for implementation)

- **Framework:** Next.js 14+ (App Router)
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Deployment:** Vercel
- **Styling:** Tailwind CSS
