# Koder Bootstrap

This file provides bootstrap instructions for agents working on this project.

## Quick Start

1. Read `versions/index.json` to find the current version
2. Load current version's `spec.json` for features and tasks
3. Load current version's `progress.json` for completion status (empty = all pending)
4. Resume work on incomplete tasks
5. Update `progress.json` as you complete work

## Folders

| Folder | Purpose |
|--------|---------|
| `versions/` | Versioned specs, progress, and artefacts |
| `scripts/` | Validation and utility scripts |
| `dashboard/` | Web-based spec viewer |
| `docs/` | Protocol and reference documentation |
| `plans/` | Implementation plans |

## Version Structure

Each version folder contains:
- `spec.json` - Features and tasks for this version (frozen)
- `progress.json` - Task completion status (evolves)
- `artefacts/` - Related files (schema, diagrams, etc.)

## Progress Tracking

Update `progress.json` as work completes:

```json
{
  "tasks": {
    "0.1.1": "completed",
    "0.1.2": "in_progress",
    "0.1.3": "pending"
  }
}
```

Tasks not in progress.json default to `pending`.

## Validation

Run validation scripts before committing:

```bash
node koder/scripts/validate-specs.js
node koder/scripts/validate-dependencies.js
node koder/scripts/status.js
```

## Finding Next Tasks

```bash
node koder/scripts/next-tasks.js
```

Lists tasks ready to start (all dependencies satisfied).

## Dashboard

Serve the dashboard to view specs visually:

```bash
cd koder/dashboard
python3 -m http.server 8000
# Open http://localhost:8000
```
