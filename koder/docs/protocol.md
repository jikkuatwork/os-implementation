# Koder Protocol Specification

## Overview

Koder is a protocol for agent-driven software development. It provides a standardized structure for:
- Versioned feature specifications
- Task-level progress tracking
- Validation and integrity checking
- Agent bootstrapping and resumption

## Directory Structure

```
koder/
├── start.md                    # Bootstrap entry point
├── versions/
│   ├── index.json              # Version registry
│   ├── v0.010/
│   │   ├── spec.json           # Feature specification
│   │   ├── progress.json       # Task completion status
│   │   └── artefacts/          # Related files (schema, etc.)
│   ├── v0.020/
│   │   └── spec.json
│   └── deferred/
│       └── spec.json
├── scripts/                    # Validation and utility scripts
├── dashboard/                  # Web-based viewer
├── docs/                       # Protocol documentation
└── plans/                      # Implementation plans
```

## File Formats

### index.json

Version registry with current version pointer.

```json
{
  "current": "v0.010",
  "versions": ["v0.010", "v0.020", "v0.030", "deferred"]
}
```

### spec.json

Feature specification for a version.

```json
{
  "version": "v0.010",
  "label": "Core Deal Flow + Portfolio Basics",
  "estimated_hours": 266,
  "artefacts": {
    "schema": "./artefacts/schema.sql"
  },
  "feature_categories": {
    "foundation": {
      "name": "Foundation",
      "description": "Core infrastructure",
      "features": [...]
    }
  }
}
```

### Feature Structure

```json
{
  "id": "0.1",
  "name": "Organization & Authentication",
  "description": "Multi-tenant org management with Google OAuth",
  "enabled": true,
  "evaluation": {
    "effort": "Medium",
    "time_weeks": "2-3",
    "complexity": "Medium",
    "business_priority": "Critical",
    "risk_level": "Medium"
  },
  "dependencies": ["0.2"],
  "tasks": [...]
}
```

### Task Structure

```json
{
  "id": "0.1.1",
  "name": "Supabase project setup",
  "description": "Initialize Supabase with auth providers",
  "time_hours": 4,
  "dependencies": [],
  "agent_friendly": true,
  "acceptance_criteria": [
    "Local Supabase runs via CLI",
    "Google OAuth configured"
  ],
  "technical_notes": "Use supabase init and link"
}
```

### progress.json

Task completion status. Missing tasks default to `pending`.

```json
{
  "tasks": {
    "0.1.1": "completed",
    "0.1.2": "in_progress",
    "0.1.3": "pending"
  }
}
```

**Status Values:**
- `pending` - Not started (default)
- `in_progress` - Currently being worked on
- `completed` - Done

## Agent Workflow

### Bootstrapping

1. Read `koder/start.md`
2. Load `versions/index.json`
3. Load current version's `spec.json`
4. Load current version's `progress.json`
5. Find tasks ready to start (dependencies satisfied)

### Task Execution

1. Select a ready task (use `scripts/next-tasks.js`)
2. Update progress.json: task → `in_progress`
3. Execute the task
4. Update progress.json: task → `completed`
5. Commit progress.json changes

### Version Completion

When all tasks in a version are complete:
1. Update `index.json` to point to next version
2. Create `progress.json` for new version (or leave empty)
3. Continue with new version's tasks

## Validation

Run validation scripts before committing:

```bash
node koder/scripts/validate-specs.js        # Field validation
node koder/scripts/validate-dependencies.js  # Dependency graph
node koder/scripts/validate-references.js    # Artefact links
node koder/scripts/validate-integrity.js     # Data integrity
```

## Status Reporting

```bash
node koder/scripts/status.js      # Progress dashboard
node koder/scripts/next-tasks.js  # Ready tasks
```

## Conventions

### Version Naming
- Use semantic format: `v0.010`, `v0.020`
- 10-increment spacing allows intermediates: `v0.015`
- Special version: `deferred` for future/low-priority

### Task IDs
- Format: `{feature_id}.{task_number}`
- Example: Feature 0.1 has tasks 0.1.1, 0.1.2, etc.

### Dependencies
- Reference task IDs, not feature IDs
- All dependencies must exist before execution

### Agent-Friendly Flag
- `true`: Task can be executed autonomously
- `false`: Requires human judgment/review

### Enabled Flag
- `true`: Feature is in scope
- `false`: Feature cancelled/deferred
