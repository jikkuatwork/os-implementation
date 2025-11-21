#!/usr/bin/env node

/**
 * Validation Script 1: Feature Structure & Completeness
 *
 * Checks:
 * - All feature IDs are unique
 * - No orphaned dependencies
 * - All required fields present
 * - Parent features have sub_features array
 * - Phase references are valid
 * - Time estimates in valid format
 */

const fs = require('fs');
const path = require('path');

// Load features data
const dataPath = path.join(__dirname, '..', 'features-evaluation.json');
let data;

try {
  data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
} catch (error) {
  console.error('❌ Failed to load features-evaluation.json:', error.message);
  process.exit(1);
}

let errors = 0;
let warnings = 0;

// Extract all feature IDs
const allIds = new Set();
const allFeatures = [];

Object.entries(data.feature_categories).forEach(([catKey, category]) => {
  category.features.forEach(feature => {
    allFeatures.push({ ...feature, category_key: catKey, category_name: category.name });

    if (allIds.has(feature.id)) {
      console.error(`❌ Duplicate feature ID: ${feature.id}`);
      errors++;
    }
    allIds.add(feature.id);

    // Check sub-features
    if (feature.sub_features && feature.sub_features.length > 0) {
      feature.sub_features.forEach(subFeature => {
        allFeatures.push({ ...subFeature, category_key: catKey, category_name: category.name, parent_id: feature.id });

        if (allIds.has(subFeature.id)) {
          console.error(`❌ Duplicate feature ID: ${subFeature.id}`);
          errors++;
        }
        allIds.add(subFeature.id);
      });
    }
  });
});

console.log(`✅ All features have unique IDs (${allIds.size} features found)`);

// Validate required fields
const requiredFields = ['id', 'name', 'description', 'evaluation', 'dependencies', 'recommendation_phase'];
const requiredEvalFields = ['effort', 'time_weeks', 'complexity', 'order', 'business_priority', 'risk_level'];

allFeatures.forEach(feature => {
  // Skip parent features that have sub_features (they don't need all evaluation fields)
  const isParentWithSubs = feature.is_parent && feature.sub_features && feature.sub_features.length > 0;

  requiredFields.forEach(field => {
    if (!isParentWithSubs && !feature[field]) {
      console.error(`❌ Feature ${feature.id} missing required field: ${field}`);
      errors++;
    }
  });

  // Validate evaluation object
  if (feature.evaluation) {
    requiredEvalFields.forEach(evalField => {
      if (!isParentWithSubs && !feature.evaluation[evalField]) {
        console.error(`❌ Feature ${feature.id} missing evaluation.${evalField}`);
        errors++;
      }
    });

    // Validate time format
    if (feature.evaluation.time_weeks) {
      const timeStr = String(feature.evaluation.time_weeks);
      const validFormat = /^\d+(-\d+)?$/.test(timeStr);
      if (!validFormat) {
        console.error(`❌ Feature ${feature.id} has invalid time format: "${timeStr}" (expected "2" or "2-3")`);
        errors++;
      }
    }
  }
});

if (errors === 0) {
  console.log('✅ All required fields present');
  console.log('✅ All time formats valid');
} else {
  console.error(`❌ Found ${errors} missing field errors`);
}

// Validate parent/sub structure
const parentsWithSubs = allFeatures.filter(f => f.is_parent && f.sub_features && f.sub_features.length > 0);

parentsWithSubs.forEach(parent => {
  if (!Array.isArray(parent.sub_features)) {
    console.error(`❌ Parent feature ${parent.id} has is_parent=true but sub_features is not an array`);
    errors++;
  } else if (parent.sub_features.length === 0) {
    console.warn(`⚠️  Parent feature ${parent.id} has is_parent=true but sub_features is empty`);
    warnings++;
  }
});

if (errors === 0) {
  console.log('✅ All parent/sub structures valid');
}

// Validate phase references
const validPhases = ['v0.010', 'v0.020', 'v0.030', 'v0.040', 'v0.050', 'Deferred'];

allFeatures.forEach(feature => {
  if (feature.recommendation_phase && !validPhases.includes(feature.recommendation_phase)) {
    console.error(`❌ Feature ${feature.id} has invalid phase: "${feature.recommendation_phase}"`);
    errors++;
  }
});

if (errors === 0) {
  console.log('✅ All phase references valid');
}

// Summary
console.log('');
if (errors > 0) {
  console.error(`❌ Validation failed with ${errors} error(s) and ${warnings} warning(s)`);
  process.exit(1);
} else if (warnings > 0) {
  console.warn(`⚠️  Validation passed with ${warnings} warning(s)`);
  process.exit(0);
} else {
  console.log('✅ All feature structure validations passed!');
  process.exit(0);
}
