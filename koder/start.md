# OneSource Agent Bootstrap

> **TL;DR**: Get agent ID → Complete foundation milestone → Stop at showcase for review.

---

## 0. AGENT ID (Required First)

**Check if user provided an agent ID in their message** (e.g., "agent_id=opus" or "use opus").

| Scenario | Action |
|----------|--------|
| User provided ID | Use it (e.g., `opus`, `gemini`, `claude`) |
| No ID provided | Generate random: `agent_` + 7 random lowercase alphanumeric chars (e.g., `agent_3ngddju`) |

**Once you have your agent ID, set up immediately:**
```bash
# Create working directory
mkdir -p implementations/{AGENT_ID}

# Create progress file (if missing)
test -f koder/versions/v0.010/progress-{AGENT_ID}.json || \
  cp koder/versions/v0.010/progress.json koder/versions/v0.010/progress-{AGENT_ID}.json
```

**Use your agent ID throughout:**
- **Working directory:** `implementations/{AGENT_ID}/`
- **Progress file:** `koder/versions/v0.010/progress-{AGENT_ID}.json`
- **Scripts:** `--agent {AGENT_ID}`

---

## 1. YOUR GOAL: Foundation Milestone

**Complete these 7 tasks in order, then STOP for review:**

| Order | Task | Name | Hours | Creates |
|-------|------|------|-------|---------|
| 1 | 0.1.1 | Initialize Next.js 14 | 2h | Project structure |
| 2 | 0.1.2 | Tailwind + shadcn/ui + next-themes | 3h | Styling system |
| 3 | 0.0.1 | Define TypeScript types | 2h | `src/types/database.ts` |
| 4 | 0.0.2 | Create mock data JSON | 3h | `src/lib/mock-data/` |
| 5 | 0.0.3 | Mock data repository layer | 4h | `src/lib/repositories/` |
| 6 | 0.0.4 | Mock auth context | 2h | `src/contexts/auth.tsx` |
| 7 | 0.4.0 | Component showcase page | 4h | `/showcase` route |

**Total: 20 hours of work**

**After completing 0.4.0 (showcase): STOP and wait for user review.**

The showcase page at `http://localhost:3000/showcase` is the checkpoint where the user will review your implementation before you continue.

---

## 2. AUTONOMOUS MODE NOTES

### Non-Interactive Commands

Some commands prompt for input. Use these flags to run autonomously:

**Task 0.1.1 - Next.js initialization:**
```bash
cd implementations/{AGENT_ID}
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm \
  --yes
```
The `--yes` flag accepts all defaults and skips prompts.

**Task 0.1.2 - shadcn/ui + next-themes initialization:**
```bash
# Initialize shadcn/ui
npx shadcn@latest init -y
npx shadcn@latest add button card input label badge skeleton -y

# Install next-themes for dark mode
npm install next-themes
```
The `-y` flag skips confirmation prompts.

### Reading Task Details (No jq)

If `jq` is not installed, use node:
```bash
node -e "
const spec = require('./koder/versions/v0.010/spec.json');
const find = (o, id) => {
  if (o?.id === id) return o;
  for (const v of Object.values(o || {}))
    if (typeof v === 'object') { const r = find(v, id); if (r) return r; }
  return null;
};
console.log(JSON.stringify(find(spec, 'TASK_ID'), null, 2));
"
```

---

## 3. EXECUTE NOW

**Do these immediately:**

1. **Set up your environment** (from Section 0)

2. **Check your status:**
   ```bash
   node koder/scripts/status.js --agent {AGENT_ID}
   ```

3. **Read essential files** (in order):
   - `CLAUDE.md` - Agent instructions and workflow
   - `koder/ui/aesthetic-preferences.md` - UI patterns (before any UI work)

4. **Start implementing** the foundation milestone tasks (Section 1)

---

## 4. What You're Building

**OneSource** is a VC deal flow platform. You're implementing a spec-driven UI-first approach:
- Build all UI with mock data first (43 tasks, 159 hours)
- Backend integration comes later (36 tasks, 133 hours)
- The UI IS the clickable prototype - production quality from day one

---

## 5. Essential Files Reference

| File | Purpose | When to Read |
|------|---------|--------------|
| `CLAUDE.md` | Complete agent instructions, workflow, conventions | **Immediately** |
| `koder/ui/aesthetic-preferences.md` | UI patterns, component usage, spacing, typography | **Before UI work** |
| `koder/versions/v0.010/spec.json` | All features and tasks with acceptance criteria | Per-task lookup |
| `koder/versions/v0.010/artefacts/complete-schema.sql` | Database schema for TypeScript types | Task 0.0.1 only |
| `koder/versions/v0.010/progress-{AGENT_ID}.json` | Your task completion tracking | Update after each task |

---

## 6. Task Execution Workflow

### Step 1: Pick Next Task
Follow the order in Section 1 (Foundation Milestone).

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

### Step 4: Implement
- Work in `implementations/{AGENT_ID}/`
- Follow patterns in `koder/ui/aesthetic-preferences.md`
- Use `data-testid` attributes on all interactive elements

### Step 5: Mark Complete
```json
{
  "tasks": {
    "0.1.1": "completed"
  }
}
```

### Step 6: Continue or Stop
- If more tasks remain in foundation milestone → Continue to next task
- If 0.4.0 (showcase) is complete → **STOP for user review**

---

## 7. Key Conventions

### File Paths (inside implementations/{AGENT_ID}/)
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

## 8. Do NOT Do

- **Never edit `spec.json`** - It's frozen. Only edit `progress-{AGENT_ID}.json`.
- **Never skip acceptance criteria** - All must be met.
- **Never create backend tasks during UI phase** - Use mock data.
- **Never add features not in spec** - Stay focused.
- **Never continue past showcase (0.4.0)** - Stop for review.

---

## 9. Reference Documents

| Document | Use When |
|----------|----------|
| `koder/plans/03_testing-infrastructure.md` | Implementing test harness (0.8.x tasks) |
| `koder/versions/v0.010/artefacts/complete-schema.sql` | Generating TypeScript types |
| `koder/docs/taxonomy.json` | Building industry/sector selectors |

---

## 10. Quick Commands Reference

```bash
# See project status
node koder/scripts/status.js --agent {AGENT_ID}

# Find tasks ready to implement
node koder/scripts/next-tasks.js --phase ui --agent {AGENT_ID}

# Validate before committing
node koder/scripts/validate-all.js

# Run dev server (after 0.1.1 complete)
cd implementations/{AGENT_ID} && npm run dev
```

---

*Foundation milestone → Showcase → Review → Continue. Trust the spec.*
