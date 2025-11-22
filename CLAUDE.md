# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **features specification and visualization tool** for the Onesource platform (a deal flow and portfolio management system for VCs). The project contains:

1. **Documentation** - Product specifications and technical plans
2. **Web Application** - Interactive features viewer with search/filter capabilities
3. **CLI Tool** - Command-line query interface for feature data
4. **Structured Data** - Machine-readable JSON with nested feature hierarchy

## Development Commands

### Running the Dashboard (Koder Protocol)

```bash
# Serve the dashboard from koder/dashboard
cd koder/dashboard
python3 -m http.server 8000
# Open browser to http://localhost:8000
```

### Validation Scripts

```bash
# Validate all specs
node koder/scripts/validate-specs.js

# Check dependency graph
node koder/scripts/validate-dependencies.js

# Check data integrity
node koder/scripts/validate-integrity.js

# View progress status
node koder/scripts/status.js

# Find next tasks to work on
node koder/scripts/next-tasks.js
```

### Query Features Data

```bash
# Show all features in a specific version/phase
node query-features.js --phase v0.010

# Filter by priority level
node query-features.js --priority Critical

# Show comprehensive summary with statistics
node query-features.js --summary

# Find quick wins (features ≤ 2 weeks)
node query-features.js --max-weeks 2

# Show features by category
node query-features.js --category deal_flow

# Show risk-value matrix
node query-features.js --risk-value
```

### Testing Changes

```bash
# Validate JavaScript syntax
node -c app.js

# Test query tool
node query-features.js --summary | head -20
```

## Architecture

### File Structure

```
/
├── koder/                      # Koder Protocol (agent-driven development)
│   ├── start.md               # Bootstrap entry point for agents
│   ├── versions/
│   │   ├── index.json         # Version registry + current pointer
│   │   ├── v0.010/
│   │   │   ├── spec.json      # Feature specifications
│   │   │   ├── progress.json  # Task completion status
│   │   │   └── artefacts/     # Schema, diagrams, etc.
│   │   ├── v0.020/
│   │   └── deferred/
│   ├── scripts/               # Validation and utility scripts
│   ├── dashboard/             # Web-based spec viewer
│   ├── docs/                  # Protocol documentation
│   └── plans/                 # Implementation plans
├── docs/                      # Product specifications
├── query-features.js          # CLI query tool (legacy)
├── features-evaluation.json   # Master data (legacy - use koder/versions/)
└── backups/                   # Backup files
```

### Data Structure - features-evaluation.json

**Schema Version:** 2.0.0

**Key Concepts:**

1. **Nested Features** - Parent features (1.3, 2.1) contain sub-features that ship in the same phase
2. **Parent Feature Format:**
   ```json
   {
     "id": "1.3",
     "name": "Automated Deal Classification",
     "is_parent": true,
     "sub_features": [
       { "id": "1.3.1", "name": "AI Classification Engine", ... },
       { "id": "1.3.2", "name": "Lens Manual Review", ... }
     ]
   }
   ```

3. **Version Scheme** - Uses semantic versioning (v0.010, v0.020, etc.) with 10-increment spacing to allow intermediate versions

4. **Temporal Coherence** - Parent features only exist when all sub-features ship in the same phase. Features conceptually related but shipping in different phases use `semantic_group` field instead.

5. **Dependency Types:**
   - `dependencies` array contains only feature IDs (e.g., "0.2", "1.1")
   - `external_dependencies` array for third-party services/APIs
   - All internal dependencies must reference existing features

6. **New Foundation Features:**
   - 0.5 - Investor Profile Management (required for alignment scoring)
   - 0.6 - Document Processing Pipeline (required for AI features)
   - 0.7 - Notification & Email Infrastructure (required for user engagement)
   - 1.8 - Investor Deal Review Interface (core VC workflow)

7. **Phase Definitions:**
   - `v0.010` - Core Deal Flow + Portfolio Basics (22 weeks - expanded from 16)
   - `v0.020` - AI & Insights (8 weeks)
   - `v0.030` - Startup Dashboard (5 weeks)
   - `v0.040` - Portfolio Management (5 weeks)
   - `v0.050` - Enhancements (14 weeks)
   - `Deferred` - Future/low priority features

### Web App Architecture

**Component Hierarchy:**
```
Categories (Deal Flow, Startup Dashboard, etc.)
  └─ Features (Regular or Parent)
       └─ Sub-Features (for parent features only)
```

**Key Functions in app.js:**
- `loadFeatures()` - Fetches JSON and flattens features (including sub-features) for search
- `displayFeatures(filters)` - Renders filtered features by category
- `createCategoryCard()` - Category-level expandable card
- `createFeatureCard()` - Routes to parent or regular feature card
- `createParentFeatureCard()` - Violet-tinted card with expand/collapse
- `createSubFeatureCard()` - Indented feature card under parent
- `matchesSearch()` - Searches across all feature properties (id, name, description, dependencies, notes, etc.)
- `toggleFeatureExpand()` - Handles parent feature expansion

**State Management:**
- `expandedCategories` - Set tracking which categories/features are expanded
- `showTimeEstimates` - Boolean from query string `?show-time-estimates`
- `featuresData` - Full JSON data loaded from file
- `allFeatures` - Flattened array for search (includes sub-features)

### UI Design Language

**Consistent Card Design:**
- All cards use same base styling (gray-50 background, rounded-lg, border)
- Parent features: `bg-violet-50` + `border-violet-200` (subtle distinction)
- Sub-features: Indented 8 units (`ml-8`), otherwise identical to regular features
- Whole card is clickable for expand/collapse (no separate button)
- Chevron icon on right indicates expand state

**No Layout Shifts:**
- Uses `display: none/block` instead of height transitions
- Tooltips positioned absolutely to avoid reflow

**Keyboard Shortcuts:**
- `/` - Focus search bar
- `Escape` - Clear search and blur

**Query String Parameters:**
- `?show-time-estimates` - Shows time/effort badges and metrics in tooltips

### Filtering & Search

**Search Implementation:**
- Real-time search across: ID, name, description, phase, priority, risk, complexity, effort, dependencies, notes, recommendations
- Auto-expands categories containing search matches
- Search is case-insensitive

**Filter Dropdowns:**
- Priority: Critical, High, Medium, Low
- Version/Phase: v0.010, v0.020, v0.030, v0.040, v0.050, Deferred
- Risk Level: Low, Medium, High

## Important Constraints

### JSON Structure Rules

**When modifying features-evaluation.json:**

1. **Never reuse version numbers** - Versions are immutable
2. **Use `enabled: false` to disable versions**, don't delete them
3. **Parent features must have:**
   - `is_parent: true`
   - `sub_features` array
   - IDs like `1.5`, `2.1`, `3.1` (two segments only)
4. **Sub-features must have:**
   - IDs like `1.5.1`, `2.1.3` (three segments)
   - Full evaluation object with all required fields
5. **Version increments:**
   - Use multiples of 10: v0.010, v0.020, v0.030
   - Can insert v0.015, v0.025 for intermediate versions

### Web App Modifications

**When changing the UI:**

1. **Maintain design language** - Parent features should only differ by subtle color (violet tint), not completely different styling
2. **Keep cards same size** - Use indentation (`ml-8`) for hierarchy, not sizing
3. **Whole card clickable** - No separate expand buttons
4. **Preserve keyboard shortcuts** - `/` and `Escape` are established patterns
5. **No layout shifts** - Use `display: none/block` for show/hide

**When changing filtering/search:**

1. **Update both places** - Search logic exists in `matchesSearch()` and filter application in `displayFeatures()`
2. **Auto-expand on search** - Categories with matches must expand automatically
3. **Flatten for search** - Remember to include sub-features in `allFeatures` array

## Versioning System

Version numbers follow the format `v0.XXX` with these rules:

- **Immutable** - Never change a version number once assigned
- **Flexible** - 10-increment spacing allows inserting v0.015 between v0.010 and v0.020
- **Labeled** - Each version has a descriptive label (e.g., "Core Deal Flow + Portfolio Basics")
- **Enabled/Disabled** - Use `enabled: false` in implementation_phases to temporarily disable

See earlier conversation history for full versioning system documentation.

## File Locations

- **Web app files** - Root level (index.html, app.js, styles.css)
- **Data source** - `features-evaluation.json` (root level)
- **Documentation** - `docs/` folder (product specs, technical plans)
- **Original requirements** - `koder/docs/` (brain-dump.csv, taxonomy.json)
- **Utility scripts** - `scripts/` folder
- **Backups** - `backups/` folder

## Technology Stack

- **Frontend:** Vanilla JavaScript (no framework), Tailwind CSS (local copy), Lucide Icons
- **Data Format:** JSON
- **Target Platform:** Next.js 14+, Supabase, Vercel (for actual Onesource product)
- **This Viewer:** Static HTML/CSS/JS (can run from file:// or any static server)
