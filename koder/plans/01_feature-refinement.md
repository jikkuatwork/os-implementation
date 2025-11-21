# Feature Refinement Plan - Comprehensive Fixes

**Created:** 2025-11-21
**Status:** Draft
**Estimated Total Time:** 8-10 hours
**Complexity:** Medium

---

## Executive Summary

This plan addresses 6 critical gaps identified in the feature evaluation system:

1. **Missing Critical Features** - Add 6 features (0.5, 0.6, 0.7, 0.2b, 1.8, 1.3.1)
2. **Temporal Coherence** - Fix parent/sub-features scattered across phases
3. **Dependency Standardization** - Replace string references with feature IDs
4. **Metadata Enhancement** - Add schema versioning and assumptions
5. **Phase Scope Revision** - Correct v0.010 timeline and scope
6. **Validation Infrastructure** - Build automated checks for data integrity

**Success Criteria:** All validation scripts pass with 0 errors.

---

## Validation Strategy

Before making changes, we'll create validation scripts that can verify completion:

### Validation Script 1: `validate-features.js`
**Purpose:** Validate JSON structure and feature completeness

**Checks:**
- ✅ All feature IDs are unique
- ✅ No orphaned dependencies (all deps reference real features)
- ✅ All required fields present (id, name, description, evaluation, etc.)
- ✅ Parent features have sub_features array
- ✅ Sub-features have parent_id reference
- ✅ Phase references are valid (v0.010-v0.050 or Deferred)
- ✅ No features in same phase have duplicate order values
- ✅ Time estimates in valid format (e.g., "2-3" or "2")

### Validation Script 2: `validate-dependencies.js`
**Purpose:** Verify dependency graph integrity

**Checks:**
- ✅ No circular dependencies (A→B→A)
- ✅ All dependency IDs exist as features
- ✅ Critical path calculation works
- ✅ Foundation features (0.x) have no dependencies on non-foundation
- ✅ Features don't depend on later-phase features

### Validation Script 3: `validate-temporal-coherence.js`
**Purpose:** Check parent/sub-feature phase alignment

**Checks:**
- ✅ If feature has is_parent=true and sub_features, all sub_features in same phase OR
- ✅ Parent has completion_strategy field if sub-features span phases
- ✅ No parent features marked as both parent and having individual phase assignment

### Validation Script 4: `validate-metadata.js`
**Purpose:** Verify metadata completeness

**Checks:**
- ✅ schema_version present
- ✅ last_updated is valid ISO date
- ✅ All phases have duration_weeks (not "12+")
- ✅ All cost_considerations reference existing feature IDs
- ✅ All stakeholder questions reference existing feature IDs

**Exit Code:** 0 = all checks pass, 1 = errors found

---

## Phase 1: Build Validation Infrastructure

**Estimated Time:** 1.5 hours
**Files Created:** 4 validation scripts
**Dependencies:** None

### Todo 1.1: Create validate-features.js

**Location:** `/Users/bluebox/Onesource/docs/specs/scripts/validate-features.js`

**Implementation Instructions:**

```javascript
// Pseudocode for weaker model:

// 1. Load features-evaluation.json
const data = require('../features-evaluation.json');

// 2. Extract all feature IDs into a Set
const allIds = new Set();
// Loop through feature_categories
// For each category, loop through features
// Add feature.id to allIds
// If feature has sub_features, loop and add sub_feature.id to allIds

// 3. Check for duplicate IDs
const seenIds = new Set();
const duplicates = [];
// Loop through all IDs, if seenIds.has(id), add to duplicates
// Report duplicates

// 4. Validate required fields for each feature
const requiredFields = ['id', 'name', 'description', 'evaluation', 'dependencies', 'recommendation_phase'];
const requiredEvalFields = ['effort', 'time_weeks', 'complexity', 'order', 'business_priority', 'risk_level'];
// For each feature, check each required field exists
// For evaluation object, check each required eval field exists

// 5. Validate parent/sub structure
// If is_parent === true, must have sub_features array
// If has sub_features, each must have required fields
// Each sub_feature should reference parent (implicit by structure)

// 6. Validate phase references
const validPhases = ['v0.010', 'v0.020', 'v0.030', 'v0.040', 'v0.050', 'Deferred'];
// For each feature, check recommendation_phase in validPhases

// 7. Validate time format
// time_weeks should match pattern: /^\d+(-\d+)?$/  (e.g., "2" or "2-3")

// 8. Exit with code 0 if all pass, 1 if errors
```

**Acceptance Criteria:**
- [ ] Script loads JSON without errors
- [ ] Reports duplicate IDs if any exist
- [ ] Reports missing required fields
- [ ] Validates evaluation object structure
- [ ] Checks parent/sub relationships
- [ ] Validates phase references
- [ ] Exits with proper exit code

### Todo 1.2: Create validate-dependencies.js

**Location:** `/Users/bluebox/Onesource/docs/specs/scripts/validate-dependencies.js`

**Implementation Instructions:**

```javascript
// Pseudocode:

// 1. Load features and extract all IDs (same as validate-features)

// 2. For each feature, check dependencies array
// For each dependency in feature.dependencies:
//   - If dependency not in allIds, report error
//   - Store for circular dependency check

// 3. Check for circular dependencies
// Build adjacency list: feature_id → [dependency_ids]
// For each feature, do depth-first search to detect cycles
// If cycle found, report the cycle path

// 4. Check foundation dependencies
// Features 0.1-0.9 should not depend on features 1.0+
// If found, report error

// 5. Check temporal dependencies
// For each feature, get its phase
// For each dependency, get its phase
// If dependency is in later phase, report error
// Phase order: v0.010 < v0.020 < v0.030 < v0.040 < v0.050 < Deferred

// 6. Calculate critical path (bonus)
// Topological sort, then longest path algorithm
// Report critical path features
```

**Acceptance Criteria:**
- [ ] Detects non-existent dependency references
- [ ] Detects circular dependencies
- [ ] Validates foundation isolation
- [ ] Checks temporal ordering
- [ ] Exits with proper exit code

### Todo 1.3: Create validate-temporal-coherence.js

**Location:** `/Users/bluebox/Onesource/docs/specs/scripts/validate-temporal-coherence.js`

**Implementation Instructions:**

```javascript
// Pseudocode:

// 1. Load features

// 2. For each parent feature (is_parent === true):
//   - Get parent's recommendation_phase
//   - Get all sub_features recommendation_phases
//   - If all sub_features in same phase as parent: OK
//   - Else if parent has completion_strategy field: OK
//   - Else: REPORT ERROR (temporal incoherence)

// 3. For each sub-feature:
//   - Check if it has parent_id or is in a parent's sub_features array
//   - If orphaned sub-feature found, report error

// 4. Report statistics:
//   - Number of parent features
//   - Number of temporally coherent parents
//   - Number of temporally incoherent parents
//   - List of incoherent parents with phase spread
```

**Acceptance Criteria:**
- [ ] Identifies parent features
- [ ] Checks phase alignment for sub-features
- [ ] Reports temporal incoherence errors
- [ ] Provides clear error messages with feature IDs

### Todo 1.4: Create validate-metadata.js

**Location:** `/Users/bluebox/Onesource/docs/specs/scripts/validate-metadata.js`

**Implementation Instructions:**

```javascript
// Pseudocode:

// 1. Load features

// 2. Check metadata object exists and has required fields:
//   - project, version, last_updated, description
//   - schema_version (NEW - will fail until Phase 4)
//   - last_reviewed (NEW - will fail until Phase 4)
//   - assumptions (NEW - will fail until Phase 4)

// 3. Validate dates are in ISO format
// Try parsing last_updated with new Date()
// If invalid, report error

// 4. Validate implementation_phases
// For each phase:
//   - Check has version, label, enabled, features array
//   - Check duration_weeks is a number (not "12+")
//   - Check all feature IDs in features array exist

// 5. Validate cost_considerations
// For each high_cost_feature:
//   - Check feature_id exists in features
//   - Check has name, cost_type, mitigation

// 6. Validate stakeholder_questions
// For each question:
//   - Check affects_features array
//   - Each feature ID in affects_features should exist
```

**Acceptance Criteria:**
- [ ] Validates metadata structure
- [ ] Checks date formats
- [ ] Validates implementation phases
- [ ] Verifies cost considerations
- [ ] Checks stakeholder questions

### Todo 1.5: Create validation runner script

**Location:** `/Users/bluebox/Onesource/docs/specs/scripts/validate-all.sh`

**Implementation:**

```bash
#!/bin/bash

echo "🔍 Running all validation scripts..."
echo ""

FAILED=0

echo "1️⃣ Validating features..."
node scripts/validate-features.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
echo "2️⃣ Validating dependencies..."
node scripts/validate-dependencies.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
echo "3️⃣ Validating temporal coherence..."
node scripts/validate-temporal-coherence.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
echo "4️⃣ Validating metadata..."
node scripts/validate-metadata.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
if [ $FAILED -eq 0 ]; then
  echo "✅ All validation checks passed!"
  exit 0
else
  echo "❌ Some validation checks failed. See errors above."
  exit 1
fi
```

**Acceptance Criteria:**
- [ ] Runs all 4 validation scripts
- [ ] Reports overall pass/fail status
- [ ] Returns proper exit code

### Todo 1.6: Run baseline validation

**Action:** Run validation scripts on current features-evaluation.json to document current state

**Command:**
```bash
cd /Users/bluebox/Onesource/docs/specs
bash scripts/validate-all.sh > validation-baseline.txt 2>&1
```

**Acceptance Criteria:**
- [ ] Baseline validation output saved
- [ ] Known errors documented (these will be fixed in later phases)

---

## Phase 2: Add Missing Critical Features

**Estimated Time:** 2.5 hours
**Files Modified:** features-evaluation.json
**Dependencies:** Phase 1 (validation scripts)

### Todo 2.1: Add Feature 0.5 - Investor Profile Management

**Location:** features-evaluation.json → feature_categories.foundation.features

**Implementation:**

1. Open features-evaluation.json
2. Navigate to: `feature_categories.foundation.features` array
3. Insert new feature object after 0.4 (before 1.1 features start):

```json
{
  "id": "0.5",
  "name": "Investor Profile & Thesis Management",
  "description": "Investors define their investment thesis, stage preferences, geography, and matching criteria",
  "evaluation": {
    "effort": "Medium",
    "time_weeks": "2-3",
    "complexity": "Medium",
    "order": 4,
    "business_priority": "Critical",
    "risk_level": "Low"
  },
  "dependencies": [
    "0.2",
    "0.3"
  ],
  "notes": "Required for theme alignment (1.6) and investor suggestions (1.7). Fields: investment thesis (text), preferred stages (array), industries (multi-select from taxonomy), geography preferences, check size range (min/max), anti-thesis (what they won't invest in), matching weights. Store as JSON in investor_profiles table.",
  "recommendation": "Must be built in Phase 1 before alignment scoring can work. Start simple with forms + CRUD, can enhance matching algorithm later.",
  "recommendation_phase": "v0.010"
}
```

**Validation:** Run `node scripts/validate-features.js` - should report no errors for 0.5

**Acceptance Criteria:**
- [ ] Feature 0.5 exists in foundation category
- [ ] All required fields present
- [ ] order=4 (after 0.4)
- [ ] Dependencies reference valid features (0.2, 0.3)
- [ ] recommendation_phase is "v0.010"
- [ ] Validation script passes

### Todo 2.2: Add Feature 0.6 - Document Processing Pipeline

**Implementation:**

Insert after 0.5:

```json
{
  "id": "0.6",
  "name": "Document Processing Pipeline",
  "description": "Extract text and structure from pitch decks (PDF/PPT) for AI analysis",
  "evaluation": {
    "effort": "Medium",
    "time_weeks": "1.5-2",
    "complexity": "Medium-High",
    "order": 5,
    "business_priority": "Critical",
    "risk_level": "Medium"
  },
  "dependencies": [
    "0.1"
  ],
  "notes": "Parse PDF and PPTX files, extract text content, handle OCR for scanned documents, chunk text for LLM context windows. Tech options: pdf-parse (simple), pdf.js (robust), LlamaParse (AI-powered), or Unstructured.io API. Must handle: multi-page PDFs, images with text, tables, charts. Output: structured JSON with slides array, each slide has text content + metadata (page number, images, etc.). Store extracted text in deal_documents table.",
  "recommendation": "Essential infrastructure for AI features (1.3, 1.5.2). Start with pdf-parse for MVP, can upgrade to LlamaParse if quality issues. Budget extra time for edge cases (password-protected PDFs, corrupted files, huge files >100MB).",
  "recommendation_phase": "v0.010"
}
```

**Validation:** Run `node scripts/validate-features.js`

**Acceptance Criteria:**
- [ ] Feature 0.6 exists in foundation category
- [ ] order=5 (after 0.5)
- [ ] Dependencies valid
- [ ] Validation passes

### Todo 2.3: Add Feature 0.7 - Notification & Email Infrastructure

**Implementation:**

Insert after 0.6:

```json
{
  "id": "0.7",
  "name": "Notification & Email Infrastructure",
  "description": "Send transactional emails and in-app notifications for deal flow events",
  "evaluation": {
    "effort": "Low-Medium",
    "time_weeks": "1-2",
    "complexity": "Low-Medium",
    "order": 6,
    "business_priority": "High",
    "risk_level": "Low"
  },
  "dependencies": [
    "0.1",
    "0.2"
  ],
  "notes": "Event triggers: new deal submitted, deal status changed, meeting scheduled, classification complete, monthly report ready. Two systems: 1) Email (transactional): Use Resend or SendGrid with React Email templates. 2) In-app notifications: Real-time using Supabase Realtime subscriptions. Store notifications in notifications table with read/unread status. Email templates: deal_submitted, deal_reviewed, meeting_invitation, monthly_report_ready.",
  "recommendation": "Build basic version in v0.010 (just email for deal submissions). Expand in v0.030 for monthly reports. In-app notifications can be v0.050 enhancement.",
  "recommendation_phase": "v0.010"
}
```

**Validation:** Run `node scripts/validate-features.js`

**Acceptance Criteria:**
- [ ] Feature 0.7 exists
- [ ] order=6
- [ ] Validation passes

### Todo 2.4: Expand Feature 0.2 to include RBAC details

**Implementation:**

1. Find feature 0.2 in features-evaluation.json
2. Update the `notes` field to explicitly include RBAC:

**Current notes:**
```
"notes": "Supabase Auth, RBAC, RLS policies, user profiles, organization management"
```

**Replace with:**
```json
"notes": "Supabase Auth for authentication. RBAC with roles: Platform Admin, Fund Admin, Fund Partner, Fund Analyst, Startup Founder, Startup Team Member, Antler Partner. RLS policies for multi-tenant data isolation (investors can only see their deals, startups can only see their submissions). User profiles table with role assignments. Organization/fund management (investors belong to funds, startups belong to organizations). Invitation system for team members."
```

3. Update time_weeks from "1-1.5" to "1.5-2" (to account for RBAC complexity)

**Validation:** Run `node scripts/validate-features.js`

**Acceptance Criteria:**
- [ ] Feature 0.2 notes expanded with RBAC details
- [ ] time_weeks updated to "1.5-2"
- [ ] Validation passes

### Todo 2.5: Add Feature 1.8 - Investor Deal Review Interface

**Location:** features-evaluation.json → feature_categories.deal_flow.features

**Implementation:**

1. Navigate to deal_flow category features array
2. Find feature 1.7 (Alternative Investor Suggestions)
3. Insert new feature 1.8 after 1.7:

```json
{
  "id": "1.8",
  "name": "Investor Deal Review Interface",
  "description": "VCs view, filter, search, and make decisions on submitted deals",
  "evaluation": {
    "effort": "Medium-High",
    "time_weeks": "3-4",
    "complexity": "Medium",
    "order": 3,
    "business_priority": "Critical",
    "risk_level": "Low"
  },
  "dependencies": [
    "1.1",
    "0.5",
    "0.4"
  ],
  "notes": "Core investor workflow. Features: List view with sortable columns (startup name, submitted date, industry, stage, alignment score), Detail view (pitch deck viewer, answers to questionnaire, AI classifications, team info), Filtering (by taxonomy tags, stage, score, date range, status), Search (full-text across startup name, description, answers), Decision workflow (status: New → Reviewing → Pass / Meeting Scheduled / Partner Review / Investment), Comments/notes on each deal, Tagging (custom tags per fund), Bulk actions (archive, tag, export). UI: Use shadcn/ui Table + Dialog + Command components.",
  "recommendation": "This is the primary interface VCs will use daily. Invest in UX. Progressive disclosure: list view is fast/scannable, detail view is comprehensive. Consider adding keyboard shortcuts (j/k for navigation, x for archive, etc.) for power users.",
  "recommendation_phase": "v0.010"
}
```

**Validation:** Run `node scripts/validate-features.js`

**Acceptance Criteria:**
- [ ] Feature 1.8 exists in deal_flow category
- [ ] order=3 (between deal submission and AI features)
- [ ] Dependencies include 0.5, 1.1, 0.4
- [ ] Validation passes

### Todo 2.6: Add Feature 1.3.1 - Lens Manual Review (as sub-feature)

**Location:** features-evaluation.json → feature_categories.deal_flow.features → find feature 1.3

**Implementation:**

1. Find feature 1.3 (Automated Deal Classification)
2. Note: 1.3 is NOT a parent feature currently
3. We need to convert it to a parent feature with sub-features
4. Save current 1.3 content
5. Replace with parent structure:

```json
{
  "id": "1.3",
  "name": "Automated Deal Classification (Taxonomy)",
  "description": "AI-powered classification of startups across multiple dimensions using LLM",
  "is_parent": true,
  "sub_features": [
    {
      "id": "1.3.1",
      "name": "AI Classification Engine",
      "description": "Core LLM-based classification across industries, business models, revenue models, technologies, and funding stage",
      "evaluation": {
        "effort": "High",
        "time_weeks": "3-4",
        "complexity": "High",
        "order": 3,
        "business_priority": "High",
        "risk_level": "Medium"
      },
      "dependencies": [
        "1.1",
        "0.6"
      ],
      "notes": "Use taxonomy.json structure for classification. LLM prompt engineering with examples. Multi-label classification with confidence scores. Store classifications in startup_classifications table. Initial accuracy target: 75-80%, improve over time with feedback.",
      "recommendation": "The core AI engine. Use GPT-4 or Claude for best accuracy, can downgrade to GPT-3.5 if cost is concern. Implement caching to avoid re-classifying unchanged pitch decks.",
      "recommendation_phase": "v0.020"
    },
    {
      "id": "1.3.2",
      "name": "Lens Manual Review (Investigate VC)",
      "description": "Intermediary step for Investigate VC to review and adjust AI classifications before finalization",
      "evaluation": {
        "effort": "Low",
        "time_weeks": "1",
        "complexity": "Low",
        "order": 4,
        "business_priority": "High",
        "risk_level": "Low"
      },
      "dependencies": [
        "1.3.1"
      ],
      "notes": "Investigate VC-specific feature. Shows AI suggestions with confidence scores. Allows manual override/adjustment. Approve/reject workflow. Can be bypassed by other funds (auto-approve setting). Temporary feature until AI confidence increases. UI: side-by-side view of AI suggestions vs manual selection.",
      "recommendation": "Build as toggleable feature. Configuration per fund: require_manual_review (boolean). Investigate VC sets to true, others set to false. This satisfies the 'Lens' requirement without forcing all customers to use it.",
      "recommendation_phase": "v0.020"
    }
  ],
  "evaluation": {
    "business_priority": "High",
    "has_sub_features": true
  },
  "recommendation_phase": "v0.020",
  "dependencies": []
}
```

**Important:** This modifies existing feature 1.3 structure. Original data is preserved in sub-features.

**Validation:**
- Run `node scripts/validate-features.js`
- Run `node scripts/validate-temporal-coherence.js` - should PASS (both sub-features in v0.020)

**Acceptance Criteria:**
- [ ] Feature 1.3 is now a parent feature
- [ ] Has 2 sub-features: 1.3.1 and 1.3.2
- [ ] Both sub-features in same phase (v0.020)
- [ ] Original 1.3 content preserved in 1.3.1
- [ ] New Lens feature is 1.3.2
- [ ] Temporal coherence validation passes

### Todo 2.7: Update implementation_phases to include new features

**Implementation:**

1. Navigate to implementation_phases array
2. Find v0.010 phase
3. Update features array to include new foundation features:

**Current v0.010 features:**
```json
"features": [
  "0.1",
  "0.2",
  "0.3",
  "0.4",
  "1.1",
  "3.1.2"
]
```

**Replace with:**
```json
"features": [
  "0.1",
  "0.2",
  "0.3",
  "0.4",
  "0.5",
  "0.6",
  "0.7",
  "1.1",
  "1.8",
  "3.1.2"
]
```

4. Update duration_weeks from 16 to 22:

```json
"duration_weeks": 22,
"duration_months": 5.5,
```

5. Update deliverable to be more specific:

```json
"deliverable": "Functional platform where startups can submit deals with pitch decks, investors can review/filter/decide on deals, and track basic investment entry points. Includes document processing pipeline and investor profile management."
```

6. Update v0.020 to reference sub-features:

**Current v0.020 features:**
```json
"features": [
  "1.3",
  "1.5.2",
  "1.6"
]
```

**Replace with:**
```json
"features": [
  "1.3.1",
  "1.3.2",
  "1.5.2",
  "1.6"
]
```

**Validation:** Run `node scripts/validate-metadata.js`

**Acceptance Criteria:**
- [ ] v0.010 includes all new foundation features (0.5, 0.6, 0.7, 1.8)
- [ ] v0.010 duration updated to 22 weeks
- [ ] v0.020 references sub-features not parent
- [ ] Validation passes

---

## Phase 3: Fix Parent/Sub Temporal Coherence

**Estimated Time:** 1.5 hours
**Files Modified:** features-evaluation.json
**Dependencies:** Phase 2

**Strategy:** Flatten parent features 1.5 and 3.1 whose sub-features span multiple phases

### Todo 3.1: Flatten Feature 1.5 (Advanced Startup Analysis)

**Current Structure:**
```
1.5 (parent)
├─ 1.5.1 Team Skill Mapping → Deferred
├─ 1.5.2 Pitch Deck Assessment → v0.020
└─ 1.5.3 Fundraising Benchmarking → v0.050
```

**Problem:** Sub-features span 3 different phases

**Solution:** Convert to standalone features with semantic grouping

**Implementation:**

1. Find feature 1.5 in deal_flow category
2. Delete the entire 1.5 parent object
3. Replace with 3 standalone features (1.9, 1.10, 1.11):

```json
{
  "id": "1.9",
  "name": "Team Skill Mapping",
  "description": "Analyze startup team composition to identify strengths and gaps",
  "evaluation": {
    "effort": "Medium-High",
    "time_weeks": "2-3",
    "complexity": "Medium-High",
    "order": 8,
    "business_priority": "Medium",
    "risk_level": "Medium"
  },
  "dependencies": [
    "1.1"
  ],
  "notes": "LinkedIn scraping, skill extraction, analysis. External API integration, NLP for skill extraction. LinkedIn API access may be limited. Semantic group: Advanced Startup Analysis.",
  "recommendation": "Consider for v2 unless investors strongly request it. Can start simple with manual team entry.",
  "recommendation_phase": "Deferred",
  "semantic_group": "Advanced Startup Analysis",
  "related_features": ["1.10", "1.11"]
},
{
  "id": "1.10",
  "name": "Pitch Deck Quality Assessment",
  "description": "Evaluate pitch deck completeness and provide improvement suggestions",
  "evaluation": {
    "effort": "Medium-High",
    "time_weeks": "2-3",
    "complexity": "Medium-High",
    "order": 4,
    "business_priority": "High",
    "risk_level": "Medium"
  },
  "dependencies": [
    "0.6",
    "1.3.1"
  ],
  "notes": "Document analysis, section detection, feedback generation. Overlaps with classification work. Helps both investors and startups. Semantic group: Advanced Startup Analysis.",
  "recommendation": "Include in MVP. Helps investors quickly assess applications and helps startups improve. Can start simple and enhance over time.",
  "recommendation_phase": "v0.020",
  "semantic_group": "Advanced Startup Analysis",
  "related_features": ["1.9", "1.11"]
},
{
  "id": "1.11",
  "name": "Fundraising Round Benchmarking",
  "description": "Compare startup's valuation and terms against market benchmarks",
  "evaluation": {
    "effort": "High",
    "time_weeks": "3-4",
    "complexity": "High",
    "order": 9,
    "business_priority": "High",
    "risk_level": "Medium-High"
  },
  "dependencies": [
    "1.1",
    "3.1.2"
  ],
  "notes": "Data sourcing, integration, statistical analysis. Data quality, normalization, statistical methods. Data availability and cost uncertain. Requires Crunchbase/PitchBook subscription. Semantic group: Advanced Startup Analysis.",
  "recommendation": "High value but can wait for v2. Focus MVP on core deal flow. Benchmark data may be expensive or hard to source.",
  "recommendation_phase": "v0.050",
  "semantic_group": "Advanced Startup Analysis",
  "related_features": ["1.9", "1.10"]
}
```

4. Update implementation_phases:
   - v0.020: Replace "1.5.2" with "1.10"
   - v0.050: Add "1.11" to features array
   - Deferred features list: Add "1.9"

**Note:** Feature IDs changed from 1.5.x to 1.9, 1.10, 1.11 to avoid confusion

**Validation:** Run `node scripts/validate-temporal-coherence.js` - should show improvement

**Acceptance Criteria:**
- [ ] Feature 1.5 no longer exists
- [ ] Features 1.9, 1.10, 1.11 exist as standalone
- [ ] Each has semantic_group field
- [ ] Each has related_features array
- [ ] Implementation phases updated
- [ ] Temporal coherence validation passes

### Todo 3.2: Flatten Feature 3.1 (Investment Management)

**Current Structure:**
```
3.1 (parent)
├─ 3.1.1 AI Company Intelligence → Deferred
└─ 3.1.2 Investment Entry Point Tracking → v0.010
```

**Problem:** Sub-features span 2 different phases (v0.010 and Deferred)

**Solution:** Keep 3.1.2 as is, extract 3.1.1 as standalone 3.4

**Implementation:**

1. Find feature 3.1 in portfolio_management category
2. Extract 3.1.2 as standalone feature (keep same ID):

```json
{
  "id": "3.1",
  "name": "Investment Entry Point Tracking",
  "description": "Record and track all investment transactions and terms",
  "evaluation": {
    "effort": "High",
    "time_weeks": "3-4",
    "complexity": "High",
    "order": 2,
    "business_priority": "Critical",
    "risk_level": "Medium"
  },
  "dependencies": [
    "0.2",
    "0.3",
    "1.1"
  ],
  "notes": "Complex data model for various investment types. Forms + calculations + data model. Financial calculations, multiple instrument types (equity, convertible notes, SAFE). Complex financial logic must be correct. Support multiple rounds per company.",
  "recommendation": "Build in parallel with deal flow. VCs need this from day one to track investments. Can start with equity only, add convertibles later.",
  "recommendation_phase": "v0.010"
}
```

Note: Renamed from 3.1.2 to 3.1 (no longer sub-feature)

3. Create new standalone feature 3.4:

```json
{
  "id": "3.4",
  "name": "AI Company Intelligence",
  "description": "Automatically gather and analyze information on portfolio companies",
  "evaluation": {
    "effort": "Medium-High",
    "time_weeks": "2-3",
    "complexity": "Medium-High",
    "order": 15,
    "business_priority": "Medium",
    "risk_level": "Medium"
  },
  "dependencies": [
    "3.1"
  ],
  "notes": "Web scraping, API integration, LLM summarization. Multiple data sources, scraping challenges. Scraping reliability, API rate limits. Auto-fetch company info from LinkedIn, website, Crunchbase, news sources.",
  "recommendation": "v2 feature. Start with manual company entry. AI enhancement can come later.",
  "recommendation_phase": "Deferred",
  "semantic_group": "Portfolio Intelligence",
  "related_features": ["3.1", "3.2", "3.3"]
}
```

4. Update implementation_phases v0.010:
   - Replace "3.1.2" with "3.1"

**Validation:** Run `node scripts/validate-temporal-coherence.js`

**Acceptance Criteria:**
- [ ] Old parent 3.1 no longer exists
- [ ] Feature 3.1 is now the standalone investment tracking (was 3.1.2)
- [ ] Feature 3.4 is AI company intelligence (was 3.1.1)
- [ ] Implementation phases updated
- [ ] Temporal coherence validation passes with 0 errors

### Todo 3.3: Update Feature 2.1 notes (already coherent, just document)

**Current Structure:**
```
2.1 (parent) → v0.030
├─ 2.1.1 Standard KPI → v0.030
├─ 2.1.2 Custom KPI → v0.030
└─ 2.1.3 Accounting Integration → Deferred
```

**Problem:** 2.1.3 is in different phase (Deferred) from parent

**Solution:** Extract 2.1.3 as standalone feature 2.4

**Implementation:**

1. Find feature 2.1 in startup_dashboard category
2. Remove 2.1.3 from sub_features array
3. Keep only 2.1.1 and 2.1.2 as sub-features
4. Create new standalone feature 2.4:

```json
{
  "id": "2.4",
  "name": "Accounting Integration (QuickBooks/Xero)",
  "description": "Automatically sync financial data from accounting systems",
  "evaluation": {
    "effort": "Very High",
    "time_weeks": "3-5",
    "complexity": "Very High",
    "order": 16,
    "business_priority": "Medium",
    "risk_level": "High"
  },
  "dependencies": [
    "2.1.1",
    "0.2"
  ],
  "notes": "OAuth, API integration, data mapping, error handling. Marked as '?' in requirements for complexity. Third-party APIs, data synchronization, edge cases. API complexity, vendor dependencies. Related to KPI tracking but too complex for MVP.",
  "recommendation": "Defer to v2 or v3. Start with manual CSV import instead. Integration is complex and risky. The '?' notation suggests uncertainty about feasibility. Consider using an aggregator like Plaid or Finch if pursued.",
  "recommendation_phase": "Deferred",
  "semantic_group": "KPI & Metrics",
  "related_features": ["2.1.1", "2.1.2"]
}
```

5. Update parent 2.1 to remove reference to 2.1.3

**Validation:** Run `node scripts/validate-temporal-coherence.js`

**Acceptance Criteria:**
- [ ] Feature 2.1 only has 2 sub-features (2.1.1, 2.1.2)
- [ ] Both sub-features in v0.030 (same as parent)
- [ ] Feature 2.4 exists as standalone (was 2.1.3)
- [ ] Temporal coherence validation passes

---

## Phase 4: Standardize Dependency References

**Estimated Time:** 2 hours
**Files Modified:** features-evaluation.json
**Dependencies:** Phase 3

**Strategy:** Replace all string-based dependencies with feature IDs

### Todo 4.1: Create dependency mapping table

**Action:** Document all string dependencies and their ID equivalents

**Create file:** `/Users/bluebox/Onesource/docs/specs/scripts/dependency-mapping.json`

```json
{
  "string_to_id": {
    "Authentication": "0.2",
    "Database schema": "0.3",
    "File storage": "0.1",
    "Pitch deck processing": "0.6",
    "Investor profiles": "0.5",
    "AI infrastructure": "0.1",
    "Startup profiles": "1.1",
    "Portfolio management basic structure": "3.1",
    "OAuth infrastructure": "0.2",
    "Benchmark data sources (Crunchbase, etc.)": null,
    "Investor database": "0.5",
    "All core features complete": null,
    "All data systems in place": null
  },
  "notes": {
    "null_values": "These are external dependencies or meta-dependencies, not feature IDs. Keep as strings or create special 'external_dependencies' array."
  }
}
```

**Acceptance Criteria:**
- [ ] Mapping file created
- [ ] All string dependencies identified
- [ ] ID equivalents documented

### Todo 4.2: Update all dependency arrays to use IDs

**Implementation:**

For each feature in features-evaluation.json:

1. Read current dependencies array
2. For each dependency string:
   - If it maps to an ID, replace with ID
   - If it's external (like "Benchmark data sources"), move to new field: `external_dependencies`
3. Ensure dependencies array only contains feature IDs

**Example transformation:**

**Before:**
```json
{
  "id": "1.1",
  "dependencies": [
    "Authentication",
    "Database schema",
    "File storage"
  ]
}
```

**After:**
```json
{
  "id": "1.1",
  "dependencies": [
    "0.2",
    "0.3",
    "0.1"
  ]
}
```

**Another example with external deps:**

**Before:**
```json
{
  "id": "1.11",
  "dependencies": [
    "Benchmark data sources (Crunchbase, etc.)"
  ]
}
```

**After:**
```json
{
  "id": "1.11",
  "dependencies": [
    "1.1",
    "3.1"
  ],
  "external_dependencies": [
    "Crunchbase or PitchBook subscription",
    "Market benchmark data API"
  ]
}
```

**Features to update:**
- 1.1: ["Authentication", "Database schema", "File storage"] → ["0.2", "0.3", "0.1"]
- 1.3.1: ["Pitch deck processing"] → ["0.6"] (already added "1.1" in Phase 2)
- 1.6: ["Investor profiles"] → add "0.5"
- 1.7: ["Investor database"] → add "0.5"
- 2.1.1: ["Startup profiles", "Authentication"] → ["1.1", "0.2"]
- 3.1: ["Authentication", "Startup profiles"] → ["0.2", "1.1"] (already updated in Phase 3)
- All features: Scan for any remaining string dependencies

**Validation:** Run `node scripts/validate-dependencies.js`

**Acceptance Criteria:**
- [ ] All dependencies arrays contain only feature IDs (0.x, 1.x, 2.x, 3.x, 4.x)
- [ ] No string-based dependencies remain
- [ ] External dependencies moved to external_dependencies field
- [ ] Validation script passes with 0 errors

### Todo 4.3: Add dependency validation to CI

**Create file:** `/Users/bluebox/Onesource/docs/specs/.github/workflows/validate.yml` (for future)

**Content:**
```yaml
name: Validate Features JSON

on:
  push:
    paths:
      - 'features-evaluation.json'
  pull_request:
    paths:
      - 'features-evaluation.json'

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Run validation scripts
        run: |
          cd scripts
          bash validate-all.sh
```

**Note:** This is for future use if repo is on GitHub. For now, just document it.

**Acceptance Criteria:**
- [ ] CI workflow file created (even if not active yet)
- [ ] Documents validation process for team

---

## Phase 5: Enhance Metadata

**Estimated Time:** 1 hour
**Files Modified:** features-evaluation.json
**Dependencies:** Phase 4

### Todo 5.1: Add schema versioning to metadata

**Implementation:**

1. Navigate to metadata object in features-evaluation.json
2. Add new fields:

**Current:**
```json
{
  "metadata": {
    "project": "Onesource",
    "version": "1.0.0",
    "last_updated": "2025-11-18",
    "description": "Feature evaluation matrix for Onesource deal flow and portfolio management platform"
  }
}
```

**Replace with:**
```json
{
  "metadata": {
    "project": "Onesource",
    "version": "1.0.0",
    "schema_version": "2.0.0",
    "last_updated": "2025-11-21",
    "last_reviewed": "2025-11-21",
    "description": "Feature evaluation matrix for Onesource deal flow and portfolio management platform",
    "status": "reviewed",
    "reviewers": [
      "Project Lead",
      "Gemini 3",
      "Grok 4.1",
      "Claude Sonnet 4.5"
    ],
    "assumptions": [
      "Supabase for backend (Auth + Database + Storage + Edge Functions)",
      "Next.js 14+ with App Router for frontend",
      "Tailwind CSS + shadcn/ui for UI components",
      "2-person development team (1 senior full-stack, 1 mid-level)",
      "Investigate VC is pilot customer and primary stakeholder",
      "Access to OpenAI or Anthropic API for LLM features",
      "Vercel for hosting and deployment",
      "Development environment: MacOS/Linux recommended"
    ],
    "changelog": [
      {
        "version": "2.0.0",
        "date": "2025-11-21",
        "changes": [
          "Added 6 missing critical features (0.5, 0.6, 0.7, 1.8, 1.3.1, 1.3.2)",
          "Flattened parent features 1.5 and 3.1 for temporal coherence",
          "Standardized all dependency references to use feature IDs",
          "Enhanced metadata with schema versioning and assumptions",
          "Revised v0.010 timeline from 16 to 22 weeks",
          "Added semantic_group and related_features fields",
          "Split feature 1.3 into sub-features with Lens review step"
        ]
      },
      {
        "version": "1.0.0",
        "date": "2025-11-18",
        "changes": [
          "Initial feature evaluation based on brain-dump.csv",
          "Created 5 feature categories with 21 features",
          "Defined 5 implementation phases",
          "Added risk-value matrix and cost considerations"
        ]
      }
    ]
  }
}
```

**Acceptance Criteria:**
- [ ] schema_version added (2.0.0)
- [ ] last_reviewed updated to current date
- [ ] status set to "reviewed"
- [ ] reviewers array populated
- [ ] assumptions array with 8+ items
- [ ] changelog with version history

### Todo 5.2: Fix v0.050 duration from "12+" to specific number

**Implementation:**

1. Find v0.050 in implementation_phases
2. Update duration:

**Current:**
```json
{
  "version": "v0.050",
  "duration_weeks": "12+",
  ...
}
```

**Replace with:**
```json
{
  "version": "v0.050",
  "label": "Enhancements",
  "enabled": true,
  "duration_weeks": 14,
  "duration_months": 3.5,
  "team_size": 2,
  "features": [
    "1.2",
    "1.4",
    "1.11",
    "2.3",
    "1.7",
    "4.2"
  ],
  "deliverable": "Additional value-add features based on customer feedback",
  "notes": "This phase is more flexible and may be reordered based on actual customer requests after v0.040 launches. Features like 1.2 (Antler-specific) depend on partnership status."
}
```

Note: Updated to include 1.11 (was 1.5.3)

**Acceptance Criteria:**
- [ ] duration_weeks is a number (14, not "12+")
- [ ] duration_months calculated (3.5)
- [ ] features array updated with flattened IDs
- [ ] notes added explaining flexibility

### Todo 5.3: Add deferred_features section to metadata

**Implementation:**

After implementation_phases array, add new section:

```json
{
  "deferred_features": {
    "description": "Features not scheduled for initial phases, pending business validation or technical feasibility",
    "features": [
      {
        "id": "1.9",
        "name": "Team Skill Mapping",
        "reason": "Requires LinkedIn API access which may be restricted. Manual team entry is acceptable for MVP.",
        "reconsider_when": "After v0.040 if investors specifically request automated skill analysis"
      },
      {
        "id": "2.4",
        "name": "Accounting Integration (QuickBooks/Xero)",
        "reason": "Very high complexity and risk. OAuth maintenance, data normalization across platforms is ongoing burden.",
        "reconsider_when": "After v0.050 if multiple customers request it and are willing to pay premium"
      },
      {
        "id": "3.4",
        "name": "AI Company Intelligence",
        "reason": "Web scraping is brittle. Manual company entry is acceptable initially.",
        "reconsider_when": "After portfolio management is stable and customers request automation"
      },
      {
        "id": "4.1",
        "name": "IP Review Module",
        "reason": "Requires specialized legal/patent expertise. Very niche use case.",
        "reconsider_when": "If deep tech/biotech funds become major customer segment"
      },
      {
        "id": "4.3",
        "name": "AI-Generated Pitch Materials",
        "reason": "Quality expectations will be extremely high. Complex design + AI generation.",
        "reconsider_when": "Consider partnership with Pitch or Beautiful.ai instead of building"
      }
    ]
  }
}
```

**Acceptance Criteria:**
- [ ] deferred_features section added
- [ ] All Deferred features documented with reasons
- [ ] reconsider_when provides guidance

### Todo 5.4: Update total feature count in query tool

**Implementation:**

Update `/Users/bluebox/Onesource/docs/specs/query-features.js`:

Find the feature counting logic and ensure it counts:
- Standalone features
- Sub-features (not parent features)
- Correctly excludes parents that have sub_features

**Current count:** 20 features
**New count:** Should be 26 features (after adding 0.5, 0.6, 0.7, 1.8, 1.3.2, 2.4, 3.4, and flattening 1.9, 1.10, 1.11)

**Acceptance Criteria:**
- [ ] Query tool counts features correctly
- [ ] `node query-features.js --summary` shows updated count

**Validation:** Run `node scripts/validate-metadata.js`

---

## Phase 6: Update Documentation

**Estimated Time:** 1.5 hours
**Files Modified:** Multiple documentation files
**Dependencies:** Phase 5

### Todo 6.1: Update CLAUDE.md with new feature structure

**File:** `/Users/bluebox/Onesource/docs/specs/CLAUDE.md`

**Implementation:**

1. Find the "Data Structure - features-evaluation.json" section
2. Update the "Key Concepts" subsection:

**Add after point 3 (Version Scheme):**

```markdown
4. **Flattened Features for Temporal Coherence:**
   - Parent/sub-feature relationships only used when all children ship in same phase
   - Features that were sub-features but span multiple phases are now standalone
   - Use `semantic_group` and `related_features` fields to show conceptual relationships
   - Example: Features 1.9, 1.10, 1.11 are all in semantic group "Advanced Startup Analysis"

5. **Dependency Types:**
   - `dependencies` array contains only feature IDs (e.g., "0.2", "1.1")
   - `external_dependencies` array for third-party services/APIs
   - All internal dependencies must reference existing features

6. **New Foundation Features:**
   - 0.5 - Investor Profile Management (required for alignment scoring)
   - 0.6 - Document Processing Pipeline (required for AI features)
   - 0.7 - Notification & Email Infrastructure (required for user engagement)
   - 1.8 - Investor Deal Review Interface (core VC workflow)
```

3. Update the total feature count:

**Find:** "21 total features"
**Replace with:** "26 total features (20 standalone + 6 sub-features)"

**Acceptance Criteria:**
- [ ] CLAUDE.md updated with new concepts
- [ ] Feature count updated
- [ ] New foundation features documented

### Todo 6.2: Update feature specification document

**File:** `/Users/bluebox/Onesource/docs/specs/docs/01-feature-specification.md`

**Implementation:**

1. Add new section after "Feature Categories" for foundation features:

```markdown
### 0. Foundation

Core infrastructure required for all features.

#### 0.5 Investor Profile & Thesis Management
**Purpose:** Investors define their investment criteria for automated matching

**Core Capabilities:**
- Define investment thesis (free text)
- Set stage preferences (Pre-seed, Seed, Series A, etc.)
- Select preferred industries (multi-select from taxonomy)
- Set geography preferences (regions, countries)
- Define check size range (min/max investment amount)
- Specify anti-thesis (what they won't invest in)
- Weight matching criteria (which factors matter most)

**Value:** Enables automated deal matching and theme alignment scoring

#### 0.6 Document Processing Pipeline
**Purpose:** Extract structured data from pitch decks for AI analysis

**Core Capabilities:**
- Parse PDF and PPTX files
- Extract text content per slide
- Handle OCR for scanned documents
- Chunk text for LLM context windows
- Store extracted content with metadata
- Handle edge cases (password protection, corruption, large files)

**Value:** Foundation for all AI-powered features (classification, assessment, etc.)

#### 0.7 Notification & Email Infrastructure
**Purpose:** Keep users engaged with timely notifications

**Core Capabilities:**
- Transactional email delivery (deal submitted, status changed, etc.)
- In-app notification system
- Email templates for common events
- Notification preferences management
- Delivery tracking and retry logic

**Value:** User engagement and platform stickiness

#### 1.8 Investor Deal Review Interface
**Purpose:** Primary workflow for VCs to review and decide on deals

**Core Capabilities:**
- List view with sorting and filtering
- Detail view with pitch deck viewer
- Full-text search across all deal data
- Decision workflow (Pass/Meeting/Partner Review/Invest)
- Comments and internal notes
- Custom tagging per fund
- Bulk actions (archive, export, tag)
- Keyboard shortcuts for power users

**Value:** Core daily interface for investors - must be fast and intuitive
```

2. Update section 1.3 to reflect sub-features:

**Find:** "1.3 Automated Deal Classification (Taxonomy)"
**Replace with:**

```markdown
#### 1.3 Automated Deal Classification (Taxonomy)

##### 1.3.1 AI Classification Engine
**Purpose:** Core LLM-based multi-label classification

**Core Capabilities:**
- Classify across 5 dimensions (industry, business model, revenue model, technology, funding stage)
- Use taxonomy.json as classification schema
- Multi-label classification with confidence scores
- Handle ambiguous cases gracefully
- Cache results to avoid re-processing unchanged decks

**Value:** Saves hours of manual categorization per deal

##### 1.3.2 Lens Manual Review (Investigate VC)
**Purpose:** Quality control step for AI classifications

**Core Capabilities:**
- Review AI suggestions before finalization
- See confidence scores for each classification
- Manually override/adjust categories
- Approve/reject workflow
- Configurable per fund (can be bypassed)

**Value:** Builds trust in AI system while accuracy improves over time
```

3. Update "Advanced Startup Analysis" section with flattened features:

**Replace section 1.5 with:**

```markdown
#### Advanced Startup Analysis Features

##### 1.9 Team Skill Mapping (Deferred)
[Content from 1.5.1]

##### 1.10 Pitch Deck Quality Assessment
[Content from 1.5.2]

##### 1.11 Fundraising Round Benchmarking
[Content from 1.5.3]

*Note: These features are conceptually related (semantic group: "Advanced Startup Analysis") but ship in different phases based on priority and complexity.*
```

**Acceptance Criteria:**
- [ ] New foundation features documented
- [ ] Feature 1.3 split into sub-features
- [ ] Features 1.9, 1.10, 1.11 documented as standalone
- [ ] Semantic grouping explained

### Todo 6.3: Create dependency graph visualization

**File:** `/Users/bluebox/Onesource/docs/specs/docs/04-dependency-graph.md`

**Implementation:**

Create new file with Mermaid diagram:

```markdown
# Feature Dependency Graph

This document visualizes the dependency relationships between features.

## Critical Path (Foundation → Core Features)

```mermaid
graph TD
    %% Foundation Layer
    0.1[0.1 Project Setup] --> 0.2[0.2 Auth & RBAC]
    0.1 --> 0.3[0.3 Database Schema]
    0.1 --> 0.4[0.4 UI Components]
    0.1 --> 0.6[0.6 Document Processing]
    0.1 --> 0.7[0.7 Notifications]

    0.2 --> 0.5[0.5 Investor Profiles]
    0.3 --> 0.5

    %% Core Deal Flow
    0.2 --> 1.1[1.1 Deal Submission]
    0.3 --> 1.1
    0.6 --> 1.1

    0.5 --> 1.8[1.8 Review Interface]
    1.1 --> 1.8
    0.4 --> 1.8

    %% Investment Tracking
    0.2 --> 3.1[3.1 Investment Tracking]
    0.3 --> 3.1
    1.1 --> 3.1

    %% AI Features (Phase 2)
    0.6 --> 1.3.1[1.3.1 AI Classification]
    1.1 --> 1.3.1

    1.3.1 --> 1.3.2[1.3.2 Lens Review]
    1.3.1 --> 1.10[1.10 Pitch Assessment]

    0.5 --> 1.6[1.6 Theme Alignment]
    1.3.1 --> 1.6

    %% Startup Dashboard (Phase 3)
    0.2 --> 2.1.1[2.1.1 Standard KPIs]
    1.1 --> 2.1.1

    2.1.1 --> 2.1.2[2.1.2 Custom KPIs]
    2.1.1 --> 2.2[2.2 Monthly Reports]

    %% Portfolio Management (Phase 4)
    3.1 --> 3.2[3.2 Valuation Tracking]
    3.1 --> 3.3[3.3 Portfolio Dashboard]
    3.2 --> 3.3

    %% Style
    classDef foundation fill:#e1f5ff,stroke:#0288d1
    classDef critical fill:#fff3e0,stroke:#f57c00
    classDef ai fill:#f3e5f5,stroke:#7b1fa2

    class 0.1,0.2,0.3,0.4,0.5,0.6,0.7 foundation
    class 1.1,1.8,3.1 critical
    class 1.3.1,1.3.2,1.10,1.6 ai
```

## Phase Dependencies

**v0.010 (Foundation + Core)**
- No external dependencies
- All features depend on 0.1 (Project Setup)
- 1.8 depends on 1.1 completing first
- Can parallelize: (0.2, 0.3, 0.4, 0.6, 0.7) and (1.1 after foundation)

**v0.020 (AI Features)**
- Depends on v0.010 completion
- 1.3.1 is critical path (blocks 1.3.2, 1.10, 1.6)
- 1.10 and 1.6 can be developed in parallel

**v0.030 (Startup Dashboard)**
- Depends on v0.010 (needs 1.1 for startup data)
- Can develop in parallel with v0.020
- 2.1.1 blocks 2.1.2 and 2.2

**v0.040 (Portfolio Management)**
- Depends on v0.010 (needs 3.1)
- Can develop in parallel with v0.030
- Linear dependency: 3.1 → 3.2 → 3.3

## Critical Path Analysis

**Longest dependency chain (determines minimum project duration):**

```
0.1 (1w) → 0.2 (2w) → 0.5 (2.5w) → 1.8 (3.5w) → v0.020 AI → v0.030 Dashboard
Total: ~11 weeks for foundation + core, then 18 more weeks for phases 2-4
Minimum project duration: 29 weeks (7.25 months)
```

**Parallelization Opportunities:**

Phase 1 can be parallelized as:
- Track 1: 0.1 → 0.2 → 0.5 → 1.8 (9 weeks)
- Track 2: 0.1 → 0.3 → 3.1 (6.5 weeks)
- Track 3: 0.1 → 0.6 → 1.1 (4.5 weeks)
- Track 4: 0.1 → 0.4 (2.5 weeks)
- Track 5: 0.1 → 0.7 (3 weeks)

With 2 developers, realistic timeline: ~11-12 weeks for Phase 1

## External Dependencies

Features with external service dependencies:

- **1.3.1 AI Classification** - OpenAI or Anthropic API
- **1.11 Fundraising Benchmarking** - Crunchbase or PitchBook subscription
- **2.4 Accounting Integration** - QuickBooks/Xero OAuth access
- **1.9 Team Skill Mapping** - LinkedIn API access (restricted)
- **3.4 AI Company Intelligence** - Web scraping services or Clearbit API

*These external dependencies may introduce delays or require vendor negotiations.*
```

**Acceptance Criteria:**
- [ ] Dependency graph document created
- [ ] Mermaid diagram renders correctly
- [ ] Critical path documented
- [ ] Parallelization opportunities identified
- [ ] External dependencies listed

### Todo 6.4: Update README with validation instructions

**File:** `/Users/bluebox/Onesource/docs/specs/README.md` (create if doesn't exist)

**Implementation:**

Create comprehensive README:

```markdown
# Onesource Features Specification

Interactive feature evaluation and planning system for the Onesource platform.

## Quick Start

### View Features (Web)
```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

### Query Features (CLI)
```bash
node query-features.js --summary
node query-features.js --phase v0.010
node query-features.js --priority Critical
```

### Validate Features (Development)
```bash
cd scripts
bash validate-all.sh
```

## Validation Scripts

The project includes automated validation to ensure data integrity:

- **validate-features.js** - Structure and completeness
- **validate-dependencies.js** - Dependency graph integrity
- **validate-temporal-coherence.js** - Parent/sub-feature phase alignment
- **validate-metadata.js** - Metadata completeness

Run all validations:
```bash
bash scripts/validate-all.sh
```

## Feature Structure

### Schema Version: 2.0.0

**Total Features:** 26 (20 standalone + 6 sub-features)

**Categories:**
- Foundation (7 features): Core infrastructure
- Deal Flow (9 features): Investor-side deal intake and analysis
- Startup Dashboard (4 features): Startup-side KPI tracking and reporting
- Portfolio Management (4 features): Post-investment tracking
- Future Opportunities (3 features): Deferred enhancements

**Phases:**
- v0.010 (22 weeks): Foundation + Core Deal Flow + Basic Portfolio
- v0.020 (8 weeks): AI & Insights
- v0.030 (5 weeks): Startup Dashboard
- v0.040 (5 weeks): Portfolio Management
- v0.050 (14 weeks): Enhancements

**Total MVP Timeline:** 54 weeks (~13.5 months)

## Key Concepts

### Temporal Coherence
Parent features only exist when all sub-features ship in the same phase. Features conceptually related but shipping in different phases use `semantic_group` field instead.

### Dependency Types
- `dependencies`: Array of feature IDs (internal dependencies)
- `external_dependencies`: Array of third-party services/APIs

### Semantic Grouping
Related features use:
- `semantic_group`: Conceptual category (e.g., "Advanced Startup Analysis")
- `related_features`: Array of related feature IDs

## Making Changes

1. **Before editing:** Run baseline validation
   ```bash
   bash scripts/validate-all.sh
   ```

2. **Edit features-evaluation.json**

3. **After editing:** Validate changes
   ```bash
   bash scripts/validate-all.sh
   ```

4. **Update documentation** if structure changes

5. **Commit both JSON and docs together**

## Architecture Decisions

### Why Flatten Parent Features?
Parent features with sub-features spanning multiple phases create ambiguity:
- When is the parent "complete"?
- How do we show progress in the UI?

Solution: Use parent/sub only when temporal coherence exists. Otherwise, flatten with semantic_group.

### Why Feature IDs for Dependencies?
String-based dependencies ("Authentication", "Pitch deck processing") are ambiguous and break validation. Feature IDs enable:
- Automated dependency graph analysis
- Circular dependency detection
- Critical path calculation

### Why External Dependencies Separate?
Third-party services (Crunchbase, QuickBooks API) aren't features we build. Separating them enables:
- Clear distinction between internal and external blockers
- Risk tracking for vendor dependencies
- Cost estimation for subscriptions

## Project Status

**Last Updated:** 2025-11-21
**Schema Version:** 2.0.0
**Status:** Reviewed
**Reviewers:** Project Lead, Gemini 3, Grok 4.1, Claude Sonnet 4.5

## Contributing

See `koder/plans/01_feature-refinement.md` for detailed implementation plan.
```

**Acceptance Criteria:**
- [ ] README created with comprehensive information
- [ ] Validation instructions clear
- [ ] Architecture decisions documented
- [ ] Quick start guide functional

---

## Phase 7: Final Validation & Cleanup

**Estimated Time:** 30 minutes
**Files Modified:** None (validation only)
**Dependencies:** All previous phases

### Todo 7.1: Run full validation suite

**Action:** Execute all validation scripts and verify 0 errors

**Commands:**
```bash
cd /Users/bluebox/Onesource/docs/specs
bash scripts/validate-all.sh
```

**Expected Output:**
```
🔍 Running all validation scripts...

1️⃣ Validating features...
✅ All features have unique IDs (26 features found)
✅ All required fields present
✅ All parent/sub structures valid
✅ All phase references valid
✅ All time formats valid

2️⃣ Validating dependencies...
✅ All dependency IDs exist (0 orphaned dependencies)
✅ No circular dependencies detected
✅ Foundation isolation maintained
✅ Temporal ordering valid

3️⃣ Validating temporal coherence...
✅ 2 parent features found
✅ 2 temporally coherent parents (100%)
✅ 0 temporally incoherent parents
✅ All sub-features have valid parents

4️⃣ Validating metadata...
✅ All required metadata fields present
✅ Dates in valid ISO format
✅ All implementation phases valid
✅ Cost considerations reference existing features
✅ Stakeholder questions reference existing features

✅ All validation checks passed!
```

**Acceptance Criteria:**
- [ ] All validation scripts exit with code 0
- [ ] 0 errors reported
- [ ] 0 warnings reported
- [ ] Summary shows 26 features

### Todo 7.2: Generate validation report

**Action:** Create detailed validation report with statistics

**Command:**
```bash
bash scripts/validate-all.sh > validation-report-v2.0.0.txt 2>&1
```

**Then create summary:**

**File:** `/Users/bluebox/Onesource/docs/specs/validation-summary.md`

```markdown
# Validation Summary - Schema v2.0.0

**Date:** 2025-11-21
**Features Validated:** 26
**Validation Status:** ✅ PASS

## Results

| Check | Status | Errors | Warnings |
|-------|--------|--------|----------|
| Feature Structure | ✅ PASS | 0 | 0 |
| Dependencies | ✅ PASS | 0 | 0 |
| Temporal Coherence | ✅ PASS | 0 | 0 |
| Metadata | ✅ PASS | 0 | 0 |

## Statistics

- **Total Features:** 26
  - Standalone: 20
  - Sub-features: 6
  - Parent features: 2

- **By Phase:**
  - v0.010: 10 features
  - v0.020: 4 features
  - v0.030: 3 features
  - v0.040: 2 features
  - v0.050: 6 features
  - Deferred: 5 features

- **By Priority:**
  - Critical: 7 features
  - High: 10 features
  - Medium: 6 features
  - Low: 3 features

- **By Risk:**
  - Low: 15 features
  - Low-Medium: 2 features
  - Medium: 5 features
  - Medium-High: 2 features
  - High: 2 features

## Changes from v1.0.0

- ✅ Added 6 missing critical features
- ✅ Flattened 5 features from parent/sub to standalone
- ✅ Standardized all dependency references to IDs
- ✅ Enhanced metadata with versioning and assumptions
- ✅ Revised v0.010 timeline from 16w to 22w
- ✅ Created 4 validation scripts for quality assurance
- ✅ Documented 5 deferred features with reconsideration criteria

## Validation Tools

All validation scripts located in `scripts/`:
- `validate-features.js`
- `validate-dependencies.js`
- `validate-temporal-coherence.js`
- `validate-metadata.js`
- `validate-all.sh` (runs all)

Run with: `bash scripts/validate-all.sh`
```

**Acceptance Criteria:**
- [ ] Validation report generated
- [ ] Summary document created
- [ ] Statistics match actual data
- [ ] No discrepancies found

### Todo 7.3: Test web viewer with new features

**Action:** Open web viewer and verify new features display correctly

**Steps:**
1. Start web server:
   ```bash
   cd /Users/bluebox/Onesource/docs/specs
   python3 -m http.server 8000
   ```

2. Open browser: http://localhost:8000

3. Verify:
   - [ ] Foundation category shows 7 features (not 4)
   - [ ] Feature 0.5 (Investor Profiles) visible
   - [ ] Feature 0.6 (Document Processing) visible
   - [ ] Feature 0.7 (Notifications) visible
   - [ ] Feature 1.8 (Review Interface) visible
   - [ ] Feature 1.3 shows as parent with 2 sub-features
   - [ ] Feature 2.1 shows as parent with 2 sub-features (not 3)
   - [ ] Features 1.9, 1.10, 1.11 show as standalone (not sub-features)
   - [ ] Search works for new features
   - [ ] Filter by v0.010 shows 10 features
   - [ ] No JavaScript errors in console

**Acceptance Criteria:**
- [ ] Web viewer loads without errors
- [ ] All new features visible
- [ ] Parent/sub structure correct
- [ ] Filtering works
- [ ] Search works
- [ ] No console errors

### Todo 7.4: Test CLI tool with new features

**Action:** Run CLI queries and verify output

**Commands:**
```bash
node query-features.js --summary
node query-features.js --phase v0.010
node query-features.js --priority Critical
node query-features.js --category foundation
node query-features.js --risk-value
```

**Verify:**
- [ ] Summary shows 26 total features
- [ ] v0.010 shows 10 features (including new 0.5, 0.6, 0.7, 1.8)
- [ ] Critical priority shows 7 features
- [ ] Foundation category shows 7 features
- [ ] Risk-value matrix updated with new features

**Acceptance Criteria:**
- [ ] CLI tool works without errors
- [ ] Feature counts correct
- [ ] New features appear in queries
- [ ] Output formatting clean

### Todo 7.5: Create before/after comparison

**Action:** Document what changed from v1.0.0 to v2.0.0

**File:** `/Users/bluebox/Onesource/docs/specs/docs/migration-v1-to-v2.md`

```markdown
# Migration Guide: v1.0.0 → v2.0.0

## Summary

Schema v2.0.0 represents a major refinement addressing critical gaps in the original feature set. This migration adds 6 essential features, improves structural coherence, and standardizes dependency management.

## Breaking Changes

### Feature ID Changes

| Old ID | New ID | Feature Name | Reason |
|--------|--------|--------------|--------|
| 1.5.1 | 1.9 | Team Skill Mapping | Flattened from sub-feature |
| 1.5.2 | 1.10 | Pitch Deck Assessment | Flattened from sub-feature |
| 1.5.3 | 1.11 | Fundraising Benchmarking | Flattened from sub-feature |
| 3.1.2 | 3.1 | Investment Tracking | Promoted from sub-feature |
| 3.1.1 | 3.4 | AI Company Intelligence | Renumbered |
| 2.1.3 | 2.4 | Accounting Integration | Extracted from parent |

### Structure Changes

**Removed Parent Features:**
- `1.5` (Advanced Startup Analysis) - flattened to 1.9, 1.10, 1.11
- `3.1` (Investment Management) - split into 3.1, 3.4

**Modified Parent Features:**
- `1.3` - Now has sub-features (1.3.1, 1.3.2)
- `2.1` - Reduced from 3 to 2 sub-features

### New Fields

All features now may have:
- `semantic_group` - Conceptual grouping for related features
- `related_features` - Array of related feature IDs
- `external_dependencies` - Third-party services/APIs

Metadata now includes:
- `schema_version` - Semantic versioning for JSON structure
- `last_reviewed` - Review date
- `reviewers` - Array of reviewers
- `assumptions` - Project assumptions
- `changelog` - Version history

## Added Features

### Foundation (4 new features)
- **0.5** - Investor Profile & Thesis Management
- **0.6** - Document Processing Pipeline
- **0.7** - Notification & Email Infrastructure
- **0.2b** - RBAC details added to 0.2

### Deal Flow (1 new feature)
- **1.8** - Investor Deal Review Interface

### AI Features (1 new sub-feature)
- **1.3.2** - Lens Manual Review

## Implementation Phase Changes

### v0.010 Updates
- **Duration:** 16 weeks → 22 weeks
- **Features Added:** 0.5, 0.6, 0.7, 1.8
- **Rationale:** Added critical missing infrastructure

### v0.020 Updates
- **Features Changed:** 1.5.2 → 1.10 (ID change only)
- **Features Added:** 1.3.1, 1.3.2 (split from 1.3)

### v0.050 Updates
- **Duration:** "12+" weeks → 14 weeks (definite number)
- **Features Changed:** 1.5.3 → 1.11 (ID change only)

## Dependency Standardization

### Before (v1.0.0)
```json
{
  "id": "1.1",
  "dependencies": [
    "Authentication",
    "Database schema",
    "File storage"
  ]
}
```

### After (v2.0.0)
```json
{
  "id": "1.1",
  "dependencies": [
    "0.2",
    "0.3",
    "0.1"
  ]
}
```

All string-based dependencies replaced with feature IDs.

## Migration Checklist

If you have external tools or documentation referencing v1.0.0:

- [ ] Update feature ID references (1.5.x → 1.9/1.10/1.11, etc.)
- [ ] Update v0.010 timeline from 16w to 22w
- [ ] Add new features (0.5, 0.6, 0.7, 1.8) to planning
- [ ] Update dependency references to use IDs
- [ ] Check for references to removed parent feature 1.5
- [ ] Check for references to removed parent feature 3.1

## Validation

Run validation scripts to verify migration:
```bash
bash scripts/validate-all.sh
```

All checks should pass with 0 errors.

## Rollback

To rollback to v1.0.0:
```bash
git checkout backups/features-evaluation-v1.0.0.json
cp backups/features-evaluation-v1.0.0.json features-evaluation.json
```

(Assumes backup was created before migration)
```

**Acceptance Criteria:**
- [ ] Migration guide created
- [ ] All breaking changes documented
- [ ] ID mapping table provided
- [ ] Rollback instructions included

---

## Success Criteria (Overall)

### Must Pass (All)

- ✅ All 4 validation scripts exit with code 0
- ✅ Web viewer displays all 26 features without errors
- ✅ CLI tool reports correct feature counts
- ✅ features-evaluation.json is valid JSON (parseable)
- ✅ All new features (0.5, 0.6, 0.7, 1.8, 1.3.2, 2.4, 3.4) present
- ✅ All flattened features (1.9, 1.10, 1.11) present
- ✅ No temporal incoherence errors
- ✅ All dependencies reference existing features
- ✅ Metadata includes schema_version 2.0.0
- ✅ Documentation updated (CLAUDE.md, README, migration guide)

### Should Pass (Quality)

- ✅ v0.010 timeline realistic (22 weeks)
- ✅ External dependencies separated from internal
- ✅ Semantic grouping clear for related features
- ✅ Deferred features documented with reconsideration criteria
- ✅ Dependency graph visualized
- ✅ Critical path documented

## Deliverables

After completing all phases:

1. **Updated JSON:** features-evaluation.json (v2.0.0)
2. **Validation Scripts:** 4 scripts in scripts/ directory
3. **Documentation:**
   - Updated CLAUDE.md
   - New README.md
   - New 04-dependency-graph.md
   - New migration-v1-to-v2.md
   - Updated 01-feature-specification.md
4. **Reports:**
   - validation-report-v2.0.0.txt
   - validation-summary.md
5. **Backup:** features-evaluation-v1.0.0.json (original)

## Estimated Timeline

| Phase | Time | Description |
|-------|------|-------------|
| Phase 1 | 1.5h | Build validation infrastructure |
| Phase 2 | 2.5h | Add 6 missing critical features |
| Phase 3 | 1.5h | Fix parent/sub temporal coherence |
| Phase 4 | 2.0h | Standardize dependency references |
| Phase 5 | 1.0h | Enhance metadata |
| Phase 6 | 1.5h | Update documentation |
| Phase 7 | 0.5h | Final validation & cleanup |
| **Total** | **10.5h** | **Full implementation** |

With breaks and testing, budget **2 full working days** (16 hours).

---

## Next Steps

1. Review this plan
2. Backup current features-evaluation.json
3. Execute Phase 1 (validation scripts)
4. Run baseline validation on current state
5. Execute Phases 2-7 sequentially
6. Run final validation
7. Commit all changes with comprehensive commit message

**Ready to implement? Start with Phase 1!**
