#!/usr/bin/env node

/**
 * impact.js
 *
 * Analyze the impact of changing or removing a task/feature.
 * Shows what depends on the target and would be affected.
 *
 * Usage:
 *   node koder/scripts/impact.js --task 0.0.3
 *   node koder/scripts/impact.js --task 0.0.3 --action remove
 *   node koder/scripts/impact.js --feature 0.1
 */

const fs = require('fs');
const path = require('path');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadSpec(version) {
  const specPath = path.join(VERSIONS_DIR, version, 'spec.json');
  if (!fs.existsSync(specPath)) return null;
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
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
      if (obj.id && obj.name && !obj.time_hours) {
        features.push(obj);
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

function findDirectDependents(targetId, tasks) {
  return tasks.filter(task =>
    task.dependencies && task.dependencies.includes(targetId)
  );
}

function findTransitiveDependents(targetId, tasks, visited = new Set()) {
  if (visited.has(targetId)) return [];
  visited.add(targetId);

  const direct = findDirectDependents(targetId, tasks);
  const transitive = [];

  for (const dep of direct) {
    transitive.push(...findTransitiveDependents(dep.id, tasks, visited));
  }

  return [...direct, ...transitive];
}

function findTaskById(taskId, tasks) {
  return tasks.find(t => t.id === taskId);
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options = { action: 'analyze' };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--task' && args[i + 1]) {
      options.task = args[i + 1];
      i++;
    } else if (args[i] === '--feature' && args[i + 1]) {
      options.feature = args[i + 1];
      i++;
    } else if (args[i] === '--action' && args[i + 1]) {
      options.action = args[i + 1];
      i++;
    } else if (args[i] === '--help' || args[i] === '-h') {
      options.help = true;
    }
  }

  return options;
}

function printHelp() {
  console.log(`
Usage: node koder/scripts/impact.js [options]

Options:
  --task <id>      Analyze impact of a task (e.g., 0.0.3)
  --feature <id>   Analyze impact of a feature (e.g., 0.1)
  --action <type>  Action type: analyze (default), remove, modify
  --help, -h       Show this help

Examples:
  node koder/scripts/impact.js --task 0.0.3
  node koder/scripts/impact.js --task 0.0.3 --action remove
  node koder/scripts/impact.js --feature 0.1
`);
}

function main() {
  const options = parseArgs();

  if (options.help) {
    printHelp();
    return;
  }

  if (!options.task && !options.feature) {
    console.error('Error: Must specify --task or --feature');
    printHelp();
    process.exit(1);
  }

  const index = loadIndex();
  const currentVersion = index.current;
  const spec = loadSpec(currentVersion);

  if (!spec) {
    console.error(`Error: Could not load spec for ${currentVersion}`);
    process.exit(1);
  }

  const tasks = getAllTasks(spec);
  const targetId = options.task || options.feature;

  console.log('=== IMPACT ANALYSIS ===\n');
  console.log(`Target: ${targetId}`);
  console.log(`Action: ${options.action}`);
  console.log(`Version: ${currentVersion}\n`);

  // Find the target
  const targetTask = findTaskById(targetId, tasks);
  if (targetTask) {
    console.log('--- TARGET INFO ---');
    console.log(`  Name: ${targetTask.name}`);
    console.log(`  Phase: ${targetTask.phase || 'not set'}`);
    console.log(`  Hours: ${targetTask.time_hours}h`);
    console.log(`  Dependencies: ${targetTask.dependencies?.length || 0}`);
    if (targetTask.dependencies?.length > 0) {
      targetTask.dependencies.forEach(d => console.log(`    → ${d}`));
    }
    console.log('');
  } else {
    console.log(`  Target ${targetId} not found as task\n`);
  }

  // Find dependents
  const directDeps = findDirectDependents(targetId, tasks);
  const allDeps = findTransitiveDependents(targetId, tasks);
  const uniqueDeps = [...new Map(allDeps.map(t => [t.id, t])).values()];

  console.log('--- DIRECT DEPENDENTS ---');
  if (directDeps.length === 0) {
    console.log('  None');
  } else {
    directDeps.forEach(t => {
      console.log(`  ${t.id}: ${t.name} [${t.phase || '?'}]`);
    });
  }
  console.log('');

  console.log('--- TRANSITIVE DEPENDENTS ---');
  const transitiveDeps = uniqueDeps.filter(
    t => !directDeps.find(d => d.id === t.id)
  );
  if (transitiveDeps.length === 0) {
    console.log('  None');
  } else {
    transitiveDeps.forEach(t => {
      console.log(`  ${t.id}: ${t.name} [${t.phase || '?'}]`);
    });
  }
  console.log('');

  // Impact summary
  const totalHours = uniqueDeps.reduce((sum, t) => sum + t.time_hours, 0);

  console.log('--- IMPACT SUMMARY ---');
  console.log(`  Direct dependents: ${directDeps.length}`);
  console.log(`  Total affected: ${uniqueDeps.length}`);
  console.log(`  Affected hours: ${totalHours}h`);

  // Risk assessment
  let risk = 'LOW';
  if (uniqueDeps.length > 5) risk = 'MEDIUM';
  if (uniqueDeps.length > 10) risk = 'HIGH';
  if (options.action === 'remove' && uniqueDeps.length > 0) {
    risk = uniqueDeps.length > 3 ? 'HIGH' : 'MEDIUM';
  }

  console.log(`  Risk level: ${risk}`);
  console.log('');

  // Action-specific warnings
  if (options.action === 'remove') {
    console.log('--- REMOVAL WARNINGS ---');
    if (uniqueDeps.length > 0) {
      console.log(`  ⚠ Removing ${targetId} will break ${uniqueDeps.length} task(s)`);
      console.log('  ⚠ Update dependencies in affected tasks first');
    } else {
      console.log('  ✓ Safe to remove - no dependents');
    }
  } else if (options.action === 'modify') {
    console.log('--- MODIFICATION WARNINGS ---');
    if (uniqueDeps.length > 0) {
      console.log(`  ⚠ Changes to ${targetId} may affect ${uniqueDeps.length} task(s)`);
      console.log('  ⚠ Review acceptance criteria compatibility');
    } else {
      console.log('  ✓ Low risk - no dependents affected');
    }
  }

  console.log('\n=== END ANALYSIS ===');
}

main();
