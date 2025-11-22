# Change Management for Koder Specs

> **Purpose**: Safe, validated modifications to spec.json
> **Audience**: LLM agents and human developers

--------------------------------------------------------------------------------

## Quick Reference

```bash
# Before ANY change
node koder/scripts/evaluate-change.js --type <TYPE> --target <ID>

# After ANY change
node koder/scripts/validate-all.js

# See what changed
node koder/scripts/spec-diff.js

# Check impact of modifying/removing
node koder/scripts/impact.js --task <ID>
```

--------------------------------------------------------------------------------

## 1. Change Types

| Type | Risk | Confidence | When to Use |
|------|------|------------|-------------|
| ADD_TASK | LOW | 8/10 | Adding new work item to feature |
| MODIFY_TASK | MEDIUM | 7/10 | Changing task name, hours, criteria |
| REMOVE_TASK | HIGH | 5/10 | Removing task (prefer disable) |
| MODIFY_DEPS | MEDIUM | 6/10 | Adding/removing dependencies |
| ADD_FEATURE | MEDIUM | 7/10 | Adding new feature with tasks |
| ADD_FIELD | HIGH | 4/10 | Adding new field type to schema |

--------------------------------------------------------------------------------

## 2. The Change Lifecycle

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         CHANGE LIFECYCLE                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│   1. EVALUATE              2. VALIDATE BASELINE                         │
│   ────────────             ───────────────────                          │
│   evaluate-change.js       validate-all.js                              │
│   • Classify change        • Must pass before                           │
│   • Check preconditions      making changes                             │
│   • Assess risk                                                         │
│   • Get procedure                                                       │
│                                                                         │
│   3. EXECUTE               4. VALIDATE RESULT                           │
│   ──────────               ─────────────────                            │
│   Follow procedure         validate-all.js                              │
│   from step 1              • Must pass after                            │
│                              making changes                             │
│                                                                         │
│   5. VERIFY                6. COMMIT                                    │
│   ────────                 ────────                                     │
│   spec-diff.js             git commit                                   │
│   next-tasks.js            • Reference task IDs                         │
│   • Confirm changes        • Describe what changed                      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

--------------------------------------------------------------------------------

## 3. Procedures by Change Type

### ADD_TASK

```bash
# 1. Evaluate
node koder/scripts/evaluate-change.js --type ADD_TASK --target 0.1

# 2. Find next available ID
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? | startswith("0.1."))' | grep '"id"'

# 3. Edit spec.json - add task with ALL fields:
#    id, name, description, time_hours, phase, dependencies,
#    agent_friendly, acceptance_criteria, technical_notes

# 4. Update estimated_hours at top of spec.json

# 5. Validate
node koder/scripts/validate-all.js

# 6. Verify
node koder/scripts/spec-diff.js
node koder/scripts/next-tasks.js --phase ui
```

**Required fields for new task:**
```json
{
  "id": "0.1.8",
  "name": "Task name (3-100 chars)",
  "description": "What this task accomplishes",
  "time_hours": 4,
  "phase": "ui",
  "dependencies": ["0.1.2"],
  "agent_friendly": true,
  "acceptance_criteria": [
    "Specific requirement 1 (min 10 chars)",
    "Specific requirement 2"
  ],
  "technical_notes": "Implementation hints"
}
```

### MODIFY_DEPS

```bash
# 1. Check impact first
node koder/scripts/impact.js --task 1.1.5

# 2. Evaluate
node koder/scripts/evaluate-change.js --type MODIFY_DEPS --target 1.1.5

# 3. Verify new dependency exists
cat koder/versions/v0.010/spec.json | jq '.. | select(.id? == "0.0.3")'

# 4. Edit task's dependencies array in spec.json

# 5. Validate (checks for circular deps)
node koder/scripts/validate-all.js

# 6. Verify execution order
node koder/scripts/next-tasks.js --phase ui
```

### REMOVE_TASK

```bash
# 1. Check impact - CRITICAL
node koder/scripts/impact.js --task 0.0.2 --action remove

# 2. If dependents exist, update them FIRST
#    Change their dependencies to not include the task being removed

# 3. Evaluate
node koder/scripts/evaluate-change.js --type REMOVE_TASK --target 0.0.2

# 4. Remove task from parent feature's tasks array

# 5. Update estimated_hours

# 6. Validate
node koder/scripts/validate-all.js

# 7. Verify
node koder/scripts/spec-diff.js
```

**Warning**: Prefer `"enabled": false` over removal when possible.

### ADD_FEATURE

```bash
# 1. Evaluate
node koder/scripts/evaluate-change.js --type ADD_FEATURE --target 0

# 2. Find next feature ID in category
cat koder/versions/v0.010/spec.json | jq '.feature_categories.foundation.features[].id'

# 3. Create feature structure:
{
  "id": "0.9",
  "name": "Feature Name",
  "description": "What this feature provides",
  "evaluation": {
    "effort": "Low|Medium|High",
    "complexity": "Low|Medium|High",
    "business_priority": "Critical|High|Medium|Low",
    "risk_level": "Low|Medium|High"
  },
  "dependencies": [],
  "tasks": []
}

# 4. Add tasks using ADD_TASK procedure

# 5. Update estimated_hours

# 6. Validate
node koder/scripts/validate-all.js
```

### ADD_FIELD

```bash
# 1. Evaluate - HIGH RISK
node koder/scripts/evaluate-change.js --type ADD_FIELD --target tasks

# 2. If field is REQUIRED:
#    - Must add to ALL existing tasks
#    - Create utility script for bulk update

# 3. Update validate-specs.js:
#    - Add field validation in validateTask()

# 4. Update CLAUDE.md:
#    - Add field to Task Schema Reference

# 5. Update koder/schemas/task.schema.json

# 6. Test: Add invalid value, verify rejection

# 7. Validate
node koder/scripts/validate-all.js
```

--------------------------------------------------------------------------------

## 4. Validation Layers

```
┌─────────────────────────────────────────────────────────────────────────┐
│                       VALIDATION LAYERS                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  LAYER 1: STRUCTURAL (validate-specs.js)                                │
│  ───────────────────────────────────────                                │
│  ✓ JSON is valid                                                        │
│  ✓ Required fields present (id, name, time_hours)                       │
│  ✓ ID format correct (X.Y.Z)                                            │
│  ✓ Phase is "ui" or "backend"                                           │
│  ✓ No duplicate IDs                                                     │
│                                                                         │
│  LAYER 2: DEPENDENCIES (validate-dependencies.js)                       │
│  ────────────────────────────────────────────────                       │
│  ✓ All referenced IDs exist                                             │
│  ✓ No circular dependencies                                             │
│  ✓ Valid build order exists                                             │
│                                                                         │
│  LAYER 3: INTEGRITY (validate-integrity.js)                             │
│  ──────────────────────────────────────────                             │
│  ✓ Task counts match                                                    │
│  ✓ Hour totals match                                                    │
│  ✓ Checksums valid                                                      │
│                                                                         │
│  LAYER 4: SEMANTICS (validate-semantics.js)                             │
│  ──────────────────────────────────────────                             │
│  ⚠ UI data tasks depend on mock repo (heuristic)                        │
│  ⚠ API tasks are backend phase (heuristic)                              │
│  ⚠ Forms mention validation (heuristic)                                 │
│                                                                         │
│  Note: Layer 4 uses pattern matching - may have false positives         │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

--------------------------------------------------------------------------------

## 5. Tools Reference

### evaluate-change.js

Pre-change assessment. Run BEFORE making any change.

```bash
node koder/scripts/evaluate-change.js --type ADD_TASK --target 0.1
```

**Output includes:**
- Precondition checks
- Risk assessment
- Step-by-step procedure
- Required fields
- Warnings
- Confidence score

### impact.js

Dependency impact analysis. Shows what would be affected.

```bash
node koder/scripts/impact.js --task 0.0.3
node koder/scripts/impact.js --task 0.0.3 --action remove
```

**Output includes:**
- Target info
- Direct dependents
- Transitive dependents
- Impact summary
- Risk level

### spec-diff.js

Show changes between spec versions.

```bash
node koder/scripts/spec-diff.js              # vs last commit
node koder/scripts/spec-diff.js HEAD~3       # vs 3 commits ago
node koder/scripts/spec-diff.js main         # vs main branch
```

**Output includes:**
- Added tasks
- Removed tasks
- Modified tasks
- Hour changes

### validate-all.js

Run all validators in sequence.

```bash
node koder/scripts/validate-all.js
node koder/scripts/validate-all.js --strict  # Fail on warnings
```

### validate-semantics.js

Check semantic rules (heuristic).

```bash
node koder/scripts/validate-semantics.js
```

**Rules checked** (see koder/rules/semantic-rules.json):
- UI data tasks need mock repo dependency
- Layout tasks need auth context
- API tasks must be backend phase
- Supabase tasks must be backend phase

--------------------------------------------------------------------------------

## 6. Risk Matrix

| Change Type | No Dependents | 1-3 Dependents | 4+ Dependents |
|-------------|---------------|----------------|---------------|
| ADD_TASK | LOW | LOW | LOW |
| MODIFY_TASK | LOW | MEDIUM | HIGH |
| REMOVE_TASK | LOW | HIGH | CRITICAL |
| MODIFY_DEPS | LOW | MEDIUM | HIGH |
| ADD_FEATURE | MEDIUM | MEDIUM | MEDIUM |
| ADD_FIELD | HIGH | HIGH | HIGH |

--------------------------------------------------------------------------------

## 7. Rollback Procedures

### If validation fails after change:

```bash
# Option 1: Git restore
git checkout -- koder/versions/v0.010/spec.json

# Option 2: Git reset (if committed)
git reset --hard HEAD~1
```

### If change breaks execution order:

```bash
# 1. Identify the problem
node koder/scripts/next-tasks.js --phase ui

# 2. Check what changed
node koder/scripts/spec-diff.js

# 3. Fix dependencies
node koder/scripts/impact.js --task <broken-task>

# 4. Restore previous dependencies or add missing ones
```

--------------------------------------------------------------------------------

## 8. Semantic Rules

Rules are defined in `koder/rules/semantic-rules.json`:

```json
{
  "id": "ui-data-needs-mock-repo",
  "name": "UI data tasks need mock repository",
  "severity": "warning",
  "phase": "ui",
  "criteria_patterns": ["table", "list", "dashboard"],
  "required_dependency": "0.0.3"
}
```

**Severity levels:**
- `error`: Fails validation
- `warning`: Passes with warning
- `info`: Informational only

**Adding new rules:**

1. Edit `koder/rules/semantic-rules.json`
2. Define: id, name, severity, patterns, requirements
3. Test with `validate-semantics.js`

--------------------------------------------------------------------------------

## 9. Confidence Scoring

The system provides confidence scores (1-10) based on:

| Factor | Impact |
|--------|--------|
| Change type complexity | Base score |
| Validators passing | -3 if failing |
| Target exists | -2 if missing |
| Number of dependents | -1 per 3+ dependents |

**Interpretation:**
- 8-10: Proceed with confidence
- 6-7: Proceed with care
- 4-5: Review procedure carefully
- 1-3: Seek guidance before proceeding

--------------------------------------------------------------------------------

## 10. Common Mistakes

| Mistake | Prevention |
|---------|------------|
| Forgetting to update estimated_hours | validate-integrity.js warns |
| Creating circular dependency | validate-dependencies.js catches |
| Missing required field | validate-specs.js catches |
| Wrong phase assignment | validate-semantics.js warns |
| Removing task with dependents | impact.js --action remove |
| Typo in dependency ID | validate-dependencies.js catches |

--------------------------------------------------------------------------------

## 11. Checklist for Any Change

```
PRE-CHANGE
□ Run evaluate-change.js --type <TYPE> --target <ID>
□ Run validate-all.js (must pass)
□ Run impact.js if modifying/removing
□ Read and understand the procedure

EXECUTION
□ Follow procedure exactly
□ Update estimated_hours if hours changed
□ Use exact field names (no typos)
□ Include all required fields for new items

POST-CHANGE
□ Run validate-all.js (must pass)
□ Run spec-diff.js to verify changes
□ Run next-tasks.js to verify execution order
□ Commit with descriptive message
```

--------------------------------------------------------------------------------

*Last updated: 2025-11-22*
