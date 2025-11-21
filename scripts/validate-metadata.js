#!/usr/bin/env node

/**
 * Validation Script 4: Metadata Completeness
 *
 * Checks:
 * - Required metadata fields present
 * - Dates in valid ISO format
 * - Implementation phases valid
 * - Cost considerations reference existing features
 * - Stakeholder questions reference existing features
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

Object.entries(data.feature_categories).forEach(([catKey, category]) => {
  category.features.forEach(feature => {
    allIds.add(feature.id);
    if (feature.sub_features) {
      feature.sub_features.forEach(sf => allIds.add(sf.id));
    }
  });
});

// Check metadata object
const requiredMetadataFields = ['project', 'version', 'last_updated', 'description'];
const optionalMetadataFields = ['schema_version', 'last_reviewed', 'assumptions', 'status', 'reviewers', 'changelog'];

if (!data.metadata) {
  console.error('❌ Missing metadata object');
  errors++;
} else {
  requiredMetadataFields.forEach(field => {
    if (!data.metadata[field]) {
      console.error(`❌ Missing required metadata.${field}`);
      errors++;
    }
  });

  // Check for optional fields (warn if missing)
  optionalMetadataFields.forEach(field => {
    if (!data.metadata[field]) {
      console.warn(`⚠️  Optional metadata.${field} not present (recommended for v2.0.0+)`);
      warnings++;
    }
  });

  // Validate dates
  if (data.metadata.last_updated) {
    const date = new Date(data.metadata.last_updated);
    if (isNaN(date.getTime())) {
      console.error(`❌ metadata.last_updated is not a valid date: "${data.metadata.last_updated}"`);
      errors++;
    }
  }

  if (data.metadata.last_reviewed) {
    const date = new Date(data.metadata.last_reviewed);
    if (isNaN(date.getTime())) {
      console.error(`❌ metadata.last_reviewed is not a valid date: "${data.metadata.last_reviewed}"`);
      errors++;
    }
  }

  if (errors === 0 && warnings === 0) {
    console.log('✅ All required metadata fields present');
  }

  if (data.metadata.last_updated && !isNaN(new Date(data.metadata.last_updated).getTime())) {
    console.log('✅ Dates in valid ISO format');
  }
}

// Validate implementation phases
if (!data.implementation_phases) {
  console.error('❌ Missing implementation_phases array');
  errors++;
} else {
  const requiredPhaseFields = ['version', 'label', 'enabled', 'features'];

  data.implementation_phases.forEach((phase, index) => {
    requiredPhaseFields.forEach(field => {
      if (phase[field] === undefined) {
        console.error(`❌ Phase ${phase.version || index} missing required field: ${field}`);
        errors++;
      }
    });

    // Check duration_weeks is a number
    if (phase.duration_weeks !== undefined) {
      if (typeof phase.duration_weeks === 'string') {
        console.error(`❌ Phase ${phase.version} duration_weeks is a string: "${phase.duration_weeks}" (should be number)`);
        errors++;
      }
    }

    // Check all feature IDs exist
    if (Array.isArray(phase.features)) {
      phase.features.forEach(featureId => {
        if (!allIds.has(featureId)) {
          console.error(`❌ Phase ${phase.version} references non-existent feature: ${featureId}`);
          errors++;
        }
      });
    }
  });

  if (errors === 0) {
    console.log('✅ All implementation phases valid');
  }
}

// Validate cost considerations
if (data.cost_considerations && data.cost_considerations.high_cost_features) {
  let costErrors = 0;

  data.cost_considerations.high_cost_features.forEach(costItem => {
    if (costItem.feature_id && !allIds.has(costItem.feature_id)) {
      console.error(`❌ Cost consideration references non-existent feature: ${costItem.feature_id}`);
      costErrors++;
      errors++;
    }
  });

  if (costErrors === 0) {
    console.log('✅ Cost considerations reference existing features');
  }
}

// Validate stakeholder questions
if (data.stakeholder_questions) {
  let questionErrors = 0;

  data.stakeholder_questions.forEach(question => {
    if (question.affects_features && Array.isArray(question.affects_features)) {
      question.affects_features.forEach(featureId => {
        if (featureId !== 'all' && !allIds.has(featureId)) {
          console.error(`❌ Stakeholder question "${question.id}" references non-existent feature: ${featureId}`);
          questionErrors++;
          errors++;
        }
      });
    }
  });

  if (questionErrors === 0) {
    console.log('✅ Stakeholder questions reference existing features');
  }
}

// Summary
console.log('');
if (errors > 0) {
  console.error(`❌ Metadata validation failed with ${errors} error(s) and ${warnings} warning(s)`);
  process.exit(1);
} else if (warnings > 0) {
  console.warn(`⚠️  Metadata validation passed with ${warnings} warning(s)`);
  console.warn(`    Consider adding optional fields for schema v2.0.0 compliance`);
  process.exit(0);
} else {
  console.log('✅ All metadata validations passed!');
  process.exit(0);
}
