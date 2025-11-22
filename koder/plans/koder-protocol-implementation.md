# Koder Protocol Implementation Plan

> Created: 2025-11-22
> Status: In Progress

## Overview

Transform the current flat structure into the Koder protocol - a standardized agent-driven development framework with versioned specs, progress tracking, and validation tooling.

---

## Phase 1: Directory Structure

| Task | Description |
|------|-------------|
| 1.1 | Create `koder/versions/` directory |
| 1.2 | Create `koder/scripts/` directory |
| 1.3 | Create `koder/dashboard/` directory |
| 1.4 | Create `koder/versions/v0.010/artefacts/` directory |
| 1.5 | Create `koder/start.md` (static bootstrap) |
| 1.6 | Create `koder/versions/index.json` |

**index.json:**
```json
{
  "current": "v0.010",
  "versions": ["v0.010", "v0.020", "v0.030", "v0.040", "v0.050", "deferred"]
}
```

---

## Phase 2: Split Specs by Version

| Task | Description |
|------|-------------|
| 2.1 | Create `koder/scripts/split-specs.js` |
| 2.2 | Run split → `koder/versions/v0.010/spec.json` |
| 2.3 | Run split → `koder/versions/v0.020/spec.json` |
| 2.4 | Run split → `koder/versions/v0.030/spec.json` |
| 2.5 | Run split → `koder/versions/v0.040/spec.json` |
| 2.6 | Run split → `koder/versions/v0.050/spec.json` |
| 2.7 | Run split → `koder/versions/deferred/spec.json` |
| 2.8 | Add `enabled: true` to all features |
| 2.9 | Move `schema.sql` → `koder/versions/v0.010/artefacts/schema.sql` |

**spec.json structure:**
```json
{
  "version": "v0.010",
  "label": "Core Deal Flow + Portfolio Basics",
  "estimated_hours": 880,
  "artefacts": {
    "schema": "./artefacts/schema.sql"
  },
  "feature_categories": {
    "foundation": { "name": "Foundation", "features": [...] },
    "deal_flow": { "name": "Deal Flow", "features": [...] }
  }
}
```

---

## Phase 3: Progress Tracking

| Task | Description |
|------|-------------|
| 3.1 | Create `koder/versions/v0.010/progress.json` |

**progress.json:**
```json
{ "tasks": {} }
```

---

## Phase 4: Validation Scripts

| Task | File | Purpose |
|------|------|---------|
| 4.1 | `validate-specs.js` | Required fields, ID format, duplicates, `enabled` boolean |
| 4.2 | `validate-dependencies.js` | Circular deps, cross-version deps, topological sort |
| 4.3 | `validate-references.js` | Artefact paths, cross-refs exist |
| 4.4 | `validate-integrity.js` | Counts, checksums, completeness |
| 4.5 | `validate-split.js` | Compare original vs split (feature count, task count, hours) |
| 4.6 | `snapshot.js` | Create baseline snapshot |
| 4.7 | `diff-snapshot.js` | Compare current vs snapshot |
| 4.8 | `status.js` | Progress dashboard (total/done/remaining tasks & hours) |
| 4.9 | `next-tasks.js` | List tasks ready to start (deps satisfied) |

---

## Phase 5: Dashboard

| Task | Description |
|------|-------------|
| 5.1 | Move `index.html` → `koder/dashboard/` |
| 5.2 | Move `app.js` → `koder/dashboard/` |
| 5.3 | Move `styles.css` → `koder/dashboard/` |
| 5.4 | Move `tailwind.local.js` → `koder/dashboard/` |
| 5.5 | Create symlink `koder/dashboard/versions` → `../versions` |
| 5.6 | Update `app.js`: load from `versions/index.json` |
| 5.7 | Update `app.js`: add version dropdown selector |
| 5.8 | Update `app.js`: merge spec + progress (missing = pending) |
| 5.9 | Update `app.js`: display task completion status |
| 5.10 | Update `app.js`: handle `enabled: false` (gray out) |
| 5.11 | Create `koder/dashboard/tests.js` - in-browser test suite |

---

## Phase 6: Documentation

| Task | Description |
|------|-------------|
| 6.1 | Create `koder/docs/protocol.md` (koder protocol spec) |
| 6.2 | Create `koder/docs/production-migration.md` (from original JSON) |
| 6.3 | Update root `CLAUDE.md` with new structure |

---

## Phase 7: Validation & Cleanup

| Task | Description |
|------|-------------|
| 7.1 | Run `validate-split.js` - verify no data loss |
| 7.2 | Run `validate-specs.js` - verify all specs valid |
| 7.3 | Run `validate-dependencies.js` - verify deps resolve |
| 7.4 | Run `validate-integrity.js` - verify counts and checksums |
| 7.5 | Run `validate-references.js` - verify artefact links |
| 7.6 | Create snapshot with `snapshot.js` |
| 7.7 | Delete `features-evaluation.json` (after validation) |
| 7.8 | Delete root `schema.sql` (moved to artefacts) |
| 7.9 | Delete root webapp files (index.html, app.js, styles.css) |
| 7.10 | Commit and push |

---

## Final Structure

```
koder/
├── start.md
├── versions/
│   ├── index.json
│   ├── v0.010/
│   │   ├── spec.json
│   │   ├── progress.json
│   │   └── artefacts/
│   │       └── schema.sql
│   ├── v0.020/
│   │   └── spec.json
│   ├── v0.030/
│   │   └── spec.json
│   ├── v0.040/
│   │   └── spec.json
│   ├── v0.050/
│   │   └── spec.json
│   └── deferred/
│       └── spec.json
├── scripts/
│   ├── split-specs.js
│   ├── validate-specs.js
│   ├── validate-dependencies.js
│   ├── validate-references.js
│   ├── validate-integrity.js
│   ├── validate-split.js
│   ├── snapshot.js
│   ├── diff-snapshot.js
│   ├── status.js
│   └── next-tasks.js
├── dashboard/
│   ├── index.html
│   ├── app.js
│   ├── styles.css
│   ├── tailwind.local.js
│   ├── tests.js
│   └── versions -> ../versions
├── docs/
│   ├── protocol.md
│   ├── production-migration.md
│   └── (existing content)
├── plans/
│   └── koder-protocol-implementation.md
└── (existing: taxonomy/, etc.)
```

---

## Validation Scripts Detail

### validate-specs.js
```
Checks:
- Required fields present (id, name, description, evaluation)
- ID format valid (X.Y or X.Y.Z)
- No duplicate IDs across specs
- enabled field is boolean
- Tasks have required fields (id, name, time_hours)
```

### validate-dependencies.js
```
Checks:
- All dependency IDs reference existing tasks
- No circular dependencies
- No forward-version dependencies (v0.010 → v0.020)
- Outputs topological sort order
```

### validate-references.js
```
Checks:
- All artefact paths resolve to real files
- Cross-version dependencies resolve
```

### validate-integrity.js
```
Checks:
- Feature count per version matches expected
- Task count per feature matches expected
- Total hours sum is consistent
- Generate checksums for drift detection
```

### validate-split.js
```
Compares original features-evaluation.json vs split specs:
- Total feature count matches
- Total task count matches
- Total hours matches
- All feature IDs preserved
```

### snapshot.js
```
Creates koder/versions/.snapshot.json:
- Feature counts per version
- Task counts per version
- Hours per version
- Checksums
```

### diff-snapshot.js
```
Compares current state vs .snapshot.json:
- Reports added/removed features
- Reports changed hours
- Exit code 1 if unexpected changes
```

### status.js
```
Output:
- Tasks: X total, Y completed, Z in_progress, W pending
- Hours: X total, Y done, Z remaining
- Progress: X% complete
- Agent-friendly: X/Y tasks (Z%)
- Blocked: X tasks (waiting on deps)
- Ready: X tasks (can start now)
```

### next-tasks.js
```
Output:
- Lists tasks ready to start (all deps satisfied)
- Sorted by priority
- Flags agent-friendly vs needs-human-review
```

---

## In-Browser Test Suite (dashboard/tests.js)

### Trigger
```javascript
// Query param: http://localhost:8000/?run-tests
// Console: DashboardTests.run()
```

### Test Categories
- Data Loading: index.json, spec.json, progress.json
- Rendering: dropdown, feature count, task count, categories
- Data Binding: names, hours, dependencies, progress status
- Interactions: search, filters, expand/collapse, keyboard
- Edge Cases: enabled=false, missing progress, empty search

### Output Format
```
=== DASHBOARD TEST REPORT ===
Timestamp: 2025-11-22T14:30:00Z
Version Loaded: v0.010

[DATA LOADING]
✓ PASS: index.json loaded successfully
✓ PASS: spec.json loaded (10 features)

[RENDERING]
✓ PASS: 10 features rendered (expected: 10)
✗ FAIL: Feature 0.4 task count badge missing

=== SUMMARY ===
Passed: 14/15
Failed: 1
=== END REPORT ===
```

---

## Confidence Rating

| Phase | Confidence | Risk |
|-------|------------|------|
| 1. Directory Structure | 95% | Low |
| 2. Split Specs | 85% | Medium |
| 3. Progress Tracking | 95% | Low |
| 4. Validation Scripts | 90% | Low-Medium |
| 5. Dashboard Updates | 85% | Medium |
| 6. Documentation | 95% | Low |
| 7. Cleanup | 95% | Low (with validation) |

**Overall: 90%**
