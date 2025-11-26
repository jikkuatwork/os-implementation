# Parallel Development Protocol

Parallel implementation by multiple LLM agents for comparison and cross-review.

---

## Strategy: Folder-Based Isolation

Instead of git branches, each agent implements in a separate folder:

```
implementations/
├── opus/           # Opus 4.5's implementation
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── ...
├── gemini/         # Gemini 3.0's implementation
│   ├── src/
│   ├── package.json
│   └── ...
└── [winner]/       # After review, best impl promoted or merged
```

**Advantages over branches:**
- No branch switching needed
- Both implementations visible simultaneously
- Can run both dev servers on different ports
- Easy side-by-side file comparison
- No git merge conflicts
- Progress tracked independently

---

## Folder Naming

```
implementations/<agent>/
```

| Agent | Folder |
|-------|--------|
| Opus 4.5 | `implementations/opus/` |
| Gemini 3.0 | `implementations/gemini/` |
| Claude 3.5 | `implementations/claude/` |

---

## Progress Tracking

Each implementation has its own progress file:

```
koder/versions/v0.010/
├── progress.json           # Shared (don't use during parallel dev)
├── progress-opus.json      # Opus's progress
└── progress-gemini.json    # Gemini's progress
```

**Scripts support `--agent` flag:**
```bash
# Opus checks their status
node koder/scripts/status.js --agent opus
node koder/scripts/next-tasks.js --phase ui --agent opus

# Gemini checks their status
node koder/scripts/status.js --agent gemini
node koder/scripts/next-tasks.js --phase ui --agent gemini
```

**Setup:**
```bash
# Create agent-specific progress files
cp koder/versions/v0.010/progress.json koder/versions/v0.010/progress-opus.json
cp koder/versions/v0.010/progress.json koder/versions/v0.010/progress-gemini.json
```

---

## Milestone Definitions

### Milestone 1: `foundation`

**Scope:** Project setup + mock data + showcase (visual comparison point)

| Task | Name | Hours |
|------|------|-------|
| 0.1.1 | Initialize Next.js 14 | 2h |
| 0.1.2 | Tailwind + shadcn/ui + next-themes | 3h |
| 0.0.1 | Define TypeScript types | 2h |
| 0.0.2 | Create mock data JSON | 3h |
| 0.0.3 | Mock data repository layer | 4h |
| 0.0.4 | Mock auth context | 2h |
| 0.4.0 | Component showcase page | 4h |
| **Total** | **7 tasks** | **20h** |

**Deliverables:**
- Working Next.js app with Tailwind + shadcn/ui
- Dark mode support via next-themes
- Complete TypeScript types for all entities
- Mock data with referential integrity
- Repository pattern for data access
- Auth context (mock)
- `/showcase` page with all components

**Comparison Points:**
- Code organization and file structure
- TypeScript patterns and type safety
- Component implementation style
- Mock data quality and realism
- Visual output at `/showcase`

### Milestone 2: `deals-ui` (future)

Tasks: 0.4.1-0.4.8, 1.1.5-1.1.7

### Milestone 3: `full-ui` (future)

All 43 UI phase tasks

---

## Workflow

### Phase 1: Setup

```bash
# Create implementation folders
mkdir -p implementations/opus
mkdir -p implementations/gemini

# Create progress files
cp koder/versions/v0.010/progress.json koder/versions/v0.010/progress-opus.json
cp koder/versions/v0.010/progress.json koder/versions/v0.010/progress-gemini.json
```

### Phase 2: Parallel Implementation

Each agent works in their folder:

**Opus 4.5:**
```bash
cd implementations/opus
# Initialize Next.js, implement tasks...
# Update koder/versions/v0.010/progress-opus.json
```

**Gemini 3.0:**
```bash
cd implementations/gemini
# Initialize Next.js, implement tasks...
# Update koder/versions/v0.010/progress-gemini.json
```

**Run both simultaneously:**
```bash
# Terminal 1: Opus on port 3000
cd implementations/opus && npm run dev -- -p 3000

# Terminal 2: Gemini on port 3001
cd implementations/gemini && npm run dev -- -p 3001
```

### Phase 3: Cross-Review

Each agent reviews the other's implementation:

```bash
# Compare file structures
diff -rq implementations/opus/src implementations/gemini/src

# Compare specific files
diff implementations/opus/src/types/database.ts implementations/gemini/src/types/database.ts
```

Write reviews to:
- `koder/reviews/opus-reviews-gemini.md`
- `koder/reviews/gemini-reviews-opus.md`

### Phase 4: Merge Decision

Options:
1. **Pick winner** - Rename winning folder to `implementations/main/`
2. **Cherry-pick** - Copy best files from each into new `main/`
3. **Synthesize** - One agent creates new impl using insights from both

```bash
# Option 1: Pick winner
mv implementations/opus implementations/main

# Option 2: Cherry-pick
mkdir implementations/main
cp -r implementations/opus/src/types implementations/main/src/
cp -r implementations/gemini/src/components implementations/main/src/
```

---

## Current Experiment

**Milestone:** `foundation` (7 tasks, 20h)
**Agents:** Opus 4.5, Gemini 3.0

| Folder | Agent | Status |
|--------|-------|--------|
| `implementations/opus/` | Opus 4.5 | Pending |
| `implementations/gemini/` | Gemini 3.0 | Pending |

**Checklist:**
- [ ] Create `implementations/opus/` folder
- [ ] Create `implementations/gemini/` folder
- [ ] Create `progress-opus.json`
- [ ] Create `progress-gemini.json`
- [ ] Opus implements foundation
- [ ] Gemini implements foundation
- [ ] Cross-review
- [ ] Merge decision

---

## Review Template

```markdown
# Review: implementations/<agent>/

**Reviewer:** <reviewer-agent>
**Date:** <date>
**Milestone:** foundation

## Summary
<1-2 sentence overall assessment>

## Strengths
- <what was done well>

## Issues
- [ ] <issue 1 - must fix>
- [ ] <issue 2 - must fix>

## Suggestions
- <optional improvements>

## File-by-File Notes
| File | Assessment |
|------|------------|
| src/types/database.ts | <notes> |
| src/lib/repositories/ | <notes> |

## Verdict
[ ] Ready to use as main
[ ] Needs revision
[ ] Reject - use other implementation
```

---

## Commands Reference

```bash
# Compare implementations
diff -r implementations/opus/src implementations/gemini/src

# Count lines of code
find implementations/opus/src -name "*.ts" -o -name "*.tsx" | xargs wc -l
find implementations/gemini/src -name "*.ts" -o -name "*.tsx" | xargs wc -l

# Run both dev servers
(cd implementations/opus && npm run dev -- -p 3000) &
(cd implementations/gemini && npm run dev -- -p 3001) &

# Visual comparison
# Open http://localhost:3000/showcase (Opus)
# Open http://localhost:3001/showcase (Gemini)
```

---

*Created: 2025-11-26*
