#!/usr/bin/env node

/**
 * spec-diff.js
 *
 * Show differences between spec versions or git revisions.
 *
 * Usage:
 *   node koder/scripts/spec-diff.js                    # Compare to last commit
 *   node koder/scripts/spec-diff.js HEAD~3             # Compare to 3 commits ago
 *   node koder/scripts/spec-diff.js --file backup.json # Compare to file
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadCurrentSpec() {
  const index = loadIndex();
  const specPath = path.join(VERSIONS_DIR, index.current, 'spec.json');
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
}

function loadSpecFromGit(revision) {
  const index = loadIndex();
  const relPath = `koder/versions/${index.current}/spec.json`;
  try {
    const content = execSync(`git show ${revision}:${relPath}`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe']
    });
    return JSON.parse(content);
  } catch (e) {
    return null;
  }
}

function loadSpecFromFile(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    return null;
  }
}

function getAllTasks(spec) {
  const tasks = [];

  function extractTasks(obj) {
    if (!obj) return;
    if (Array.isArray(obj)) {
      obj.forEach(extractTasks);
    } else if (typeof obj === 'object') {
      if (obj.id && obj.time_hours !== undefined) {
        tasks.push(obj);
      }
      if (obj.tasks) extractTasks(obj.tasks);
      if (obj.sub_features) extractTasks(obj.sub_features);
      if (obj.features) extractTasks(obj.features);
      if (obj.feature_categories) {
        Object.values(obj.feature_categories).forEach(extractTasks);
      }
    }
  }

  extractTasks(spec);
  return tasks;
}

function getAllFeatures(spec) {
  const features = [];

  function extractFeatures(obj) {
    if (!obj) return;
    if (Array.isArray(obj)) {
      obj.forEach(extractFeatures);
    } else if (typeof obj === 'object') {
      if (obj.id && obj.name && obj.time_hours === undefined && obj.tasks) {
        features.push({ id: obj.id, name: obj.name, enabled: obj.enabled });
      }
      if (obj.sub_features) extractFeatures(obj.sub_features);
      if (obj.features) extractFeatures(obj.features);
      if (obj.feature_categories) {
        Object.values(obj.feature_categories).forEach(extractFeatures);
      }
    }
  }

  extractFeatures(spec);
  return features;
}

function diffTasks(beforeTasks, afterTasks) {
  const changes = [];
  const beforeMap = new Map(beforeTasks.map(t => [t.id, t]));
  const afterMap = new Map(afterTasks.map(t => [t.id, t]));

  // Find added tasks
  for (const [id, task] of afterMap) {
    if (!beforeMap.has(id)) {
      changes.push({
        type: 'added',
        id,
        name: task.name,
        phase: task.phase,
        hours: task.time_hours
      });
    }
  }

  // Find removed tasks
  for (const [id, task] of beforeMap) {
    if (!afterMap.has(id)) {
      changes.push({
        type: 'removed',
        id,
        name: task.name,
        phase: task.phase,
        hours: task.time_hours
      });
    }
  }

  // Find modified tasks
  for (const [id, afterTask] of afterMap) {
    const beforeTask = beforeMap.get(id);
    if (beforeTask) {
      const mods = [];

      if (beforeTask.name !== afterTask.name) {
        mods.push(`name: "${beforeTask.name}" → "${afterTask.name}"`);
      }
      if (beforeTask.phase !== afterTask.phase) {
        mods.push(`phase: ${beforeTask.phase} → ${afterTask.phase}`);
      }
      if (beforeTask.time_hours !== afterTask.time_hours) {
        mods.push(`hours: ${beforeTask.time_hours} → ${afterTask.time_hours}`);
      }

      const beforeDeps = (beforeTask.dependencies || []).sort().join(',');
      const afterDeps = (afterTask.dependencies || []).sort().join(',');
      if (beforeDeps !== afterDeps) {
        const added = (afterTask.dependencies || []).filter(
          d => !(beforeTask.dependencies || []).includes(d)
        );
        const removed = (beforeTask.dependencies || []).filter(
          d => !(afterTask.dependencies || []).includes(d)
        );
        if (added.length > 0) mods.push(`deps added: ${added.join(', ')}`);
        if (removed.length > 0) mods.push(`deps removed: ${removed.join(', ')}`);
      }

      if (mods.length > 0) {
        changes.push({
          type: 'modified',
          id,
          name: afterTask.name,
          modifications: mods
        });
      }
    }
  }

  return changes;
}

function diffTopLevel(before, after) {
  const changes = [];

  if (before.estimated_hours !== after.estimated_hours) {
    changes.push({
      type: 'modified',
      field: 'estimated_hours',
      before: before.estimated_hours,
      after: after.estimated_hours
    });
  }

  if (before.label !== after.label) {
    changes.push({
      type: 'modified',
      field: 'label',
      before: before.label,
      after: after.label
    });
  }

  return changes;
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options = { revision: 'HEAD~1' };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--file' && args[i + 1]) {
      options.file = args[i + 1];
      i++;
    } else if (args[i] === '--help' || args[i] === '-h') {
      options.help = true;
    } else if (!args[i].startsWith('-')) {
      options.revision = args[i];
    }
  }

  return options;
}

function printHelp() {
  console.log(`
Usage: node koder/scripts/spec-diff.js [revision] [options]

Arguments:
  revision         Git revision to compare (default: HEAD~1)

Options:
  --file <path>    Compare to a JSON file instead of git
  --help, -h       Show this help

Examples:
  node koder/scripts/spec-diff.js              # Compare to last commit
  node koder/scripts/spec-diff.js HEAD~3       # Compare to 3 commits ago
  node koder/scripts/spec-diff.js main         # Compare to main branch
  node koder/scripts/spec-diff.js --file old.json
`);
}

function main() {
  const options = parseArgs();

  if (options.help) {
    printHelp();
    return;
  }

  console.log('=== SPEC DIFF ===\n');

  // Load current spec
  const currentSpec = loadCurrentSpec();
  const currentTasks = getAllTasks(currentSpec);

  // Load comparison spec
  let compareSpec;
  let compareLabel;

  if (options.file) {
    compareSpec = loadSpecFromFile(options.file);
    compareLabel = options.file;
  } else {
    compareSpec = loadSpecFromGit(options.revision);
    compareLabel = options.revision;
  }

  if (!compareSpec) {
    console.error(`Error: Could not load spec from ${compareLabel}`);
    process.exit(1);
  }

  const compareTasks = getAllTasks(compareSpec);

  console.log(`Comparing: ${compareLabel} → current\n`);

  // Top-level changes
  const topChanges = diffTopLevel(compareSpec, currentSpec);
  if (topChanges.length > 0) {
    console.log('--- TOP-LEVEL CHANGES ---');
    topChanges.forEach(c => {
      console.log(`  ~ ${c.field}: ${c.before} → ${c.after}`);
    });
    console.log('');
  }

  // Task changes
  const taskChanges = diffTasks(compareTasks, currentTasks);

  const added = taskChanges.filter(c => c.type === 'added');
  const removed = taskChanges.filter(c => c.type === 'removed');
  const modified = taskChanges.filter(c => c.type === 'modified');

  if (added.length > 0) {
    console.log('--- ADDED TASKS ---');
    added.forEach(c => {
      console.log(`  + ${c.id}: ${c.name} [${c.phase || '?'}] ${c.hours}h`);
    });
    console.log('');
  }

  if (removed.length > 0) {
    console.log('--- REMOVED TASKS ---');
    removed.forEach(c => {
      console.log(`  - ${c.id}: ${c.name} [${c.phase || '?'}] ${c.hours}h`);
    });
    console.log('');
  }

  if (modified.length > 0) {
    console.log('--- MODIFIED TASKS ---');
    modified.forEach(c => {
      console.log(`  ~ ${c.id}: ${c.name}`);
      c.modifications.forEach(m => console.log(`      ${m}`));
    });
    console.log('');
  }

  // Summary
  const addedHours = added.reduce((sum, c) => sum + c.hours, 0);
  const removedHours = removed.reduce((sum, c) => sum + c.hours, 0);

  console.log('--- SUMMARY ---');
  console.log(`  Tasks added: ${added.length} (+${addedHours}h)`);
  console.log(`  Tasks removed: ${removed.length} (-${removedHours}h)`);
  console.log(`  Tasks modified: ${modified.length}`);
  console.log(`  Net change: ${addedHours - removedHours}h`);

  if (taskChanges.length === 0 && topChanges.length === 0) {
    console.log('\n  No changes detected.');
  }

  console.log('\n=== END DIFF ===');
}

main();
