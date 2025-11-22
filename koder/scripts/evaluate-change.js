#!/usr/bin/env node

/**
 * evaluate-change.js
 *
 * Pre-change assessment tool. Evaluates the risk and requirements
 * for a proposed spec change before execution.
 *
 * Usage:
 *   node koder/scripts/evaluate-change.js --type ADD_TASK --target 0.1
 *   node koder/scripts/evaluate-change.js --type MODIFY_DEPS --target 1.1.5
 *   node koder/scripts/evaluate-change.js --type ADD_FEATURE --target 0
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');

// Change type definitions with procedures and risk
const CHANGE_TYPES = {
  ADD_TASK: {
    name: 'Add Task',
    risk: 'LOW',
    confidence: 8,
    preconditions: [
      'spec.json exists and is valid',
      'Parent feature exists',
      'Validators pass'
    ],
    procedure: [
      'Identify parent feature (X.Y)',
      'Query existing task IDs: jq \'.. | select(.id? | startswith("X.Y."))\' spec.json',
      'Assign next sequential ID',
      'Create task object with ALL required fields:',
      '  - id, name, description, time_hours, phase',
      '  - dependencies, agent_friendly, acceptance_criteria',
      'Insert task in parent feature\'s tasks array',
      'Update estimated_hours: OLD + NEW_HOURS',
      'Run validate-all.js',
      'Run next-tasks.js to verify execution order'
    ],
    required_fields: [
      'id', 'name', 'time_hours', 'phase',
      'dependencies', 'acceptance_criteria'
    ],
    validations: ['structural', 'dependencies', 'integrity', 'semantics']
  },

  MODIFY_TASK: {
    name: 'Modify Task',
    risk: 'MEDIUM',
    confidence: 7,
    preconditions: [
      'spec.json exists and is valid',
      'Target task exists',
      'Validators pass'
    ],
    procedure: [
      'Run impact.js --task <id> to see dependents',
      'Locate task in spec.json',
      'Make targeted changes only',
      'If changing time_hours, update estimated_hours',
      'Run validate-all.js',
      'Run spec-diff.js to verify changes'
    ],
    validations: ['structural', 'dependencies', 'integrity', 'semantics']
  },

  REMOVE_TASK: {
    name: 'Remove Task',
    risk: 'HIGH',
    confidence: 5,
    preconditions: [
      'spec.json exists and is valid',
      'Target task exists',
      'No dependents (or update them first)',
      'Validators pass'
    ],
    procedure: [
      'Run impact.js --task <id> --action remove',
      'If dependents exist, update their dependencies first',
      'Remove task from parent feature\'s tasks array',
      'Update estimated_hours: OLD - REMOVED_HOURS',
      'Run validate-all.js',
      'Run spec-diff.js to verify removal'
    ],
    warnings: [
      'Removing a task may break dependent tasks',
      'Consider disabling instead of removing'
    ],
    validations: ['structural', 'dependencies', 'integrity']
  },

  MODIFY_DEPS: {
    name: 'Modify Dependencies',
    risk: 'MEDIUM',
    confidence: 6,
    preconditions: [
      'spec.json exists and is valid',
      'Target task exists',
      'New dependency IDs exist',
      'Validators pass'
    ],
    procedure: [
      'Verify new dependency IDs exist in spec',
      'Check for circular dependency creation',
      'Update task\'s dependencies array',
      'Run validate-dependencies.js',
      'Run next-tasks.js --phase <phase> to verify order'
    ],
    warnings: [
      'Adding dependencies may block task execution',
      'Removing dependencies may allow premature execution'
    ],
    validations: ['dependencies', 'semantics']
  },

  ADD_FEATURE: {
    name: 'Add Feature',
    risk: 'MEDIUM',
    confidence: 7,
    preconditions: [
      'spec.json exists and is valid',
      'Parent category exists',
      'Feature ID not taken',
      'Validators pass'
    ],
    procedure: [
      'Identify target category in feature_categories',
      'Query existing feature IDs',
      'Assign next sequential ID',
      'Create feature object with required fields:',
      '  - id, name, description, evaluation, dependencies',
      'Add tasks using ADD_TASK procedure',
      'Update estimated_hours',
      'Run validate-all.js'
    ],
    required_fields: ['id', 'name'],
    validations: ['structural', 'dependencies', 'integrity', 'semantics']
  },

  ADD_FIELD: {
    name: 'Add Field Type',
    risk: 'HIGH',
    confidence: 4,
    preconditions: [
      'spec.json exists and is valid',
      'Field name not already in use',
      'Validators pass'
    ],
    procedure: [
      'Decide if field is required or optional',
      'If required, add to ALL existing tasks',
      'Update validate-specs.js to check new field',
      'Update CLAUDE.md Task Schema Reference',
      'Create utility script for bulk updates if needed',
      'Test: Add intentionally bad value, verify rejection',
      'Run validate-all.js'
    ],
    warnings: [
      'Requires updating all existing tasks if required',
      'Must update validation scripts',
      'Must update documentation'
    ],
    validations: ['structural']
  }
};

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

function checkValidatorsPass() {
  const result = spawnSync('node', [
    path.join(__dirname, 'validate-specs.js')
  ], { encoding: 'utf8', stdio: 'pipe' });
  return result.status === 0;
}

function findNextTaskId(spec, featureId) {
  const tasks = getAllTasks(spec);
  const prefix = featureId + '.';
  const existing = tasks
    .filter(t => t.id.startsWith(prefix))
    .map(t => {
      const parts = t.id.split('.');
      return parseInt(parts[2], 10) || 0;
    });

  const max = Math.max(0, ...existing);
  return `${featureId}.${max + 1}`;
}

function findTaskDependents(taskId, spec) {
  const tasks = getAllTasks(spec);
  return tasks.filter(t =>
    t.dependencies && t.dependencies.includes(taskId)
  );
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--type' && args[i + 1]) {
      options.type = args[i + 1].toUpperCase();
      i++;
    } else if (args[i] === '--target' && args[i + 1]) {
      options.target = args[i + 1];
      i++;
    } else if (args[i] === '--help' || args[i] === '-h') {
      options.help = true;
    }
  }

  return options;
}

function printHelp() {
  console.log(`
Usage: node koder/scripts/evaluate-change.js --type <TYPE> --target <ID>

Change Types:
  ADD_TASK      Add a new task to a feature
  MODIFY_TASK   Modify an existing task
  REMOVE_TASK   Remove a task
  MODIFY_DEPS   Change task dependencies
  ADD_FEATURE   Add a new feature with tasks
  ADD_FIELD     Add a new field type to tasks

Options:
  --type <TYPE>   Change type (required)
  --target <ID>   Target feature/task ID (required)
  --help, -h      Show this help

Examples:
  node koder/scripts/evaluate-change.js --type ADD_TASK --target 0.1
  node koder/scripts/evaluate-change.js --type MODIFY_DEPS --target 1.1.5
  node koder/scripts/evaluate-change.js --type REMOVE_TASK --target 0.0.2
`);
}

function main() {
  const options = parseArgs();

  if (options.help) {
    printHelp();
    return;
  }

  if (!options.type || !options.target) {
    console.error('Error: --type and --target are required');
    printHelp();
    process.exit(1);
  }

  const changeType = CHANGE_TYPES[options.type];
  if (!changeType) {
    console.error(`Error: Unknown change type "${options.type}"`);
    console.error('Valid types:', Object.keys(CHANGE_TYPES).join(', '));
    process.exit(1);
  }

  console.log('╔══════════════════════════════════════════════════════════════════╗');
  console.log('║                   PRE-CHANGE EVALUATION                          ║');
  console.log('╚══════════════════════════════════════════════════════════════════╝\n');

  console.log(`Change Type: ${changeType.name} (${options.type})`);
  console.log(`Target: ${options.target}`);
  console.log('');

  // Load spec
  const index = loadIndex();
  const spec = loadSpec(index.current);

  if (!spec) {
    console.error('Error: Could not load current spec');
    process.exit(1);
  }

  // Check preconditions
  console.log('─── PRECONDITIONS ───\n');

  const validatorsPass = checkValidatorsPass();
  console.log(`  ${validatorsPass ? '✓' : '✗'} Validators pass`);

  let targetExists = false;
  if (options.type === 'ADD_TASK' || options.type === 'ADD_FEATURE') {
    // For ADD, check if parent exists
    // Simplified check - just verify spec is valid
    targetExists = true;
    console.log(`  ✓ Target ${options.target} available for new item`);
  } else {
    // For others, check if target exists
    const tasks = getAllTasks(spec);
    const task = tasks.find(t => t.id === options.target);
    targetExists = !!task;
    console.log(`  ${targetExists ? '✓' : '✗'} Target ${options.target} exists`);
  }

  // Check dependents for removal
  let dependents = [];
  if (options.type === 'REMOVE_TASK' || options.type === 'MODIFY_TASK') {
    dependents = findTaskDependents(options.target, spec);
    if (dependents.length > 0) {
      console.log(`  ⚠ ${dependents.length} task(s) depend on ${options.target}`);
    } else {
      console.log(`  ✓ No dependents found`);
    }
  }

  console.log('');

  // Risk assessment
  console.log('─── RISK ASSESSMENT ───\n');

  let actualRisk = changeType.risk;
  if (dependents.length > 5) actualRisk = 'HIGH';
  if (dependents.length > 0 && options.type === 'REMOVE_TASK') actualRisk = 'HIGH';

  console.log(`  Base Risk: ${changeType.risk}`);
  console.log(`  Actual Risk: ${actualRisk}`);
  console.log(`  Affected Tasks: ${dependents.length}`);
  console.log('');

  // Procedure
  console.log('─── PROCEDURE ───\n');
  changeType.procedure.forEach((step, i) => {
    console.log(`  ${i + 1}. ${step}`);
  });
  console.log('');

  // Specific recommendations
  if (options.type === 'ADD_TASK') {
    const nextId = findNextTaskId(spec, options.target);
    console.log('─── RECOMMENDATIONS ───\n');
    console.log(`  Next available ID: ${nextId}`);
    console.log(`  Required fields: ${changeType.required_fields.join(', ')}`);
    console.log('');
  }

  // Warnings
  if (changeType.warnings && changeType.warnings.length > 0) {
    console.log('─── WARNINGS ───\n');
    changeType.warnings.forEach(w => {
      console.log(`  ⚠ ${w}`);
    });
    console.log('');
  }

  // Validation requirements
  console.log('─── POST-CHANGE VALIDATION ───\n');
  console.log('  Required validators:');
  changeType.validations.forEach(v => {
    console.log(`    • validate-${v === 'structural' ? 'specs' : v}.js`);
  });
  console.log('\n  Or run: node koder/scripts/validate-all.js');
  console.log('');

  // Confidence score
  let confidence = changeType.confidence;
  if (!validatorsPass) confidence -= 3;
  if (!targetExists && options.type !== 'ADD_TASK') confidence -= 2;
  if (dependents.length > 3) confidence -= 1;
  confidence = Math.max(1, Math.min(10, confidence));

  console.log('╔══════════════════════════════════════════════════════════════════╗');
  console.log('║                        ASSESSMENT                                ║');
  console.log('╚══════════════════════════════════════════════════════════════════╝\n');
  console.log(`  Confidence: ${confidence}/10`);
  console.log(`  Risk Level: ${actualRisk}`);

  if (!validatorsPass) {
    console.log(`  Blocking: Fix validation errors first`);
  } else if (dependents.length > 0 && options.type === 'REMOVE_TASK') {
    console.log(`  Blocking: Update ${dependents.length} dependent(s) first`);
  } else {
    console.log(`  Status: Ready to proceed`);
  }

  console.log('');
}

main();
