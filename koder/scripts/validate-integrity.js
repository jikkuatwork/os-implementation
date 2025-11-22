#!/usr/bin/env node

/**
 * validate-integrity.js
 *
 * Validates data integrity: counts, checksums, completeness.
 * Run from repo root: node koder/scripts/validate-integrity.js
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');

let errors = [];
let warnings = [];

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadSpec(version) {
  const specPath = path.join(VERSIONS_DIR, version, 'spec.json');
  if (!fs.existsSync(specPath)) return null;
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
}

function computeChecksum(obj) {
  const json = JSON.stringify(obj, null, 0);
  return crypto.createHash('md5').update(json).digest('hex').slice(0, 8);
}

function extractFeatures(spec) {
  if (spec.feature_categories) {
    return Object.values(spec.feature_categories).flatMap(c => c.features || []);
  } else if (spec.features) {
    return spec.features;
  }
  return [];
}

function validateTasks(tasks, version, stats) {
  for (const task of tasks) {
    stats.taskCount++;

    // Validate task has time_hours
    if (typeof task.time_hours !== 'number') {
      errors.push(`[${version}] Task ${task.id}: time_hours must be a number`);
    } else {
      stats.totalHours += task.time_hours;
    }

    // Count agent-friendly
    if (task.agent_friendly === true) stats.agentFriendly++;
    if (task.agent_friendly === false) stats.needsReview++;

    // Check acceptance criteria
    if (!task.acceptance_criteria || task.acceptance_criteria.length === 0) {
      warnings.push(`[${version}] Task ${task.id}: No acceptance criteria`);
    }
  }
}

function validateFeatureRecursive(feature, version, stats) {
  // Check feature has expected structure
  if (!feature.id || !feature.name) {
    errors.push(`[${version}] Feature missing id or name`);
  }

  // Handle sub_features recursively
  if (feature.sub_features && Array.isArray(feature.sub_features)) {
    for (const subFeature of feature.sub_features) {
      validateFeatureRecursive(subFeature, version, stats);
    }
  }

  // Validate tasks
  if (feature.tasks && Array.isArray(feature.tasks)) {
    validateTasks(feature.tasks, version, stats);
  }
}

function validateSpec(version, spec) {
  console.log(`\n${version}:`);

  const features = extractFeatures(spec);
  const stats = {
    taskCount: 0,
    totalHours: 0,
    agentFriendly: 0,
    needsReview: 0
  };

  for (const feature of features) {
    validateFeatureRecursive(feature, version, stats);
  }

  const checksum = computeChecksum(spec);

  console.log(`  Features: ${features.length}`);
  console.log(`  Tasks: ${stats.taskCount}`);
  console.log(`  Hours: ${stats.totalHours}`);
  if (stats.taskCount > 0) {
    console.log(`  Agent-friendly: ${stats.agentFriendly}/${stats.taskCount} (${Math.round(stats.agentFriendly/stats.taskCount*100)}%)`);
  }
  console.log(`  Checksum: ${checksum}`);

  // Validate estimated_hours matches computed
  if (spec.estimated_hours && stats.taskCount > 0) {
    if (Math.abs(spec.estimated_hours - stats.totalHours) > 1) {
      warnings.push(`[${version}] estimated_hours (${spec.estimated_hours}) differs from computed (${stats.totalHours})`);
    }
  }

  return { features: features.length, tasks: stats.taskCount, hours: stats.totalHours, checksum };
}

function main() {
  console.log('=== VALIDATE INTEGRITY ===');

  const index = loadIndex();
  const stats = {};

  for (const version of index.versions) {
    const spec = loadSpec(version);
    if (!spec) {
      errors.push(`[${version}] spec.json not found`);
      continue;
    }
    stats[version] = validateSpec(version, spec);
  }

  // Print totals
  let totalFeatures = 0;
  let totalTasks = 0;
  let totalHours = 0;

  for (const s of Object.values(stats)) {
    totalFeatures += s.features;
    totalTasks += s.tasks;
    totalHours += s.hours;
  }

  console.log('\n--- TOTALS ---');
  console.log(`  Features: ${totalFeatures}`);
  console.log(`  Tasks: ${totalTasks}`);
  console.log(`  Hours: ${totalHours}`);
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
    console.log('✓ Integrity check passed');
    console.log('\n=== VALIDATION PASSED ===');
  }
}

main();
