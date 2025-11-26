#!/usr/bin/env node

/**
 * next-tasks.js
 *
 * Lists tasks ready to start (all dependencies satisfied).
 * Run from repo root: node koder/scripts/next-tasks.js
 *
 * Options:
 *   --phase ui       Show only UI tasks (can be done with mock data)
 *   --phase backend  Show only backend tasks (need Supabase)
 *   --phase all      Show all tasks (default)
 *   --agent opus     Use progress-opus.json (for multi-model dev)
 *   --agent gemini   Use progress-gemini.json
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const options = { phase: 'all', agent: null };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--phase' && args[i + 1]) {
      options.phase = args[i + 1].toLowerCase();
      i++;
    } else if (args[i] === '--agent' && args[i + 1]) {
      options.agent = args[i + 1].toLowerCase();
      i++;
    }
  }

  return options;
}

const OPTIONS = parseArgs();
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

function loadProgress(version) {
  // If agent specified, look in implementations/{agent}/progress.json
  // Otherwise fall back to koder/versions/{version}/progress.json
  if (OPTIONS.agent) {
    const implProgressPath = path.resolve(__dirname, '../../implementations', OPTIONS.agent, 'progress.json');
    if (fs.existsSync(implProgressPath)) {
      return JSON.parse(fs.readFileSync(implProgressPath, 'utf8'));
    }
    // Fallback to legacy location
    const legacyPath = path.join(VERSIONS_DIR, version, `progress-${OPTIONS.agent}.json`);
    if (fs.existsSync(legacyPath)) {
      return JSON.parse(fs.readFileSync(legacyPath, 'utf8'));
    }
    return { tasks: {} };
  }

  // Default progress file (no agent specified)
  const progressPath = path.join(VERSIONS_DIR, version, 'progress.json');
  if (!fs.existsSync(progressPath)) return { tasks: {} };
  return JSON.parse(fs.readFileSync(progressPath, 'utf8'));
}

function extractFeatures(spec) {
  if (spec.feature_categories) {
    return Object.values(spec.feature_categories).flatMap(c => c.features || []);
  } else if (spec.features) {
    return spec.features;
  }
  return [];
}

function getTaskStatus(taskId, progress) {
  return progress.tasks[taskId] || 'pending';
}

function findReadyTasks(spec, progress, phaseFilter = 'all') {
  const features = extractFeatures(spec);
  const completedTasks = new Set();
  const allTasks = [];

  // First pass: collect completed tasks and all tasks
  for (const feature of features) {
    if (!feature.tasks) continue;

    for (const task of feature.tasks) {
      const status = getTaskStatus(task.id, progress);

      if (status === 'completed') {
        completedTasks.add(task.id);
      }

      allTasks.push({
        ...task,
        feature_id: feature.id,
        feature_name: feature.name,
        status
      });
    }
  }

  // Second pass: find tasks ready to start
  const readyTasks = [];

  for (const task of allTasks) {
    if (task.status === 'completed') continue;

    // Filter by phase if specified
    if (phaseFilter !== 'all') {
      const taskPhase = task.phase || 'backend';
      if (taskPhase !== phaseFilter) continue;
    }

    const deps = task.dependencies || [];
    // For UI phase, only check dependencies on other UI tasks
    // Backend tasks can depend on anything
    const allDepsMet = deps.every(d => {
      if (completedTasks.has(d)) return true;
      // For UI phase, treat backend deps as "met" (will use mock)
      if (phaseFilter === 'ui') {
        const depTask = allTasks.find(t => t.id === d);
        if (depTask && depTask.phase === 'backend') return true;
      }
      return false;
    });

    if (allDepsMet) {
      readyTasks.push(task);
    }
  }

  // Sort by: in_progress first, then by feature order
  readyTasks.sort((a, b) => {
    if (a.status === 'in_progress' && b.status !== 'in_progress') return -1;
    if (b.status === 'in_progress' && a.status !== 'in_progress') return 1;
    return a.id.localeCompare(b.id);
  });

  return readyTasks;
}

function formatTask(task) {
  const agentIcon = task.agent_friendly ? '🤖' : '👤';
  const statusIcon = task.status === 'in_progress' ? '▶' : '○';
  const phaseIcon = task.phase === 'ui' ? '[UI]' : '[BE]';

  let output = '';
  output += `${statusIcon} ${task.id}: ${task.name} ${phaseIcon} ${agentIcon}\n`;
  output += `   Feature: ${task.feature_name} (${task.feature_id})\n`;
  output += `   Hours: ${task.time_hours}h\n`;

  if (task.dependencies && task.dependencies.length > 0) {
    output += `   Deps: ${task.dependencies.join(', ')} ✓\n`;
  }

  if (task.acceptance_criteria && task.acceptance_criteria.length > 0) {
    output += `   Criteria:\n`;
    for (const criterion of task.acceptance_criteria.slice(0, 3)) {
      output += `     - ${criterion}\n`;
    }
    if (task.acceptance_criteria.length > 3) {
      output += `     ... and ${task.acceptance_criteria.length - 3} more\n`;
    }
  }

  return output;
}

function main() {
  const phaseLabel = OPTIONS.phase === 'all' ? 'All Phases' :
                     OPTIONS.phase === 'ui' ? 'UI Only (mock data)' :
                     'Backend Only (Supabase)';

  const agentLabel = OPTIONS.agent ? ` (${OPTIONS.agent.toUpperCase()})` : '';
  console.log(`=== NEXT TASKS${agentLabel} ===\n`);

  const index = loadIndex();
  const currentVersion = index.current;

  console.log(`Version: ${currentVersion}`);
  if (OPTIONS.agent) {
    console.log(`Progress File: implementations/${OPTIONS.agent}/progress.json`);
  }
  console.log(`Phase Filter: ${phaseLabel}\n`);

  const spec = loadSpec(currentVersion);
  if (!spec) {
    console.log(`No spec.json found for ${currentVersion}`);
    process.exit(1);
  }

  const progress = loadProgress(currentVersion);
  const readyTasks = findReadyTasks(spec, progress, OPTIONS.phase);

  if (readyTasks.length === 0) {
    console.log('No tasks ready to start.');
    console.log('Either all tasks are completed, or remaining tasks have unmet dependencies.');
    process.exit(0);
  }

  // Separate in_progress and ready
  const inProgress = readyTasks.filter(t => t.status === 'in_progress');
  const ready = readyTasks.filter(t => t.status !== 'in_progress');

  if (inProgress.length > 0) {
    console.log(`--- IN PROGRESS (${inProgress.length}) ---\n`);
    for (const task of inProgress) {
      console.log(formatTask(task));
    }
  }

  console.log(`--- READY TO START (${ready.length}) ---\n`);

  // Show first 10 ready tasks
  const toShow = ready.slice(0, 10);
  for (const task of toShow) {
    console.log(formatTask(task));
  }

  if (ready.length > 10) {
    console.log(`... and ${ready.length - 10} more tasks ready\n`);
  }

  // Summary
  console.log('--- SUMMARY ---');
  console.log(`  In Progress: ${inProgress.length}`);
  console.log(`  Ready: ${ready.length}`);

  const agentFriendly = readyTasks.filter(t => t.agent_friendly).length;
  console.log(`  Agent-friendly: ${agentFriendly}/${readyTasks.length}`);

  const totalHours = readyTasks.reduce((sum, t) => sum + (t.time_hours || 0), 0);
  console.log(`  Total hours (ready): ${totalHours}h`);

  console.log('\n=== END ===');
}

main();
