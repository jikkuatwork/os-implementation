# UI-First Development Restructure Plan

**Created:** 2025-11-22
**Updated:** 2025-11-22
**Status:** Implemented
**Complexity:** Low (simplified approach)
**Impact:** High - Enables UI-first development

---

## Executive Summary

This plan enables a **UI-first development approach** using phase-based task filtering:

1. **UI Phase**: Build all UI with mock data (37 tasks, 144 hours)
2. **Stakeholder Feedback**: Iterate until UI/UX is approved
3. **Backend Phase**: Integrate Supabase (36 tasks, 133 hours)

### Implementation Approach

Instead of creating separate spec versions, we:
- Added `phase` field to all tasks (`ui` or `backend`)
- Created Mock Data Infrastructure feature (0.0) with 4 tasks
- Modified scripts to support `--phase ui|backend|all` filtering
- Updated dependencies so UI tasks depend on mock data, not backend APIs

---

## Changes Made

### 1. New Feature: Mock Data Infrastructure (0.0)

Added 4 new tasks totaling 11 hours:

| Task ID | Name | Hours | Dependencies |
|---------|------|-------|--------------|
| 0.0.1 | Generate TypeScript types from schema | 2h | none |
| 0.0.2 | Create mock data JSON files | 3h | 0.0.1 |
| 0.0.3 | Implement mock data repository layer | 4h | 0.0.1, 0.0.2 |
| 0.0.4 | Create mock auth context | 2h | 0.0.1, 0.0.2 |

### 2. Updated Dependencies

Data-displaying UI tasks now depend on mock data infrastructure:

| Task | Old Dependencies | New Dependencies |
|------|------------------|------------------|
| 0.4.1 (App layout) | 0.1.2 | 0.1.2, **0.0.4** |
| 1.1.5 (Deals dashboard) | 1.1.2, 0.4.2 | **0.0.3**, 0.4.2 |
| 1.8.1 (Deals list) | 0.4.2, 1.1.2 | 0.4.2, **0.0.3** |
| 3.1.5 (Investment list) | 3.1.3, 0.4.1 | 3.1.3, 0.4.1, **0.0.3** |
| 0.5.5 (Profile display) | 0.5.1 | 0.5.1, **0.0.3** |
| 0.7.5 (Notification UI) | 0.7.4, 0.4.1 | **0.0.3**, 0.4.1 |

### 3. Phase Field Added

All 73 tasks now have `phase: "ui"` or `phase: "backend"`:
- **UI Phase**: 37 tasks (144 hours)
- **Backend Phase**: 36 tasks (133 hours)

### 4. Script Updates

- `next-tasks.js`: Added `--phase ui|backend|all` flag
- `status.js`: Added phase breakdown in output
- `validate-specs.js`: Added phase field validation
- `add-phases.js`: Utility to add phase fields

---

## UI-First Development Flow

### Simulated Execution Order

```
STEP 1: Foundation (parallel)
├── 0.0.1: TypeScript types
└── 0.1.1: Initialize Next.js

STEP 2: Mock Data + UI Setup (parallel)
├── 0.0.2: Mock data JSON files
├── 0.1.2: Tailwind + shadcn/ui
└── 0.1.5: ESLint, Prettier

STEP 3: Infrastructure (parallel)
├── 0.0.3: Mock data repository
├── 0.0.4: Mock auth context
└── 0.4.x: UI components

STEP 4: Feature UI (parallel)
├── 0.4.1: App layout (needs 0.0.4 for user avatar)
├── 1.1.1: Deal submission form
├── 0.5.1: Investor profile form
└── 0.7.5: Notification UI (needs 0.0.3 for data)

STEP 5: Data-Dependent UI
├── 1.1.5: Startup deals dashboard
├── 1.8.1: Deals list view
├── 1.8.x: Deal review features
└── 3.1.5: Investment list
```

### Dependency Chain Validation

Simulation confirmed:
- No circular dependencies
- All UI tasks reachable with `--phase ui`
- Backend dependencies correctly skipped in UI mode
- 14+ UI tasks ready after basic setup

---

## Confidence Evaluation

### What Works Well (High Confidence)

| Aspect | Score | Evidence |
|--------|-------|----------|
| Dependency chain validity | 10/10 | Simulation passes, no circular deps |
| Phase filtering | 10/10 | `--phase ui` correctly shows only UI tasks |
| Validation | 10/10 | All 3 validators pass |
| Schema compatibility | 10/10 | No breaking changes to spec structure |
| Task coverage | 9/10 | All data-dependent UI tasks have mock deps |

### Potential Risks (Medium Confidence)

| Risk | Mitigation |
|------|------------|
| Mock data quality | Acceptance criteria include referential integrity |
| Repository abstraction overhead | Interfaces are simple, async pattern matches Supabase |
| Agent may not understand mock swap | Technical notes explain pattern |

### Agent Execution Assessment

**For an LLM agent to execute tasks:**

1. **Clear acceptance criteria**: Each task has specific, testable criteria
2. **Mock data guidance**: 0.0.x tasks explain exactly what to create
3. **Repository pattern documented**: Technical notes explain the abstraction
4. **No ambiguous dependencies**: UI tasks don't reference backend-only concepts

### Overall Confidence Score

| Metric | Score |
|--------|-------|
| Spec completeness | 9/10 |
| Dependency correctness | 10/10 |
| Agent executability | 8/10 |
| Validation coverage | 10/10 |
| **Overall** | **9.25/10** |

---

## Usage

```bash
# See phase breakdown
node koder/scripts/status.js

# Work on UI tasks only
node koder/scripts/next-tasks.js --phase ui

# When UI complete, switch to backend
node koder/scripts/next-tasks.js --phase backend

# Validate changes
node koder/scripts/validate-specs.js
node koder/scripts/validate-dependencies.js
```

---

## Next Steps

1. **Begin UI development** with `next-tasks.js --phase ui`
2. **Complete all 37 UI tasks** (~144 hours of work)
3. **Stakeholder review** of clickable prototype
4. **Iterate** until UI/UX approved
5. **Begin backend development** with `next-tasks.js --phase backend`

---

## Summary

The UI-first approach is now fully implemented using:
- Phase-based task filtering (not separate spec versions)
- Mock data infrastructure as the foundation for UI development
- Updated dependencies ensuring proper build order
- Validated dependency chain with zero errors

**The spec is ready for UI-first development by an LLM agent.**
