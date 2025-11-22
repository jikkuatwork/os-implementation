#!/usr/bin/env node

/**
 * snapshot.js
 *
 * Creates a baseline snapshot for comparison.
 * Run from repo root: node koder/scripts/snapshot.js
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');
const SNAPSHOT_FILE = path.join(VERSIONS_DIR, '.snapshot.json');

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
  return crypto.createHash('md5').update(json).digest('hex');
}

function extractFeatures(spec) {
  if (spec.feature_categories) {
    return Object.values(spec.feature_categories).flatMap(c => c.features || []);
  } else if (spec.features) {
    return spec.features;
  }
  return [];
}

function analyzeSpec(spec) {
  const features = extractFeatures(spec);
  let taskCount = 0;
  let totalHours = 0;
  const featureIds = [];
  const taskIds = [];

  for (const feature of features) {
    featureIds.push(feature.id);

    if (feature.tasks && Array.isArray(feature.tasks)) {
      taskCount += feature.tasks.length;
      for (const task of feature.tasks) {
        taskIds.push(task.id);
        totalHours += task.time_hours || 0;
      }
    }
  }

  return {
    feature_count: features.length,
    task_count: taskCount,
    total_hours: totalHours,
    feature_ids: featureIds.sort(),
    task_ids: taskIds.sort(),
    checksum: computeChecksum(spec)
  };
}

function main() {
  console.log('=== CREATE SNAPSHOT ===\n');

  const index = loadIndex();
  const snapshot = {
    created_at: new Date().toISOString(),
    versions: {}
  };

  for (const version of index.versions) {
    const spec = loadSpec(version);
    if (!spec) {
      console.log(`[${version}] No spec.json found, skipping`);
      continue;
    }

    console.log(`Snapshotting ${version}...`);
    snapshot.versions[version] = analyzeSpec(spec);
  }

  // Compute totals
  let totalFeatures = 0;
  let totalTasks = 0;
  let totalHours = 0;

  for (const stats of Object.values(snapshot.versions)) {
    totalFeatures += stats.feature_count;
    totalTasks += stats.task_count;
    totalHours += stats.total_hours;
  }

  snapshot.totals = {
    features: totalFeatures,
    tasks: totalTasks,
    hours: totalHours
  };

  // Write snapshot
  fs.writeFileSync(SNAPSHOT_FILE, JSON.stringify(snapshot, null, 2) + '\n');

  console.log(`\nSnapshot created: ${SNAPSHOT_FILE}`);
  console.log(`  Versions: ${Object.keys(snapshot.versions).length}`);
  console.log(`  Features: ${totalFeatures}`);
  console.log(`  Tasks: ${totalTasks}`);
  console.log(`  Hours: ${totalHours}`);
  console.log('\n=== SNAPSHOT COMPLETE ===');
}

main();
