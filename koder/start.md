# OneSource Agent Bootstrap

> **TL;DR**: Ask user for agent ID, then implement tasks in your folder.

---

## 0. STOP — ASK FOR AGENT ID FIRST

**Before doing anything else, ask the user:**

> "What agent ID should I use for this session? (e.g., opus, gemini, claude, gpt)"

**WAIT for the user's response.** Do not proceed until you have an agent ID.

Once assigned, use your agent ID throughout:
- **Working directory:** `implementations/{AGENT_ID}/`
- **Progress file:** `koder/versions/v0.010/progress-{AGENT_ID}.json`
- **Scripts:** `--agent {AGENT_ID}`

**Setup after receiving ID:**
1. Create folder: `mkdir -p implementations/{AGENT_ID}`
2. Create progress file (if missing):
   ```bash
   cp koder/versions/v0.010/progress.json koder/versions/v0.010/progress-{AGENT_ID}.json
   ```

---

## 1. EXECUTE NOW

**Do these immediately (replace `{AGENT_ID}` with your ID):**

1. **Check your status:**
   ```bash
   node koder/scripts/status.js --agent {AGENT_ID}
   ```

2. **Find available tasks:**
   ```bash
   node koder/scripts/next-tasks.js --phase ui --agent {AGENT_ID}
   ```

3. **Read essential files** (in order):
   - `CLAUDE.md` - Agent instructions and workflow
   - `koder/ui/aesthetic-preferences.md` - UI patterns (before any UI work)
   - `koder/MULTI_MODEL_DEV.md` - Parallel development protocol

4. **Implement tasks** in `implementations/{AGENT_ID}/`

---

## 2. What You're Building

**OneSource** is a VC deal flow platform. You're implementing a spec-driven UI-first approach:
- Build all UI with mock data first (43 tasks, 159 hours)
- Backend integration comes later (36 tasks, 133 hours)
- The UI IS the clickable prototype - production quality from day one

---

## 3. Essential Files Reference

| File | Purpose | When to Read |
|------|---------|--------------|
| `CLAUDE.md` | Complete agent instructions, workflow, conventions | **Immediately** |
| `koder/ui/aesthetic-preferences.md` | UI patterns, component usage, spacing, typography | **Before UI work** |
| `koder/versions/v0.010/spec.json` | All features and tasks with acceptance criteria | Per-task lookup |
| `koder/versions/v0.010/artefacts/complete-schema.sql` | Database schema for TypeScript types | Task 0.0.1 only |
| `koder/versions/v0.010/progress-{AGENT_ID}.json` | Your task completion tracking | Update after each task |

---

## 4. Quick Start Commands

```bash
# See project status (replace {AGENT_ID} with your ID)
node koder/scripts/status.js --agent {AGENT_ID}

# Find tasks ready to implement (UI phase)
node koder/scripts/next-tasks.js --phase ui --agent {AGENT_ID}

# Get details for a specific task
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "0.1.1")'

# Validate before committing
node koder/scripts/validate-all.js
```

---

## 5. Task Execution Workflow

### Step 1: Pick a Task
```bash
node koder/scripts/next-tasks.js --phase ui --agent {AGENT_ID}
```
Choose a task marked with 🤖 (agent-friendly).

### Step 2: Mark In Progress
Edit `koder/versions/v0.010/progress-{AGENT_ID}.json`:
```json
{
  "tasks": {
    "0.1.1": "in_progress"
  }
}
```

### Step 3: Read Acceptance Criteria
Every task has explicit acceptance criteria. **ALL criteria must be met.**

```bash
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "TASK_ID")'
```

### Step 4: Implement
- Follow patterns in `koder/ui/aesthetic-preferences.md`
- Use `data-testid` attributes on all interactive elements
- Reference existing code for patterns

### Step 5: Mark Complete
```json
{
  "tasks": {
    "0.1.1": "completed"
  }
}
```

### Step 6: Validate
```bash
node koder/scripts/validate-all.js
```

---

## 6. Current State

Run this to see exactly where things stand:
```bash
node koder/scripts/status.js --agent {AGENT_ID}
```

**Starting tasks** (no dependencies, ready now):
- `0.0.1` - Define TypeScript types (2h) - creates `src/types/database.ts`
- `0.1.1` - Initialize Next.js project (2h) - creates project structure

**Recommended first task**: `0.1.1` (Initialize Next.js) - everything else depends on this.

---

## 7. Key Conventions

### File Paths
```
src/app/(dashboard)/       # Authenticated pages
src/app/(auth)/           # Login, signup, etc.
src/app/(dev)/            # Development-only pages (showcase, test runner)
src/components/ui/        # shadcn/ui components
src/components/forms/     # Form components
src/lib/                  # Utilities, repositories
src/types/                # TypeScript types
```

### Testability
Every interactive element needs `data-testid`:
```tsx
<Button data-testid="submit-deal-btn">Submit</Button>
<Input data-testid="company-name-input" />
<div data-testid="deals-table">...</div>
```

### UI Patterns
- **No page scroll** - Only content panels scroll
- **Full viewport** - `h-screen w-screen overflow-hidden`
- **shadcn/ui** - Use existing components, match their patterns
- **Tailwind** - Follow spacing system in aesthetic-preferences.md

---

## 8. Testing (Feature 0.8)

Once implemented, tests run via curl:
```bash
# Start dev server
npm run dev

# Keep test runner tab open
# http://localhost:3000/__test__

# Run a test suite
curl -X POST http://localhost:3000/__test__/queue \
  -H "Content-Type: application/json" \
  -d @test/suites/showcase.json
```

Tasks with `test_criteria` field have automated verification.

---

## 9. Do NOT Do

- **Never edit `spec.json`** - It's frozen. Only edit `progress.json`.
- **Never skip acceptance criteria** - All must be met.
- **Never create backend tasks during UI phase** - Use mock data.
- **Never add features not in spec** - Stay focused.

---

## 10. Reference Documents

| Document | Use When |
|----------|----------|
| `koder/plans/03_testing-infrastructure.md` | Implementing test harness (0.8.x tasks) |
| `koder/versions/v0.010/artefacts/complete-schema.sql` | Generating TypeScript types |
| `koder/docs/taxonomy.json` | Building industry/sector selectors |
| `koder/analysis/opus-4.5-spec-redesign.md` | Understanding test infrastructure design |

---

## 11. Immediate Next Steps

1. **Read** `CLAUDE.md` for full agent instructions
2. **Run** `node koder/scripts/next-tasks.js --phase ui`
3. **Pick** task `0.1.1` (Initialize Next.js) or `0.0.1` (TypeScript types)
4. **Implement** following acceptance criteria exactly
5. **Update** `progress.json` to mark complete
6. **Repeat**

---

*Start building. The spec is bulletproof. Trust it.*
