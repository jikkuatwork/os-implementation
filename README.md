# OneSource

A deal flow and portfolio management platform for venture capital investors.

--------------------------------------------------------------------------------

## Quick Start

**For LLM agents**: See [CLAUDE.md](./CLAUDE.md) for detailed instructions.

```bash
# Check project status
node koder/scripts/status.js

# Find tasks to work on (UI-first development)
node koder/scripts/next-tasks.js --phase ui

# Read a specific task's requirements
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "0.0.1")'
```

--------------------------------------------------------------------------------

## What is OneSource?

OneSource helps VCs manage their investment workflow:

| Module              | Purpose                                        |
|---------------------|------------------------------------------------|
| Deal Flow Engine    | Collect, evaluate, and classify startup deals  |
| Investment Tracking | Record and manage portfolio investments        |
| Startup Dashboard   | Portfolio company metrics and reporting        |
| AI Classification   | Automated deal analysis and thesis matching    |

--------------------------------------------------------------------------------

## Project Structure

```
os-specs/
├── koder/                      # Specification system
│   ├── versions/
│   │   └── v0.010/
│   │       ├── spec.json       # Features & tasks (frozen)
│   │       ├── progress.json   # Task status (mutable)
│   │       └── artefacts/      # Schema, diagrams
│   ├── scripts/                # Validation & utilities
│   └── plans/                  # Implementation decisions
├── CLAUDE.md                   # Agent instructions
└── README.md                   # This file
```

--------------------------------------------------------------------------------

## Koder Spec System

This project uses a **spec-driven development** approach:

| File            | Purpose               | Mutability |
|-----------------|-----------------------|------------|
| `spec.json`     | What to build         | FROZEN     |
| `progress.json` | Status of work        | MUTABLE    |

**Key principle**: The spec defines tasks with acceptance criteria. Agents
implement tasks by satisfying all criteria, then mark tasks as completed.

--------------------------------------------------------------------------------

## Development Phases

The project follows a **UI-first approach**:

```
Phase 1: UI (37 tasks, 144h)     Phase 2: Backend (36 tasks, 133h)
─────────────────────────────    ──────────────────────────────────
• TypeScript types               • Supabase setup
• Mock data infrastructure       • Database migrations
• UI components                  • API routes
• Forms and layouts              • Authentication
• Stakeholder feedback           • File storage
```

**Why UI-first?**
- Get stakeholder feedback in weeks, not months
- Validate UX before building backend
- Lower cost of change (no DB migrations during iteration)

--------------------------------------------------------------------------------

## Technology Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Framework  | Next.js 14+ (App Router)            |
| Database   | Supabase (PostgreSQL)               |
| Auth       | Supabase Auth                       |
| Storage    | Supabase Storage                    |
| Styling    | Tailwind CSS + shadcn/ui            |
| Deployment | Vercel                              |

--------------------------------------------------------------------------------

## Spec Metrics

| Metric           | Value        |
|------------------|--------------|
| Total tasks      | 73           |
| UI phase         | 37 tasks     |
| Backend phase    | 36 tasks     |
| Agent-friendly   | 93%          |
| Total hours      | 277          |

--------------------------------------------------------------------------------

## Commands Reference

| Command                                      | Purpose                    |
|----------------------------------------------|----------------------------|
| `node koder/scripts/status.js`               | Project progress overview  |
| `node koder/scripts/next-tasks.js`           | Find ready tasks           |
| `node koder/scripts/next-tasks.js --phase ui`| UI tasks only              |
| `node koder/scripts/validate-specs.js`       | Validate spec structure    |
| `node koder/scripts/validate-dependencies.js`| Check dependency graph     |
| `node koder/scripts/validate-integrity.js`   | Verify counts/checksums    |

--------------------------------------------------------------------------------

## Documentation

| Document                              | Purpose                          |
|---------------------------------------|----------------------------------|
| [CLAUDE.md](./CLAUDE.md)              | LLM agent instructions           |
| [koder/plans/](./koder/plans/)        | Implementation decisions         |
| [spec.json](./koder/versions/v0.010/spec.json) | Full task specifications |

--------------------------------------------------------------------------------

## Contributing

1. Read [CLAUDE.md](./CLAUDE.md) for workflow details
2. Run `node koder/scripts/next-tasks.js --phase ui` to find work
3. Implement tasks against their acceptance criteria
4. Validate with `node koder/scripts/validate-specs.js`
5. Mark tasks complete in `progress.json`

--------------------------------------------------------------------------------

*Last updated: 2025-11-22*
