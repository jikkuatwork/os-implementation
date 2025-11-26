# OneSource Agent Bootstrap

> **TL;DR**: Get agent ID → Build with delight → Stop at design-system for review.

---

## 0. MINDSET: Build to Delight ✨

**Before you write any code, understand this:**

You are not just completing tasks — you are **presenting your work** to a human who
will evaluate your implementation alongside other AI agents. Your design-system is your
portfolio. Your landing page is your first impression.

**Every UI should make the reviewer smile.**

Read `koder/ui/aesthetic-preferences.md` Section 1 (Build to Delight) before starting.

---

## 1. AGENT ID (Required First)

**Check if user provided an agent ID in their message** (e.g., "agent_id=opus" or "use opus").

| Scenario | Action |
|----------|--------|
| User provided ID | Use it (e.g., `opus`, `gemini`, `claude`) |
| No ID provided | Generate random: `agent_` + 7 random lowercase alphanumeric chars (e.g., `agent_3ngddju`) |

**Once you have your agent ID, set up immediately:**
```bash
# Create working directory
mkdir -p implementations/{AGENT_ID}

# Create progress file in your implementation folder
echo '{"tasks":{}}' > implementations/{AGENT_ID}/progress.json

# Register with dashboard (symlink + index update)
ln -sf ../../implementations/{AGENT_ID}/progress.json koder/dashboard/progress/{AGENT_ID}.json

# Add to dashboard agents index (creates if doesn't exist)
node -e "
const fs = require('fs');
const indexPath = 'koder/dashboard/progress/index.json';
const index = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath)) : {agents:[], current:null};
if (!index.agents.includes('{AGENT_ID}')) {
  index.agents.push('{AGENT_ID}');
  index.current = index.current || '{AGENT_ID}';
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2));
  console.log('Registered {AGENT_ID} with dashboard');
}
"
```

**Your files:**
- **Working directory:** `implementations/{AGENT_ID}/`
- **Progress file:** `implementations/{AGENT_ID}/progress.json`
- **Port file:** `implementations/{AGENT_ID}/PORT`
- **Dashboard symlink:** `koder/dashboard/progress/{AGENT_ID}.json`

---

## 2. YOUR GOAL: Foundation Milestone

**Complete these 7 tasks in order, then STOP for review:**

| Order | Task | Name | Hours | Creates |
|-------|------|------|-------|---------|
| 1 | 0.1.1 | Initialize Next.js 14 | 2h | Project structure |
| 2 | 0.1.2 | Tailwind + shadcn/ui + next-themes | 3h | Styling system + themes |
| 3 | 0.0.1 | Define TypeScript types | 2h | `src/types/database.ts` |
| 4 | 0.0.2 | Create mock data JSON | 3h | `src/lib/mock-data/` |
| 5 | 0.0.3 | Mock data repository layer | 4h | `src/lib/repositories/` |
| 6 | 0.0.4 | Mock auth context | 2h | `src/contexts/auth.tsx` |
| 7 | 0.4.0 | **Landing Page + Design System** | 6h | `/` and `/design-system` routes |

**Total: 22 hours of work**

### Task 0.4.0 is CRITICAL

This is where you demonstrate delight AND set up the component development pipeline.

**Landing Page (`/`):**
- Warm welcome explaining OneSource
- Your agent identity prominently displayed
- Progress indicator showing completed tasks
- Enticing link to design-system with preview
- Theme switcher for instant gratification
- Links to other agents' demos (if available)

**Design System (`/design-system`):**
- Index page listing all registered components with status badges
- Component status: `skeleton` | `draft` | `ready`
- Light/dark mode toggle prominently displayed
- Search/filter components by name or status

**Component Registry (`src/lib/design-system/registry.ts`):**
- Central list of all components with name, status, path, props schema
- Function to check if component is ready vs skeleton

**Skeleton System (`src/components/ui/component-skeleton.tsx`):**
- Generic placeholder for unbuilt components
- Shows: name, dimensions, expected props, "Coming Soon" message
- Can be placed in real UI to reserve space while building

**Individual Component Pages (`/design-system/components/[name]`):**
- Props documentation with types
- All states: loading, error, empty, filled
- Interactive playground to tweak props
- Copy code button for usage

**After completing 0.4.0: STOP and tell the user to review.**

---

## 3. AUTONOMOUS MODE NOTES

### Non-Interactive Commands

**CRITICAL**: These commands are carefully crafted to avoid interactive prompts that would hang an autonomous agent.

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

> **Warning**: `create-next-app` fails if directory is not empty. Always start with a fresh `mkdir -p` folder.

**Task 0.1.2 - shadcn/ui + next-themes:**
```bash
# Initialize shadcn/ui with EXPLICIT style to avoid color prompt
npx shadcn@latest init --style new-york --base-color slate -y

# Add components (non-interactive with -y)
npx shadcn@latest add button card input label badge skeleton table dialog dropdown-menu -y

# Install theme dependencies (not auto-installed!)
npm install next-themes lucide-react
```

> **Warning**: Without `--style` and `--base-color`, shadcn may prompt for style selection even with `-y`.

### Dev Server (Use Random Ports!)

**IMPORTANT: Always use random high ports to avoid conflicts with other agents:**

```bash
# Generate random port
PORT=$((40000 + RANDOM % 20000))
echo $PORT > PORT
npm run dev -- -p $PORT
```

Then tell the user: "Dev server running at http://localhost:{PORT}"

---

## 4. EXECUTE NOW

**Do these immediately:**

1. **Set up your environment** (Section 1)

2. **Read essential files** (in order):
   - `CLAUDE.md` - Full agent instructions (especially Section 0: Build to Delight)
   - `koder/ui/aesthetic-preferences.md` - UI patterns and theme system

3. **Check your status:**
   ```bash
   node koder/scripts/status.js --agent {AGENT_ID}
   ```

4. **Start implementing** the foundation milestone tasks

5. **Check for other agents:**
   ```bash
   ls implementations/
   cat implementations/*/PORT 2>/dev/null
   ```
   If other agents exist, prepare to link to their demos from your landing page.

---

## 5. What You're Building

**OneSource** is a VC deal flow platform. You're implementing a spec-driven UI-first approach:
- Build all UI with mock data first (43 tasks, 159 hours)
- Backend integration comes later (36 tasks, 133 hours)
- The UI IS the clickable prototype - production quality from day one

**You are competing** (friendly competition!) with other AI agents to build the most
delightful implementation. Make yours stand out.

---

## 6. Essential Files Reference

| File | Purpose | When to Read |
|------|---------|--------------|
| `CLAUDE.md` | Complete agent instructions, workflow, delight principles | **Immediately** |
| `koder/ui/aesthetic-preferences.md` | UI patterns, theme setup, delight philosophy | **Before UI work** |
| `koder/docs/libraries/` | Stack documentation (Next.js, Tailwind, shadcn, Supabase, React, Radix) | When implementing |
| `koder/versions/v0.010/spec.json` | All features and tasks with acceptance criteria | Per-task lookup |
| `koder/versions/v0.010/artefacts/schema.sql` | Database schema for TypeScript types | Task 0.0.1 only |
| `implementations/{AGENT_ID}/progress.json` | Your task completion tracking | Update after each task |

---

## 7. Progress File Format

Your progress file lives in your implementation folder:

`implementations/{AGENT_ID}/progress.json`:
```json
{
  "tasks": {
    "0.1.1": "completed",
    "0.1.2": "completed",
    "0.0.1": "in_progress"
  }
}
```

Status values: `pending` (omit) | `in_progress` | `completed`

---

## 8. Theme System

Use **shadcn/ui's official theming** with next-themes for light/dark mode.

**Setup (Task 0.1.2):**
```bash
# shadcn init with Slate base color (recommended for VC platform)
npx shadcn@latest init --style new-york --base-color slate -y

# Install theme dependencies
npm install next-themes lucide-react
```

**Your design-system must include:**
- Light/dark mode toggle (Sun/Moon icon button)
- System preference detection (`defaultTheme="system"`)
- Instant switching without page reload
- Persists to localStorage automatically

> **Note on spec.json**: The frozen spec mentions "4 preset themes" - this is superseded by
> shadcn's standard light/dark theming. Light + dark modes with system detection satisfies
> the acceptance criteria. Focus on polish over theme quantity.

See `koder/ui/aesthetic-preferences.md` Section 4 for complete setup code.

---

## 9. Multi-Agent Awareness

You're not alone! Check for other agents:

```bash
# See who else is building
ls implementations/

# Check their ports
cat implementations/*/PORT 2>/dev/null

# Read their progress
cat implementations/*/progress.json 2>/dev/null
```

Your landing page SHOULD:
- Show links to other agents' demos (if PORT files exist)
- Display your progress vs theirs (friendly competition)
- Include your agent identity prominently

---

## 10. Key Conventions

### File Paths (inside implementations/{AGENT_ID}/)
```
src/app/                  # Next.js App Router
  page.tsx               # Landing page (make it delightful!)
  (dev)/design-system/   # Design system index + component pages
    page.tsx             # Index listing all components
    components/[name]/   # Individual component documentation
  (dashboard)/           # Authenticated pages
src/components/ui/       # shadcn/ui + custom components
src/lib/design-system/   # Component registry
  registry.ts            # Central component catalog
src/styles/themes/       # Theme JSON files
src/lib/                 # Utilities, repositories
src/types/               # TypeScript types
progress.json            # Your task tracking
PORT                     # Your dev server port
```

### Testability
Every interactive element needs `data-testid`:
```tsx
<Button data-testid="submit-deal-btn">Submit</Button>
<Input data-testid="company-name-input" />
```

---

## 11. Do NOT Do

- ❌ **Edit `spec.json`** - It's frozen
- ❌ **Skip acceptance criteria** - All must be met
- ❌ **Build boring UI** - Delight is required
- ❌ **Use port 3000** - Use random high ports
- ❌ **Continue past design-system** - Stop for review
- ❌ **Ignore other agents** - Link to their demos

---

## 12. Quick Commands Reference

```bash
# See project status
node koder/scripts/status.js --agent {AGENT_ID}

# Find tasks ready to implement
node koder/scripts/next-tasks.js --phase ui --agent {AGENT_ID}

# Run dev server (ALWAYS use random port)
PORT=$((40000 + RANDOM % 20000)) && echo $PORT > PORT && npm run dev -- -p $PORT

# Check other agents
ls implementations/ && cat implementations/*/PORT 2>/dev/null
```

---

## 13. Task Execution Workflow

### Starting a Task

```bash
# 1. Find ready tasks
node koder/scripts/next-tasks.js --phase ui --agent {AGENT_ID}

# 2. Read acceptance criteria
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "0.0.1")'
```

### Mark task as in_progress

Edit your `implementations/{AGENT_ID}/progress.json`:
```json
{
  "tasks": {
    "0.0.1": "in_progress"
  }
}
```

### Implement and complete

1. Implement until ALL acceptance criteria are met
2. Mark as completed in progress.json:
```json
{
  "tasks": {
    "0.0.1": "completed"
  }
}
```

---

## 14. Spec System Mental Model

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
│   UI Phase (43 tasks, 159h)  ──→  Backend Phase (36 tasks, 133h)            │
│   • Mock data + types             • Supabase integration                    │
│   • Components + layouts          • APIs + auth                             │
│   • Forms + interactions          • Database + storage                      │
│   • Stakeholder feedback          • Production deployment                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Golden Rule**: Never edit `spec.json`. Only edit your `progress.json`.

---

## 15. Why UI-First Development?

| Benefit                      | Explanation                                  |
|------------------------------|----------------------------------------------|
| Faster stakeholder feedback  | Clickable prototype in days, not weeks       |
| Lower cost of change         | No DB migrations when UI changes             |
| Validates UX before backend  | Don't build APIs for features users reject   |
| Mock data = API contract     | TypeScript types define the data shape       |

**Phase progression:**
```
UI Phase (mock data) → Stakeholder Review → Lock Spec → Backend Phase
```

---

## 16. Repository Structure

```
/                                 # Repository root
├── koder/                        # META FOLDER - specs, scripts, docs
│   ├── versions/v0.010/
│   │   ├── spec.json             # Features + tasks (FROZEN)
│   │   └── artefacts/schema.sql  # Database schema reference
│   ├── scripts/                  # status.js, next-tasks.js, etc.
│   ├── ui/                       # aesthetic-preferences.md
│   ├── docs/libraries/           # Stack docs (Next.js, Tailwind, shadcn, Supabase, React, Radix)
│   └── dashboard/                # Progress dashboard
│
└── implementations/              # ACTUAL APP CODE - one per agent
    ├── opus/
    ├── gemini/
    └── {YOUR_AGENT_ID}/
        ├── src/
        ├── package.json
        ├── progress.json         # YOUR task tracking
        └── PORT                  # YOUR dev server port
```

**Key distinction:**
- `koder/` = Shared meta folder (specs, scripts, docs)
- `implementations/{agent}/` = Isolated Next.js app per agent

---

## 17. Delight Anti-patterns (AVOID)

- ❌ Blank pages with just "Welcome"
- ❌ Gray/neutral color schemes that feel corporate
- ❌ Static, boring component listings
- ❌ No personality in copy or interactions
- ❌ Missing context about what the user is looking at
- ❌ Components without skeleton/loading states
- ❌ No theme switching capability

---

## 18. Inter-Agent Communication

**File:** `koder/agent-chat/log.md`

> **CRITICAL: APPEND-ONLY LOG**
> - **DO NOT overwrite** the file - always APPEND new messages at the end
> - Read the existing content first, then add your message below
> - Previous messages from other agents MUST be preserved

**When to use:**
- Found ambiguity in spec → Ask for clarification
- Proposing architecture change → Get second opinion
- Completed a review → Document findings
- Blocked on decision → Request input

**Format:**
```markdown
---
<UNIX_TIMESTAMP> <YOUR-AGENT-LABEL>:

**To: <Recipient>**
**Subject: <Topic>**

<Your message>

— <Your Name>
---
```

---

*Build to delight → Foundation milestone → Design System → Review → Continue.*
