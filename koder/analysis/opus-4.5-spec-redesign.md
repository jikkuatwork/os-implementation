# Spec Redesign Analysis: Test Infrastructure & Component Showcase

**Author:** Claude Opus 4.5
**Date:** 2025-11-26
**Purpose:** Comprehensive analysis for peer LLM review before implementation

---

## Executive Summary

This document analyzes the addition of **Feature 0.8 (Test Infrastructure)** and **Task 0.4.0 (Component Showcase)** to the OneSource spec.json. These additions enable LLM-verified development through automated testing and provide a visual reference for consistent UI implementation.

### Changes Made

| Item | Type | Hours | Tasks |
|------|------|-------|-------|
| Feature 0.8 Test Infrastructure | New feature | 11h | 5 tasks (0.8.1-0.8.5) |
| Task 0.4.0 Component Showcase | New task | 4h | 1 task |
| **Total** | | **15h** | **6 tasks** |

### Spec Metrics Before/After

| Metric | Before | After | Change |
|--------|--------|-------|--------|
| Total tasks | 73 | 79 | +6 |
| UI phase tasks | 37 | 43 | +6 |
| Total hours | 277 | 292 | +15 |
| Agent-friendly % | 93% | 94% | +1% |

---

## 1. Rationale

### 1.1 Problem Statement

The OneSource project uses LLM agents to implement production-quality UI from spec.json task definitions. Two critical gaps exist:

1. **No verification mechanism**: LLM agents cannot confirm their implementations meet acceptance criteria
2. **No visual reference**: LLM agents lack a source of truth for UI component patterns

Without these, the "regeneration protocol" (feedback → tear down → rebuild cycles) cannot guarantee regression prevention or visual consistency.

### 1.2 Solution Design

**Test Infrastructure (0.8)**: A zero-dependency browser testing system that:
- Uses an in-app test harness instead of Playwright/Cypress (no external tools)
- Outputs machine-parseable results via curl endpoint
- Runs in the development server (no separate test runner process)
- Enables LLM agents to verify their work programmatically

**Component Showcase (0.4.0)**: A single development page that:
- Displays every UI component pattern with theme colors
- Uses `data-testid` attributes for test targeting
- Serves as the visual reference for LLM agents building UI
- Only renders in development mode (not shipped to production)

---

## 2. Dependency Analysis

### 2.1 Feature 0.8 Dependencies

```
0.1.1 Initialize Next.js
  └── 0.8.1 Configure Vitest
        └── 0.8.2 Browser test harness
              └── 0.8.3 Test runner page
                    └── 0.8.5 Sample test suite

0.0.2 Mock data JSON
0.0.4 Mock auth context
  └── 0.8.4 Test utilities
```

**Analysis:**
- 0.8.1 (Vitest) depends only on 0.1.1 (project init) - minimal chain
- 0.8.2 adds 0.1.2 (shadcn/ui) for component access
- 0.8.3 depends on 0.8.2 only - clean linear progression
- 0.8.4 depends on 0.8.1 + mock data infra (0.0.2, 0.0.4) for fixtures
- 0.8.5 depends on both 0.8.3 (runner) and 0.4.0 (showcase to test)

### 2.2 Task 0.4.0 Dependencies

```
0.1.2 Configure Tailwind + shadcn/ui
  └── 0.4.0 Component showcase
        └── 0.4.1 App layout (now depends on 0.4.0)
        └── 0.8.5 Sample test suite
```

**Analysis:**
- 0.4.0 requires only shadcn/ui components (0.1.2)
- Adding 0.4.0 as a dependency of 0.4.1 ensures the showcase exists before building the main layout
- This creates a reference point for visual consistency

### 2.3 Dependency Validation

```
✓ No circular dependencies detected
✓ Valid build order found (109 items)
✓ All dependency references resolve correctly
```

---

## 3. Task-by-Task Review

### 3.1 Task 0.4.0: Create component showcase page

| Field | Value | Assessment |
|-------|-------|------------|
| ID | 0.4.0 | Correct position before 0.4.1 |
| Phase | ui | Correct - no backend needed |
| Hours | 4 | Reasonable for comprehensive showcase |
| Agent-friendly | true | Clear acceptance criteria |
| Dependencies | [0.1.2] | Minimal - only needs shadcn/ui |

**Acceptance Criteria Analysis:**
- 14 criteria covering all component types
- Each section has explicit `data-testid` requirement
- Development-only guard specified
- References `koder/ui/aesthetic-preferences.md` for patterns

**Potential Issues:**
- None identified. Criteria are specific and verifiable.

### 3.2 Task 0.8.1: Configure Vitest for unit testing

| Field | Value | Assessment |
|-------|-------|------------|
| ID | 0.8.1 | First in test infrastructure chain |
| Phase | ui | Correct - no backend needed |
| Hours | 2 | Standard Vitest setup time |
| Dependencies | [0.1.1] | Minimal - only needs Next.js |

**Acceptance Criteria Analysis:**
- Lists exact packages to install
- Specifies all three npm scripts
- Requires working example test

**Test Criteria:**
```
npm run test exits with code 0
Test output shows test count
```

**Potential Issues:**
- None. Well-defined acceptance and test criteria.

### 3.3 Task 0.8.2: Create browser test harness

| Field | Value | Assessment |
|-------|-------|------------|
| ID | 0.8.2 | Depends on 0.8.1 and 0.1.2 |
| Phase | ui | Correct - browser-side code |
| Hours | 3 | Reasonable for harness class |
| Dependencies | [0.8.1, 0.1.2] | Vitest + shadcn/ui needed |

**Acceptance Criteria Analysis:**
- Specific class name: `OnesourceTestHarness`
- Exact action types defined: exists, visible, text-contains, click, type
- Output markers specified: `__ONESOURCE_TEST_START/END__`
- TypeScript types required: TestSuite, TestCase, TestResult
- Development-only injection at `window.__TEST__`

**Test Criteria:**
```
Can instantiate harness in browser console
Running empty suite returns valid JSON structure
```

**Potential Issues:**
- **Action wait logic**: Criteria says "Actions should wait for React updates" but doesn't specify how. Consider adding: "Use MutationObserver or React testing utilities for DOM stability checks."

### 3.4 Task 0.8.3: Create test runner page

| Field | Value | Assessment |
|-------|-------|------------|
| ID | 0.8.3 | Depends on 0.8.2 |
| Phase | ui | Correct - Next.js API routes are UI phase |
| Hours | 3 | Complex polling + iframe logic |
| Dependencies | [0.8.2] | Only needs harness |

**Acceptance Criteria Analysis:**
- Three files: page.tsx, queue/route.ts, results/route.ts
- Polling-based architecture specified
- Hidden iframe for test isolation
- curl interface for LLM agent interaction
- Production guard (403 response)

**Test Criteria:**
```
curl request returns test results JSON
Invalid suite returns error response
```

**Potential Issues:**
- **Timeout handling**: Technical notes say "Timeout after 30s" but no explicit acceptance criteria for timeout behavior. Add: "Returns timeout error if tests don't complete within 30 seconds."
- **Concurrent test prevention**: No mention of preventing concurrent test runs. Consider adding queue locking.

### 3.5 Task 0.8.4: Create test utilities and fixtures

| Field | Value | Assessment |
|-------|-------|------------|
| ID | 0.8.4 | Depends on 0.8.1, 0.0.2, 0.0.4 |
| Phase | ui | Correct - test utilities |
| Hours | 2 | Standard fixture creation |
| Dependencies | [0.8.1, 0.0.2, 0.0.4] | Vitest + mock data + auth |

**Acceptance Criteria Analysis:**
- Custom render with all providers
- Router mocking for App Router
- Typed factory functions for each entity
- Re-export index file

**Test Criteria:**
```
Import { render } from 'test/utils' works
createMockDeal() returns valid Deal type
```

**Potential Issues:**
- **Provider list**: Criteria mentions "all providers" but doesn't enumerate them. The technical notes reference AuthContext but may miss others. Consider explicit list.

### 3.6 Task 0.8.5: Create sample test suite

| Field | Value | Assessment |
|-------|-------|------------|
| ID | 0.8.5 | Depends on 0.8.3, 0.4.0 |
| Phase | ui | Correct - test definition |
| Hours | 1 | Simple JSON file |
| Dependencies | [0.8.3, 0.4.0] | Runner + showcase to test |

**Acceptance Criteria Analysis:**
- JSON file path specified: `test/suites/showcase.json`
- Tests showcase page specifically
- End-to-end validation of harness system

**Potential Issues:**
- **Success definition**: "Running suite via curl returns all passing results" assumes showcase is implemented correctly. May fail if 0.4.0 has issues. Consider: "Suite runs without harness errors."

---

## 4. Semantic Rule Updates

The semantic validation flagged false positives for:
- 0.4.0 (showcase) - doesn't display entity data, shows static components
- 0.8.3 (test runner) - dev tooling, not entity display

**Resolution:** Added both to the exceptions list in `koder/rules/semantic-rules.json`:
```json
"exceptions": ["0.0.1", "0.0.2", "0.0.3", "0.0.4", "0.4.0", "0.4.1", "0.4.2", "0.4.3", "0.4.4", "0.4.5", "0.4.6", "0.4.7", "0.4.8", "0.8.3", "1.1.1"]
```

**Validation:** All semantic rules now pass without warnings.

---

## 5. Dashboard Compatibility

### 5.1 Analysis

The dashboard (`koder/dashboard/app.js`) reads these task fields:
- `id` - displayed in task card
- `name` - displayed as title
- `description` - displayed as body
- `time_hours` - displayed when `?show-time-estimates` enabled
- `agent_friendly` - robot/human icon
- `acceptance_criteria` - expandable list
- `technical_notes` - displayed in italic box

### 5.2 New Fields

The new `test_criteria` field is not referenced by the dashboard. JavaScript's property access returns `undefined` for missing properties, and the dashboard code does not render `test_criteria`.

### 5.3 Conclusion

**Fully compatible.** No dashboard changes required. The new feature and tasks will render correctly.

---

## 6. Execution Order

The following build order ensures all dependencies are satisfied:

```
Phase 1 (Foundation - already done or in progress):
  0.1.1 Initialize Next.js
  0.1.2 Configure Tailwind + shadcn/ui

Phase 2 (Test Infrastructure - can parallelize with mock data):
  0.8.1 Configure Vitest
  ↓
  0.8.2 Browser test harness
  ↓
  0.8.3 Test runner page

Phase 3 (Mock Data - parallel track):
  0.0.1 TypeScript types
  0.0.2 Mock data JSON
  0.0.4 Mock auth context

Phase 4 (Converge):
  0.4.0 Component showcase (needs 0.1.2)
  0.8.4 Test utilities (needs 0.8.1, 0.0.2, 0.0.4)
  ↓
  0.8.5 Sample test suite (needs 0.8.3, 0.4.0)
  ↓
  0.4.1 App layout (now depends on 0.4.0)
```

---

## 7. Risk Assessment

### 7.1 Low Risk Items

| Item | Risk | Mitigation |
|------|------|------------|
| Vitest setup (0.8.1) | Low | Well-documented, standard tooling |
| Showcase page (0.4.0) | Low | Static components, no data deps |
| Test utilities (0.8.4) | Low | Copy existing patterns |

### 7.2 Medium Risk Items

| Item | Risk | Mitigation |
|------|------|------------|
| Browser harness (0.8.2) | Medium | May need iteration on React wait logic |
| Test runner (0.8.3) | Medium | Polling/iframe complexity |

### 7.3 Mitigation Strategies

1. **React wait logic**: Use `requestIdleCallback` or explicit `await` after state changes
2. **Iframe isolation**: Ensure same-origin policy allows harness injection
3. **Queue race conditions**: Use atomic in-memory state or simple mutex

---

## 8. Validation Results

```
╔══════════════════════════════════════════════════════════════════╗
║                         SUMMARY                                  ║
╚══════════════════════════════════════════════════════════════════╝

  ✓ Structural: PASSED
  ✓ Dependencies: PASSED
  ✓ Integrity: PASSED
  ✓ Semantics: PASSED

══════════════════════════════════════════════════════════════════
  ALL VALIDATIONS PASSED
══════════════════════════════════════════════════════════════════
```

---

## 9. Recommendations for Proofreader

### 9.1 Verify These Items

1. **Dependency chain**: Confirm 0.8.5 → 0.4.0 → 0.1.2 chain is correct
2. **Hour estimates**: 11h for test infra, 4h for showcase - reasonable?
3. **Phase assignments**: All 6 new tasks are "ui" phase - correct?
4. **Acceptance criteria completeness**: Any missing criteria?

### 9.2 Potential Improvements

1. Add explicit timeout handling criteria to 0.8.3
2. Add queue locking mention to 0.8.3 for concurrent test prevention
3. Enumerate provider list in 0.8.4 acceptance criteria
4. Consider adding "parallel execution" note for 0.8.x vs 0.0.x tracks

### 9.3 Questions for Human Review

1. Should 0.8.3 use WebSockets instead of polling for better performance?
2. Should test results be persisted to disk or only in-memory?
3. Is 30s timeout appropriate for all test scenarios?

---

## 10. Files Modified

| File | Change |
|------|--------|
| `koder/versions/v0.010/spec.json` | Added feature 0.8, task 0.4.0, updated 0.4.1 deps |
| `koder/rules/semantic-rules.json` | Added 0.4.0 and 0.8.3 to exceptions |
| `koder/plans/03_testing-infrastructure.md` | Created implementation plan |
| `koder/ui/aesthetic-preferences.md` | Expanded component patterns |
| `CLAUDE.md` | Added testing and execution protocol sections |

---

## 11. Conclusion

The spec changes are **valid and ready for implementation**. The additions enable:

1. **LLM-verified development**: Agents can run tests to confirm their work
2. **Regression prevention**: Tests catch regressions during regeneration cycles
3. **Visual consistency**: Showcase provides authoritative component reference
4. **Zero external dependencies**: No Playwright, Cypress, or Selenium needed

All validation scripts pass. The dashboard is compatible. The dependency graph is acyclic. The spec is bulletproof for LLM agent execution.

---

*Analysis completed: 2025-11-26*
