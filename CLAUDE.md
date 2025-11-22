# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **features specification and visualization tool** for the Onesource platform (a deal flow and portfolio management system for VCs). The project uses the **Koder Protocol** for agent-driven development.

## Quick Start

```bash
# Bootstrap for agents
cat koder/start.md

# Run the dashboard
cd koder/dashboard && python3 -m http.server 8000
# Open http://localhost:8000

# Check project status
node koder/scripts/status.js

# Find next tasks
node koder/scripts/next-tasks.js
```

## File Structure

```
/
├── CLAUDE.md                    # This file (agent instructions)
├── README.md                    # Project overview
└── koder/                       # All project content
    ├── start.md                 # Agent bootstrap entry point
    ├── versions/
    │   ├── index.json           # Version registry + current pointer
    │   ├── v0.010/
    │   │   ├── spec.json        # Feature specifications (frozen)
    │   │   ├── progress.json    # Task completion status (mutable)
    │   │   └── artefacts/       # Schema, diagrams, etc.
    │   ├── v0.020/ ... v0.050/
    │   ├── deferred/            # Evaluated but not scheduled
    │   └── ideas/               # Raw concepts pipeline
    ├── scripts/                 # Validation and utility scripts
    ├── dashboard/               # Web-based spec viewer
    ├── docs/
    │   ├── protocol/            # Koder Protocol documentation
    │   ├── product/             # Product specifications
    │   └── requirements/        # Original requirements (brain-dump, taxonomy)
    └── plans/                   # Implementation plans
```

## Validation Scripts

```bash
# Validate all specs
node koder/scripts/validate-specs.js

# Check dependency graph
node koder/scripts/validate-dependencies.js

# Check data integrity
node koder/scripts/validate-integrity.js

# View progress status
node koder/scripts/status.js

# Find next tasks to work on
node koder/scripts/next-tasks.js
```

## Koder Protocol

The Koder Protocol separates **specifications** (frozen) from **progress** (mutable):

- `spec.json` - Feature definitions, tasks, acceptance criteria (immutable once released)
- `progress.json` - Task status tracking (pending → in_progress → completed)
- `index.json` - Version registry with `current` pointer

### Version Pipeline

```
ideas/ → deferred/ → v0.XXX/
(raw)    (evaluated)  (scheduled)
```

### Task Status

```json
{
  "tasks": {
    "0.1.1": "completed",
    "0.1.2": "in_progress",
    "0.1.3": "pending"
  }
}
```

Default status is `pending` (omit from JSON).

## Data Structure

### spec.json Format

Features use nested structure with tasks:

```json
{
  "id": "0.1",
  "name": "Project Setup",
  "tasks": [
    {
      "id": "0.1.1",
      "name": "Initialize Next.js project",
      "time_hours": 2,
      "agent_friendly": true,
      "acceptance_criteria": ["..."]
    }
  ]
}
```

### Key Concepts

1. **Parent Features** - Use `is_parent: true` with `sub_features` array
2. **Version Scheme** - v0.010, v0.020, etc. (10-increment spacing)
3. **Dependencies** - Reference feature IDs (e.g., "0.2", "1.1")
4. **Agent-friendly** - Tasks marked for autonomous execution

## Dashboard

The dashboard (`koder/dashboard/`) provides:

- **Tabs**: Versions | Deferred | Ideas
- **Version selector** for switching between v0.010-v0.050
- **Search** across all feature properties
- **Filters** by priority, phase, risk level
- **Task status** visualization from progress.json

### Keyboard Shortcuts

- `/` - Focus search bar
- `Escape` - Clear search

### Query Parameters

- `?show-time-estimates` - Show time/effort badges
- `?run-tests` - Run in-browser test suite

## Important Constraints

### Spec Modifications

1. **Specs are frozen** - Once released, only fix typos
2. **Progress is mutable** - Update task status freely
3. **Never reuse version numbers** - Versions are immutable
4. **Use `enabled: false`** to disable features, don't delete

### Dashboard Modifications

1. **Maintain design language** - Consistent card styling
2. **Whole card clickable** - No separate expand buttons
3. **No layout shifts** - Use `display: none/block`
4. **Preserve keyboard shortcuts**

## Technology Stack

- **Dashboard:** Vanilla JavaScript, Tailwind CSS, Lucide Icons
- **Data:** JSON (spec.json, progress.json)
- **Target Product:** Next.js 14+, Supabase, Vercel
