# Onesource - Versioning System

## Overview

Onesource uses semantic versioning for implementation phases to provide flexibility and immutability.

## Version Scheme

Versions follow the format `v0.XXX` with increments of 10:
- `v0.010` - Core Deal Flow + Portfolio Basics
- `v0.020` - AI & Insights
- `v0.030` - Startup Dashboard
- `v0.040` - Portfolio Management
- `v0.050` - Enhancements
- `Deferred` - Features postponed to future versions

## Benefits

### 🔒 **Immutable**
- Version numbers never change
- Features always maintain their original version assignment
- Historical tracking is preserved

### 🎯 **Flexible**
- Increments of 10 allow inserting intermediate versions
- Example: Can add `v0.015` between `v0.010` and `v0.020`
- Can add `v0.025`, `v0.035`, etc. as needed

### 🚦 **Enable/Disable**
Instead of renaming or removing phases:
```json
{
  "version": "v0.020",
  "label": "AI & Insights",
  "enabled": false  // Disable without removing
}
```

### 🏷️ **Labeled**
Each version has a descriptive label:
```json
{
  "version": "v0.010",
  "label": "Core Deal Flow + Portfolio Basics",
  "enabled": true
}
```

## Current Versions

| Version | Label | Status | Duration | Features |
|---------|-------|--------|----------|----------|
| v0.010 | Core Deal Flow + Portfolio Basics | ✅ Enabled | 16 weeks | 6 |
| v0.020 | AI & Insights | ✅ Enabled | 8 weeks | 3 |
| v0.030 | Startup Dashboard | ✅ Enabled | 5 weeks | 3 |
| v0.040 | Portfolio Management | ✅ Enabled | 5 weeks | 2 |
| v0.050 | Enhancements | ✅ Enabled | 12+ weeks | 6 |
| Deferred | Future/Low Priority | N/A | TBD | 4 |

## Usage

### In Features JSON
```json
{
  "id": "1.1",
  "name": "Universal Deal Submission System",
  "recommendation_phase": "v0.010"
}
```

### In Phases Definition
```json
{
  "version": "v0.010",
  "label": "Core Deal Flow + Portfolio Basics",
  "enabled": true,
  "duration_weeks": 16,
  "features": ["0.1", "0.2", "0.3", "0.4", "1.1", "3.1.2"]
}
```

### In Web Viewer
- Displays as: `v0.010` (with tooltip showing full label)
- Filter dropdown shows: `v0.010 - Core Deal Flow`
- Hover shows: `Core Deal Flow + Portfolio Basics`

### In Query Tool
```bash
# Query specific version
node query-features.js --phase v0.010

# Output shows:
# 📋 v0.010 - Core Deal Flow + Portfolio Basics (16 weeks)
# Status: ✅ Enabled
```

## Adding New Versions

### Example: Adding an intermediate version

```json
{
  "version": "v0.015",
  "label": "Security & Compliance",
  "enabled": true,
  "duration_weeks": 3,
  "features": ["5.1", "5.2"],
  "deliverable": "SOC 2 compliance and enhanced security"
}
```

This would slot between v0.010 and v0.020 without affecting existing versions.

## Disabling Versions

To temporarily disable a version without removing it:

```json
{
  "version": "v0.030",
  "label": "Startup Dashboard",
  "enabled": false,  // ← Simply set to false
  "duration_weeks": 5,
  "features": ["2.1.1", "2.1.2", "2.2"]
}
```

The version remains in the system but:
- Won't be counted in timelines
- Marked as disabled in queries
- Can be re-enabled later

## Migration from Old System

Old naming → New versioning:
- `MVP Phase 1` → `v0.010`
- `MVP Phase 2` → `v0.020`
- `MVP Phase 3` → `v0.030`
- `MVP Phase 4` → `v0.040`
- `Post-MVP` → `v0.050`
- `Defer to v3+` → `Deferred`
- `Defer or Cut` → `Deferred`

## Best Practices

### ✅ Do
- Use increments of 10 for major versions
- Use intermediates (5, 15, 25) for urgent insertions
- Keep labels concise and descriptive
- Use `enabled: false` instead of deleting
- Document why a version is disabled

### ❌ Don't
- Don't reuse version numbers
- Don't rename version numbers
- Don't skip the enabled field (always explicit)
- Don't use arbitrary increments (stick to 10s or 5s)

## URL Parameters

Web viewer supports version filtering:
```
http://localhost:8000/?version=v0.010
```

## Future Extensions

Possible future version ranges:
- `v0.0XX` - Core MVP features (current)
- `v0.1XX` - v1.0 features
- `v0.2XX` - v2.0 features
- `v1.XXX` - Production-ready releases

---

**Note:** Version numbers are for internal planning only and don't necessarily correspond to public product versions.
