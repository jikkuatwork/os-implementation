# Testing Infrastructure Plan

**Created:** 2025-11-26
**Status:** Proposed
**Purpose:** Enable LLM-verified development through comprehensive testing

--------------------------------------------------------------------------------

## Overview

This plan adds testing infrastructure that allows LLM agents to:
1. Verify their implementations through automated tests
2. Prevent regressions during regeneration cycles
3. Run browser-based tests without external dependencies

--------------------------------------------------------------------------------

## New Feature: 0.8 Test Infrastructure

Add to `spec.json` under `feature_categories.foundation.features`:

```json
{
  "id": "0.8",
  "name": "Test Infrastructure",
  "description": "Testing framework and harness for LLM-verified development",
  "evaluation": {
    "effort": "Medium",
    "complexity": "Medium",
    "business_priority": "Critical",
    "risk_level": "Low",
    "time_weeks": "1",
    "order": 2
  },
  "dependencies": ["0.1"],
  "recommendation_phase": "v0.010",
  "tasks": [
    {
      "id": "0.8.1",
      "name": "Configure Vitest for unit testing",
      "description": "Set up Vitest as the unit testing framework with React Testing Library",
      "time_hours": 2,
      "phase": "ui",
      "dependencies": ["0.1.1"],
      "agent_friendly": true,
      "acceptance_criteria": [
        "Install vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom",
        "Create vitest.config.ts with Next.js path aliases support",
        "Create test/setup.ts importing @testing-library/jest-dom matchers",
        "Add 'test', 'test:watch', 'test:coverage' scripts to package.json",
        "Create test/example.test.ts with a passing test",
        "npm run test executes and shows 1 passed test"
      ],
      "test_criteria": [
        "npm run test exits with code 0",
        "Test output shows test count"
      ],
      "technical_notes": "Use Vitest over Jest for better ESM support with Next.js 14. Configure path aliases to match tsconfig."
    },
    {
      "id": "0.8.2",
      "name": "Create browser test harness",
      "description": "Lightweight in-browser test runner that outputs results for LLM parsing",
      "time_hours": 3,
      "phase": "ui",
      "dependencies": ["0.8.1", "0.1.2"],
      "agent_friendly": true,
      "acceptance_criteria": [
        "Create src/lib/testing/harness.ts with OnesourceTestHarness class",
        "Support actions: exists, visible, text-contains, click, type",
        "Output results to console with __ONESOURCE_TEST_START/END__ markers",
        "Export TestSuite, TestCase, TestResult TypeScript types",
        "Create test/suites/ directory for JSON test definitions",
        "Harness available at window.__TEST__ in development mode only"
      ],
      "test_criteria": [
        "Can instantiate harness in browser console",
        "Running empty suite returns valid JSON structure"
      ],
      "technical_notes": "Use data-testid selectors. Actions should wait for React updates. Only inject harness when NODE_ENV=development."
    },
    {
      "id": "0.8.3",
      "name": "Create test runner page",
      "description": "Development-only page that runs browser tests via polling",
      "time_hours": 3,
      "phase": "ui",
      "dependencies": ["0.8.2"],
      "agent_friendly": true,
      "acceptance_criteria": [
        "Create src/app/(dev)/__test__/page.tsx - test runner UI",
        "Create src/app/(dev)/__test__/queue/route.ts - accepts test requests",
        "Create src/app/(dev)/__test__/results/route.ts - receives test results",
        "Page polls /queue for pending tests, runs them, posts results",
        "Uses hidden iframe to load target page and run harness",
        "curl POST to /queue with suite JSON waits and returns results",
        "Returns 403 in production (NODE_ENV !== development)"
      ],
      "test_criteria": [
        "curl request returns test results JSON",
        "Invalid suite returns error response"
      ],
      "technical_notes": "Use in-memory storage for queue/results. Timeout after 30s. Iframe must wait for page load before running tests."
    },
    {
      "id": "0.8.4",
      "name": "Create test utilities and fixtures",
      "description": "Shared test utilities, custom render, and typed fixtures",
      "time_hours": 2,
      "phase": "ui",
      "dependencies": ["0.8.1", "0.0.2", "0.0.4"],
      "agent_friendly": true,
      "acceptance_criteria": [
        "Create test/utils/render.tsx with custom render including all providers",
        "Create test/utils/mock-router.ts for Next.js App Router mocking",
        "Create test/utils/fixtures.ts exporting typed test data factories",
        "Each entity has createMock{Entity}() function with optional overrides",
        "Create test/utils/index.ts re-exporting all utilities",
        "Fixtures include: createMockDeal, createMockUser, createMockOrganization, createMockInvestment"
      ],
      "test_criteria": [
        "Import { render } from 'test/utils' works",
        "createMockDeal() returns valid Deal type"
      ],
      "technical_notes": "Fixtures should use types from src/types/database.ts. Include AuthContext and other providers in custom render."
    },
    {
      "id": "0.8.5",
      "name": "Create sample test suite",
      "description": "Example browser test suite demonstrating harness usage",
      "time_hours": 1,
      "phase": "ui",
      "dependencies": ["0.8.3", "0.4.0"],
      "agent_friendly": true,
      "acceptance_criteria": [
        "Create test/suites/showcase.json testing the showcase page",
        "Tests verify: page loads, all sections render, theme colors display",
        "Running suite via curl returns all passing results",
        "Suite serves as template for feature test suites"
      ],
      "technical_notes": "This validates the entire test harness works end-to-end."
    }
  ]
}
```

--------------------------------------------------------------------------------

## New Task: 0.4.0 Component Showcase

Add to `spec.json` under the existing `0.4` Core UI Components feature:

```json
{
  "id": "0.4.0",
  "name": "Create component showcase page",
  "description": "Single page demonstrating all UI components with theme - visual reference for LLM agent",
  "time_hours": 4,
  "phase": "ui",
  "dependencies": ["0.1.2"],
  "agent_friendly": true,
  "acceptance_criteria": [
    "Create src/app/(dev)/showcase/page.tsx",
    "Only renders when NODE_ENV=development, shows 'Not available' otherwise",
    "Section: Colors - palette showing all theme colors with hex values",
    "Section: Typography - h1-h6, body text, muted text, all sizes",
    "Section: Buttons - default, secondary, outline, ghost, destructive variants",
    "Section: Inputs - text, select, checkbox, radio with labels and error states",
    "Section: Badges - all status variants (success, warning, destructive, etc.)",
    "Section: Cards - basic card, clickable card, card with header/content/footer",
    "Section: Table - sample data table with 3 rows",
    "Section: Empty State - centered with icon, message, and action button",
    "Section: Loading States - skeleton text, skeleton card, spinner button",
    "Section: Layout Preview - mini sidebar + content structure",
    "Each section has data-testid for testing (showcase-colors, showcase-buttons, etc.)",
    "Each section has heading and brief usage note"
  ],
  "test_criteria": [
    "Create test/suites/showcase.json",
    "Test: page renders with data-testid='showcase-page'",
    "Test: each section exists (showcase-colors, showcase-typography, etc.)",
    "Test: buttons section has all variants visible"
  ],
  "technical_notes": "Reference koder/ui/aesthetic-preferences.md for component patterns. This page is the source of truth for visual consistency."
}
```

--------------------------------------------------------------------------------

## Spec Updates Required

### 1. Add Feature 0.8

Insert into `feature_categories.foundation.features` array after feature 0.7.

### 2. Add Task 0.4.0

Insert into feature 0.4's tasks array as the first task (before 0.4.1).

### 3. Update Dependencies

Update these existing tasks to depend on test infrastructure:

| Task | Add Dependency |
|------|----------------|
| 0.4.1 (App layout) | 0.4.0 (showcase first, provides visual reference) |

### 4. Update Metrics

After adding:
- Total tasks: 73 → 79 (+6)
- UI phase tasks: 37 → 43 (+6)
- Total hours: 277 → 292 (+15)

--------------------------------------------------------------------------------

## Test Schema

### Browser Test Suite Format

```json
{
  "name": "Suite Name",
  "url": "/page-to-test",
  "tests": [
    {
      "id": "unique-id",
      "name": "Human readable name",
      "action": "exists|visible|text-contains|click|type",
      "selector": "[data-testid='element']",
      "value": "optional value for type/text-contains"
    }
  ]
}
```

### Test Result Format

```json
{
  "type": "SUITE_SUMMARY",
  "total": 5,
  "passed": 5,
  "failed": 0,
  "results": [
    {
      "id": "test-1",
      "name": "Test name",
      "passed": true,
      "duration_ms": 45
    }
  ]
}
```

--------------------------------------------------------------------------------

## Usage

### Running Unit Tests

```bash
npm run test                    # All tests
npm run test -- data-table      # Specific test
npm run test:watch              # Watch mode
npm run test:coverage           # With coverage
```

### Running Browser Tests

```bash
# 1. Start dev server
npm run dev

# 2. Open test runner (keep this tab open)
# http://localhost:3000/__test__

# 3. Run test suite
curl -X POST http://localhost:3000/__test__/queue \
  -H "Content-Type: application/json" \
  -d @test/suites/showcase.json
```

--------------------------------------------------------------------------------

## Implementation Order

```
0.8.1 Configure Vitest (no deps)
  ↓
0.8.2 Browser harness (needs 0.8.1)
  ↓
0.8.3 Test runner page (needs 0.8.2)
  ↓
0.4.0 Showcase page (needs 0.1.2)  ← Can run in parallel with 0.8.x
  ↓
0.8.4 Test utilities (needs 0.8.1, 0.0.2, 0.0.4)
  ↓
0.8.5 Sample test suite (needs 0.8.3, 0.4.0)
```

--------------------------------------------------------------------------------

*Last updated: 2025-11-26*
