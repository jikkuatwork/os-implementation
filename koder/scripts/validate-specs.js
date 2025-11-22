#!/usr/bin/env node

/**
 * validate-specs.js
 *
 * Validates all spec.json files for required fields, ID format, duplicates, etc.
 * Run from repo root: node koder/scripts/validate-specs.js
 */

const fs = require('fs');
const path = require('path');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');

const REQUIRED_FEATURE_FIELDS = ['id', 'name'];
const REQUIRED_TASK_FIELDS = ['id', 'name', 'time_hours'];

let errors = [];
let warnings = [];

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadSpec(version) {
  const specPath = path.join(VERSIONS_DIR, version, 'spec.json');
  if (!fs.existsSync(specPath)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
}

function validateIdFormat(id, context) {
  // ID should be X.Y or X.Y.Z format
  const pattern = /^\d+\.\d+(\.\d+)?$/;
  if (!pattern.test(id)) {
    errors.push(`${context}: Invalid ID format "${id}" (expected X.Y or X.Y.Z)`);
    return false;
  }
  return true;
}

function validateRequiredFields(obj, requiredFields, context) {
  let valid = true;
  for (const field of requiredFields) {
    if (obj[field] === undefined || obj[field] === null) {
      errors.push(`${context}: Missing required field "${field}"`);
      valid = false;
    }
  }
  return valid;
}

function validateEnabledField(feature, context) {
  if (feature.enabled !== undefined && typeof feature.enabled !== 'boolean') {
    errors.push(`${context}: "enabled" field must be boolean, got ${typeof feature.enabled}`);
    return false;
  }
  return true;
}

function validateFeature(feature, version, allIds) {
  const context = `[${version}] Feature ${feature.id}`;

  validateRequiredFields(feature, REQUIRED_FEATURE_FIELDS, context);
  validateIdFormat(feature.id, context);
  validateEnabledField(feature, context);

  // Check for duplicate IDs
  if (allIds.has(feature.id)) {
    errors.push(`${context}: Duplicate feature ID "${feature.id}"`);
  } else {
    allIds.add(feature.id);
  }

  // Validate sub_features if present (parent features)
  if (feature.sub_features && Array.isArray(feature.sub_features)) {
    for (const subFeature of feature.sub_features) {
      validateFeature(subFeature, version, allIds);
    }
  }

  // Validate tasks if present
  if (feature.tasks && Array.isArray(feature.tasks)) {
    for (const task of feature.tasks) {
      validateTask(task, version, feature.id, allIds);
    }
  }
}

function validateTask(task, version, featureId, allIds) {
  const context = `[${version}] Task ${task.id}`;

  validateRequiredFields(task, REQUIRED_TASK_FIELDS, context);
  validateIdFormat(task.id, context);

  // Task ID should start with feature ID
  if (!task.id.startsWith(featureId + '.')) {
    warnings.push(`${context}: Task ID should start with feature ID "${featureId}."`);
  }

  // Check for duplicate task IDs
  if (allIds.has(task.id)) {
    errors.push(`${context}: Duplicate task ID "${task.id}"`);
  } else {
    allIds.add(task.id);
  }

  // Validate time_hours is a positive number
  if (typeof task.time_hours !== 'number' || task.time_hours <= 0) {
    errors.push(`${context}: time_hours must be a positive number`);
  }

  // Validate agent_friendly is boolean if present
  if (task.agent_friendly !== undefined && typeof task.agent_friendly !== 'boolean') {
    errors.push(`${context}: agent_friendly must be boolean`);
  }

  // Validate phase field if present
  if (task.phase !== undefined) {
    if (task.phase !== 'ui' && task.phase !== 'backend') {
      errors.push(`${context}: phase must be 'ui' or 'backend', got "${task.phase}"`);
    }
  } else {
    warnings.push(`${context}: Missing "phase" field (should be 'ui' or 'backend')`);
  }
}

function validateSpec(version, spec, allIds) {
  console.log(`Validating ${version}...`);

  if (!spec.version) {
    errors.push(`[${version}]: Missing "version" field in spec`);
  }

  if (!spec.label) {
    warnings.push(`[${version}]: Missing "label" field in spec`);
  }

  // Handle both feature_categories structure and flat features array
  if (spec.feature_categories) {
    for (const [categoryKey, category] of Object.entries(spec.feature_categories)) {
      if (category.features && Array.isArray(category.features)) {
        for (const feature of category.features) {
          validateFeature(feature, version, allIds);
        }
      }
    }
  } else if (spec.features && Array.isArray(spec.features)) {
    // Deferred has flat features array
    for (const feature of spec.features) {
      validateFeature(feature, version, allIds);
    }
  } else if (spec.items && Array.isArray(spec.items)) {
    // Ideas has items array (can be empty)
    for (const item of spec.items) {
      if (item.id) {
        if (allIds.has(item.id)) {
          errors.push(`[${version}]: Duplicate item ID "${item.id}"`);
        } else {
          allIds.add(item.id);
        }
      }
    }
  }
}

function main() {
  console.log('=== VALIDATE SPECS ===\n');

  const index = loadIndex();
  const allIds = new Set();

  for (const version of index.versions) {
    const spec = loadSpec(version);
    if (!spec) {
      errors.push(`[${version}]: spec.json not found`);
      continue;
    }
    validateSpec(version, spec, allIds);
  }

  console.log('');

  // Print results
  if (warnings.length > 0) {
    console.log(`WARNINGS (${warnings.length}):`);
    warnings.forEach(w => console.log(`  ⚠ ${w}`));
    console.log('');
  }

  if (errors.length > 0) {
    console.log(`ERRORS (${errors.length}):`);
    errors.forEach(e => console.log(`  ✗ ${e}`));
    console.log('\n=== VALIDATION FAILED ===');
    process.exit(1);
  } else {
    console.log(`✓ All specs valid (${allIds.size} unique IDs)`);
    console.log('\n=== VALIDATION PASSED ===');
  }
}

main();
