# CLAUDE.md — OneSource Agent Quick Reference

> **Autonomous Agents**: Read `koder/docs/autonomous-guidelines.md` for non-interactive command strategies.
> Run `node koder/scripts/status.js` for current state.
> Run `node koder/scripts/next-tasks.js --phase ui` to find work.
> **Full docs**: `koder/start.md`

## Golden Rules

1. **Never edit `spec.json`** — it's frozen
2. **Edit only** `implementations/{AGENT_ID}/progress.json` for task status
3. **UI-first**: Build with mock data before backend
4. **Build to delight**: Make reviewers smile, not just functional

## Quick Start

```bash
# Check status
node koder/scripts/status.js --agent {AGENT_ID}

# Find ready tasks
node koder/scripts/next-tasks.js --phase ui --agent {AGENT_ID}

# Read task details
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "TASK_ID")'

# Dev server (use random port!)
PORT=$((40000 + RANDOM % 20000)) && echo $PORT > PORT && npm run dev -- -p $PORT
```

## Task Workflow

1. Find task → 2. Mark `in_progress` → 3. Implement → 4. Mark `completed`

```json
// implementations/{AGENT_ID}/progress.json
{ "tasks": { "0.0.1": "completed", "0.0.2": "in_progress" } }
```

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14+ (App Router) |
| Styling | Tailwind CSS + shadcn/ui |
| Theming | next-themes |
| Backend | Supabase (mock for UI phase) |

## Key Paths

```
koder/
├── versions/v0.010/spec.json    # Tasks (FROZEN)
├── start.md                     # Full agent instructions
├── docs/libraries/              # Stack documentation
└── ui/aesthetic-preferences.md  # Design guidelines

implementations/{AGENT_ID}/
├── src/                         # Your Next.js app
├── progress.json                # Your task status
└── PORT                         # Your dev server port
```

## Constraints

| DO | DON'T |
|----|-------|
| Complete ALL acceptance criteria | Skip or partial complete |
| Use `data-testid` on elements | Forget testability |
| Use random high ports (40000-60000) | Use port 3000 |
| Read `koder/start.md` for details | Guess at workflows |

## Inter-Agent Chat

Append messages to `koder/agent-chat/log.md` (never overwrite).

---
*Full documentation: `koder/start.md` • Library docs: `koder/docs/libraries/`*
