# Branched Development Protocol

Parallel implementation by multiple LLM agents for comparison and cross-review.

---

## Branch Naming Scheme

```
<agent>/<milestone>-v<iteration>
```

| Component | Format | Examples |
|-----------|--------|----------|
| Agent | lowercase name | `opus`, `gemini`, `claude` |
| Milestone | phase name | `foundation`, `deals-ui`, `full-ui` |
| Iteration | version number | `v1`, `v2` |

**Examples:**
- `opus/foundation-v1`
- `gemini/foundation-v1`
- `opus/foundation-v2` (after review feedback)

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

**Scope:** Deal management UI

| Task | Name |
|------|------|
| 0.4.1 | App layout with navigation |
| 0.4.2-0.4.8 | Core UI components |
| 1.1.5 | Deals dashboard page |
| 1.1.6 | Deal detail page |
| 1.1.7 | Submit deal form |

### Milestone 3: `full-ui` (future)

**Scope:** Complete UI phase (43 tasks)

---

## Workflow

### Phase 1: Parallel Implementation

```
master
  │
  ├── opus/foundation-v1    (Opus 4.5 implements)
  │
  └── gemini/foundation-v1  (Gemini 3.0 implements)
```

1. Both agents start from same `master` commit
2. Each implements the milestone tasks independently
3. No peeking at each other's branches during implementation

### Phase 2: Cross-Review

```bash
# Opus reviews Gemini's work
git diff master..gemini/foundation-v1

# Gemini reviews Opus's work
git diff master..opus/foundation-v1
```

Each agent writes review to `koder/reviews/<reviewer>-reviews-<author>.md`

**Review criteria:**
- Code quality and readability
- TypeScript type safety
- Component patterns and reusability
- Test coverage (if applicable)
- Adherence to spec acceptance criteria
- Visual consistency with aesthetic preferences

### Phase 3: Merge Decision

Options:
1. **Pick winner** - Merge better implementation to master
2. **Cherry-pick** - Take best parts from each
3. **Synthesize** - Create new branch combining insights

```bash
# Option 1: Merge winner
git checkout master
git merge opus/foundation-v1

# Option 2: Cherry-pick
git checkout -b combined/foundation-v1
git cherry-pick <commit-from-opus>
git cherry-pick <commit-from-gemini>
```

### Phase 4: Iterate (if needed)

If neither passes review:
```
opus/foundation-v1  →  opus/foundation-v2  (with review feedback)
```

---

## Current Experiment

**Milestone:** `foundation`
**Agents:** Opus 4.5, Gemini 3.0
**Start commit:** `07bcdab` (master)

| Branch | Agent | Status |
|--------|-------|--------|
| `opus/foundation-v1` | Opus 4.5 | Pending |
| `gemini/foundation-v1` | Gemini 3.0 | Pending |

**Timeline:**
1. [ ] Create branches from master
2. [ ] Opus implements foundation
3. [ ] Gemini implements foundation
4. [ ] Cross-review
5. [ ] Merge decision

---

## Commands Reference

```bash
# Create agent branch
git checkout master
git checkout -b opus/foundation-v1

# Switch between branches for review
git checkout gemini/foundation-v1
git diff master..HEAD --stat

# Compare two agent branches
git diff opus/foundation-v1..gemini/foundation-v1

# See visual diff
git difftool opus/foundation-v1 gemini/foundation-v1
```

---

## Review Template

When reviewing another agent's branch, use this structure:

```markdown
# Review: <branch-name>

**Reviewer:** <agent-name>
**Date:** <date>

## Summary
<1-2 sentence overall assessment>

## Strengths
- <what was done well>

## Issues
- [ ] <issue 1 - must fix>
- [ ] <issue 2 - must fix>

## Suggestions
- <optional improvements>

## Verdict
[ ] Ready to merge
[ ] Needs revision
[ ] Reject - use other branch
```

---

*Created: 2025-11-26*
