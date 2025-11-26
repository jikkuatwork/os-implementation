#!/usr/bin/env node

/**
 * status.js
 *
 * Shows progress dashboard for current version.
 * Run from repo root: node koder/scripts/status.js
 *
 * Options:
 *   --agent opus     Use progress-opus.json (for multi-model dev)
 *   --agent gemini   Use progress-gemini.json
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const options = { agent: null };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--agent' && args[i + 1]) {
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

function analyzeProgress(spec, progress) {
  const features = extractFeatures(spec);

  const stats = {
    total_tasks: 0,
    completed: 0,
    in_progress: 0,
    pending: 0,
    total_hours: 0,
    completed_hours: 0,
    remaining_hours: 0,
    agent_friendly: 0,
    needs_review: 0,
    blocked: 0,
    ready: 0,
    // Phase breakdown
    ui_total: 0,
    ui_completed: 0,
    ui_hours: 0,
    ui_completed_hours: 0,
    backend_total: 0,
    backend_completed: 0,
    backend_hours: 0,
    backend_completed_hours: 0
  };

  const allTaskIds = new Set();
  const completedTaskIds = new Set();

  // First pass: collect all tasks and their status
  for (const feature of features) {
    if (!feature.tasks) continue;

    for (const task of feature.tasks) {
      allTaskIds.add(task.id);
      stats.total_tasks++;
      stats.total_hours += task.time_hours || 0;

      const status = getTaskStatus(task.id, progress);
      const phase = task.phase || 'backend';
      const hours = task.time_hours || 0;

      // Track phase stats
      if (phase === 'ui') {
        stats.ui_total++;
        stats.ui_hours += hours;
      } else {
        stats.backend_total++;
        stats.backend_hours += hours;
      }

      if (status === 'completed') {
        stats.completed++;
        stats.completed_hours += hours;
        completedTaskIds.add(task.id);
        if (phase === 'ui') stats.ui_completed++;
        else stats.backend_completed++;
        if (phase === 'ui') stats.ui_completed_hours += hours;
        else stats.backend_completed_hours += hours;
      } else if (status === 'in_progress') {
        stats.in_progress++;
        stats.remaining_hours += hours;
      } else {
        stats.pending++;
        stats.remaining_hours += hours;
      }

      if (task.agent_friendly === true) stats.agent_friendly++;
      if (task.agent_friendly === false) stats.needs_review++;
    }
  }

  // Second pass: check blocked vs ready
  for (const feature of features) {
    if (!feature.tasks) continue;

    for (const task of feature.tasks) {
      const status = getTaskStatus(task.id, progress);
      if (status === 'completed') continue;

      const deps = task.dependencies || [];
      const allDepsMet = deps.every(d => completedTaskIds.has(d));

      if (allDepsMet) {
        stats.ready++;
      } else {
        stats.blocked++;
      }
    }
  }

  return stats;
}

function formatPercent(value, total) {
  if (total === 0) return '0%';
  return Math.round(value / total * 100) + '%';
}

function formatHours(hours) {
  const days = Math.floor(hours / 8);
  const remaining = hours % 8;
  if (days > 0) {
    return `${hours}h (~${days}d ${remaining}h)`;
  }
  return `${hours}h`;
}

function main() {
  const agentLabel = OPTIONS.agent ? ` (${OPTIONS.agent.toUpperCase()})` : '';
  console.log(`=== PROJECT STATUS${agentLabel} ===\n`);

  const index = loadIndex();
  const currentVersion = index.current;

  console.log(`Current Version: ${currentVersion}`);
  if (OPTIONS.agent) {
    console.log(`Progress File: implementations/${OPTIONS.agent}/progress.json`);
  }
  console.log('');

  const spec = loadSpec(currentVersion);
  if (!spec) {
    console.log(`No spec.json found for ${currentVersion}`);
    process.exit(1);
  }

  const progress = loadProgress(currentVersion);
  const stats = analyzeProgress(spec, progress);

  console.log(`Label: ${spec.label || 'N/A'}\n`);

  console.log('--- TASKS ---');
  console.log(`  Total:       ${stats.total_tasks}`);
  console.log(`  Completed:   ${stats.completed} (${formatPercent(stats.completed, stats.total_tasks)})`);
  console.log(`  In Progress: ${stats.in_progress}`);
  console.log(`  Pending:     ${stats.pending}`);
  console.log('');

  console.log('--- HOURS ---');
  console.log(`  Total:     ${formatHours(stats.total_hours)}`);
  console.log(`  Completed: ${formatHours(stats.completed_hours)}`);
  console.log(`  Remaining: ${formatHours(stats.remaining_hours)}`);
  console.log('');

  console.log('--- PROGRESS ---');
  const progressBar = '█'.repeat(Math.round(stats.completed / stats.total_tasks * 20)) +
                      '░'.repeat(20 - Math.round(stats.completed / stats.total_tasks * 20));
  console.log(`  [${progressBar}] ${formatPercent(stats.completed, stats.total_tasks)}`);
  console.log('');

  console.log('--- PHASE BREAKDOWN ---');
  console.log(`  UI Phase (mock data):     ${stats.ui_total} tasks, ${formatHours(stats.ui_hours)}`);
  console.log(`    Completed: ${stats.ui_completed}/${stats.ui_total} (${formatPercent(stats.ui_completed, stats.ui_total)})`);
  console.log(`  Backend Phase (Supabase): ${stats.backend_total} tasks, ${formatHours(stats.backend_hours)}`);
  console.log(`    Completed: ${stats.backend_completed}/${stats.backend_total} (${formatPercent(stats.backend_completed, stats.backend_total)})`);
  console.log('');

  console.log('--- AGENT WORKFLOW ---');
  console.log(`  Agent-friendly: ${stats.agent_friendly}/${stats.total_tasks} (${formatPercent(stats.agent_friendly, stats.total_tasks)})`);
  console.log(`  Needs review:   ${stats.needs_review}/${stats.total_tasks}`);
  console.log(`  Ready to start: ${stats.ready} tasks`);
  console.log(`  Blocked:        ${stats.blocked} tasks`);
  console.log('');

  console.log('--- USAGE ---');
  console.log('  To see UI-only tasks:      node koder/scripts/next-tasks.js --phase ui');
  console.log('  To see backend-only tasks: node koder/scripts/next-tasks.js --phase backend');
  console.log('');

  console.log('=== END STATUS ===');
}

main();
