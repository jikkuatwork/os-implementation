#!/usr/bin/env node

/**
 * diff-snapshot.js
 *
 * Compares current state against baseline snapshot.
 * Run from repo root: node koder/scripts/diff-snapshot.js
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');
const SNAPSHOT_FILE = path.join(VERSIONS_DIR, '.snapshot.json');

let changes = [];

function loadSnapshot() {
  if (!fs.existsSync(SNAPSHOT_FILE)) {
    console.log('No snapshot found. Run snapshot.js first.');
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(SNAPSHOT_FILE, 'utf8'));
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

function compareArrays(baseline, current, itemName, version) {
  const baseSet = new Set(baseline);
  const currSet = new Set(current);

  for (const id of baseline) {
    if (!currSet.has(id)) {
      changes.push(`[${version}] Removed ${itemName}: ${id}`);
    }
  }

  for (const id of current) {
    if (!baseSet.has(id)) {
      changes.push(`[${version}] Added ${itemName}: ${id}`);
    }
  }
}

function main() {
  console.log('=== DIFF SNAPSHOT ===\n');

  const snapshot = loadSnapshot();
  const index = loadIndex();

  console.log(`Baseline from: ${snapshot.created_at}\n`);

  // Check for added/removed versions
  const baseVersions = new Set(Object.keys(snapshot.versions));
  const currVersions = new Set(index.versions);

  for (const v of baseVersions) {
    if (!currVersions.has(v)) {
      changes.push(`Removed version: ${v}`);
    }
  }

  for (const v of currVersions) {
    if (!baseVersions.has(v)) {
      changes.push(`Added version: ${v}`);
    }
  }

  // Compare each version
  for (const version of index.versions) {
    const baseStats = snapshot.versions[version];
    const spec = loadSpec(version);

    if (!spec) {
      if (baseStats) changes.push(`[${version}] spec.json removed`);
      continue;
    }

    if (!baseStats) {
      console.log(`[${version}] New version (not in baseline)`);
      continue;
    }

    const currStats = analyzeSpec(spec);

    console.log(`Comparing ${version}...`);

    // Check checksum
    if (baseStats.checksum !== currStats.checksum) {
      console.log(`  Checksum changed: ${baseStats.checksum.slice(0, 8)} → ${currStats.checksum.slice(0, 8)}`);

      // Detail the changes
      if (baseStats.feature_count !== currStats.feature_count) {
        changes.push(`[${version}] Feature count: ${baseStats.feature_count} → ${currStats.feature_count}`);
      }

      if (baseStats.task_count !== currStats.task_count) {
        changes.push(`[${version}] Task count: ${baseStats.task_count} → ${currStats.task_count}`);
      }

      if (baseStats.total_hours !== currStats.total_hours) {
        changes.push(`[${version}] Hours: ${baseStats.total_hours} → ${currStats.total_hours}`);
      }

      compareArrays(baseStats.feature_ids, currStats.feature_ids, 'feature', version);
      compareArrays(baseStats.task_ids, currStats.task_ids, 'task', version);
    } else {
      console.log(`  ✓ No changes`);
    }
  }

  console.log('');

  if (changes.length > 0) {
    console.log(`CHANGES DETECTED (${changes.length}):`);
    changes.forEach(c => console.log(`  • ${c}`));
    console.log('\n=== DIFFERENCES FOUND ===');
    process.exit(1);
  } else {
    console.log('✓ No changes from baseline');
    console.log('\n=== NO DIFFERENCES ===');
  }
}

main();
