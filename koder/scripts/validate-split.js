#!/usr/bin/env node

/**
 * validate-split.js
 *
 * Compares original features-evaluation.json against split specs.
 * Ensures no data loss during split.
 * Run from repo root: node koder/scripts/validate-split.js
 */

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '../..');
const ORIGINAL_FILE = path.join(REPO_ROOT, 'features-evaluation.json');
const VERSIONS_DIR = path.join(REPO_ROOT, 'koder/versions');

let errors = [];

function loadOriginal() {
  if (!fs.existsSync(ORIGINAL_FILE)) {
    console.log('Original features-evaluation.json not found (already deleted?)');
    return null;
  }
  return JSON.parse(fs.readFileSync(ORIGINAL_FILE, 'utf8'));
}

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadSpec(version) {
  const specPath = path.join(VERSIONS_DIR, version, 'spec.json');
  if (!fs.existsSync(specPath)) return null;
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
}

function countOriginalFeatures(data) {
  let count = 0;
  let taskCount = 0;
  let hours = 0;
  const ids = new Set();

  for (const category of Object.values(data.feature_categories)) {
    for (const feature of category.features) {
      count++;
      ids.add(feature.id);

      if (feature.tasks) {
        taskCount += feature.tasks.length;
        hours += feature.tasks.reduce((sum, t) => sum + (t.time_hours || 0), 0);
      }
    }
  }

  // Add deferred features
  if (data.deferred_features && data.deferred_features.features) {
    count += data.deferred_features.features.length;
    for (const f of data.deferred_features.features) {
      ids.add(f.id);
    }
  }

  return { count, taskCount, hours, ids };
}

function countSplitFeatures(specs) {
  let count = 0;
  let taskCount = 0;
  let hours = 0;
  const ids = new Set();

  for (const spec of Object.values(specs)) {
    let features = [];

    if (spec.feature_categories) {
      features = Object.values(spec.feature_categories).flatMap(c => c.features || []);
    } else if (spec.features) {
      features = spec.features;
    }

    for (const feature of features) {
      count++;
      ids.add(feature.id);

      if (feature.tasks) {
        taskCount += feature.tasks.length;
        hours += feature.tasks.reduce((sum, t) => sum + (t.time_hours || 0), 0);
      }
    }
  }

  return { count, taskCount, hours, ids };
}

function main() {
  console.log('=== VALIDATE SPLIT ===\n');

  const original = loadOriginal();
  if (!original) {
    console.log('Skipping validation - original file not found.');
    console.log('This is expected if cleanup has already been done.');
    process.exit(0);
  }

  const index = loadIndex();
  const specs = {};

  for (const version of index.versions) {
    const spec = loadSpec(version);
    if (spec) specs[version] = spec;
  }

  console.log('Counting original features...');
  const origStats = countOriginalFeatures(original);
  console.log(`  Features: ${origStats.count}`);
  console.log(`  Tasks: ${origStats.taskCount}`);
  console.log(`  Hours: ${origStats.hours}`);
  console.log('');

  console.log('Counting split features...');
  const splitStats = countSplitFeatures(specs);
  console.log(`  Features: ${splitStats.count}`);
  console.log(`  Tasks: ${splitStats.taskCount}`);
  console.log(`  Hours: ${splitStats.hours}`);
  console.log('');

  // Compare
  console.log('Comparing...');

  if (origStats.count !== splitStats.count) {
    errors.push(`Feature count mismatch: original=${origStats.count}, split=${splitStats.count}`);
  } else {
    console.log(`  ✓ Feature count matches (${origStats.count})`);
  }

  if (origStats.taskCount !== splitStats.taskCount) {
    errors.push(`Task count mismatch: original=${origStats.taskCount}, split=${splitStats.taskCount}`);
  } else {
    console.log(`  ✓ Task count matches (${origStats.taskCount})`);
  }

  if (origStats.hours !== splitStats.hours) {
    errors.push(`Hours mismatch: original=${origStats.hours}, split=${splitStats.hours}`);
  } else {
    console.log(`  ✓ Hours match (${origStats.hours})`);
  }

  // Check for missing IDs
  for (const id of origStats.ids) {
    if (!splitStats.ids.has(id)) {
      errors.push(`Missing feature ID in split: ${id}`);
    }
  }

  // Check for extra IDs
  for (const id of splitStats.ids) {
    if (!origStats.ids.has(id)) {
      errors.push(`Extra feature ID in split: ${id}`);
    }
  }

  console.log('');

  if (errors.length > 0) {
    console.log(`ERRORS (${errors.length}):`);
    errors.forEach(e => console.log(`  ✗ ${e}`));
    console.log('\n=== VALIDATION FAILED ===');
    process.exit(1);
  } else {
    console.log('✓ Split validation passed - no data loss detected');
    console.log('\n=== VALIDATION PASSED ===');
  }
}

main();
