#!/usr/bin/env node

/**
 * validate-semantics.js
 *
 * Validates semantic rules that can't be checked structurally.
 * Uses heuristic pattern matching - may have false positives.
 *
 * Usage:
 *   node koder/scripts/validate-semantics.js
 */

const fs = require('fs');
const path = require('path');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');
const RULES_PATH = path.resolve(__dirname, '../rules/semantic-rules.json');

let errors = [];
let warnings = [];
let infos = [];

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadSpec(version) {
  const specPath = path.join(VERSIONS_DIR, version, 'spec.json');
  if (!fs.existsSync(specPath)) return null;
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
}

function loadRules() {
  if (!fs.existsSync(RULES_PATH)) {
    console.warn('Warning: semantic-rules.json not found, using defaults');
    return { rules: [] };
  }
  return JSON.parse(fs.readFileSync(RULES_PATH, 'utf8'));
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

function matchesPatterns(task, patterns) {
  const searchText = [
    task.name || '',
    task.description || '',
    ...(task.acceptance_criteria || [])
  ].join(' ').toLowerCase();

  return patterns.some(p => searchText.includes(p.toLowerCase()));
}

function checkRule(task, rule) {
  // Skip exceptions
  if (rule.exceptions && rule.exceptions.includes(task.id)) {
    return null;
  }

  // Check if task matches the rule's criteria patterns
  if (!matchesPatterns(task, rule.criteria_patterns)) {
    return null; // Rule doesn't apply to this task
  }

  // Check phase requirement
  if (rule.phase && task.phase !== rule.phase) {
    return null; // Wrong phase, rule doesn't apply
  }

  // Check required dependency
  if (rule.required_dependency) {
    const deps = task.dependencies || [];
    if (!deps.includes(rule.required_dependency)) {
      return {
        rule: rule.id,
        severity: rule.severity,
        message: `Task ${task.id} matches "${rule.name}" but missing ` +
                 `dependency ${rule.required_dependency}`
      };
    }
  }

  // Check required phase
  if (rule.required_phase && task.phase !== rule.required_phase) {
    return {
      rule: rule.id,
      severity: rule.severity,
      message: `Task ${task.id} matches "${rule.name}" but has ` +
               `phase "${task.phase}" instead of "${rule.required_phase}"`
    };
  }

  // Check required criteria pattern
  if (rule.required_criteria_pattern) {
    const criteria = (task.acceptance_criteria || []).join(' ').toLowerCase();
    if (!criteria.includes(rule.required_criteria_pattern.toLowerCase())) {
      return {
        rule: rule.id,
        severity: rule.severity,
        message: `Task ${task.id} matches "${rule.name}" but acceptance ` +
                 `criteria don't mention "${rule.required_criteria_pattern}"`
      };
    }
  }

  return null; // Rule passed
}

function validateTask(task, rules) {
  const violations = [];

  for (const rule of rules) {
    const violation = checkRule(task, rule);
    if (violation) {
      violations.push(violation);
    }
  }

  return violations;
}

function validateSpec(version, spec, rules) {
  console.log(`Validating semantics for ${version}...`);

  const tasks = getAllTasks(spec);
  let violations = [];

  for (const task of tasks) {
    violations.push(...validateTask(task, rules));
  }

  // Categorize violations
  violations.forEach(v => {
    const msg = `[${version}] ${v.message}`;
    if (v.severity === 'error') {
      errors.push(msg);
    } else if (v.severity === 'warning') {
      warnings.push(msg);
    } else {
      infos.push(msg);
    }
  });

  return violations.length;
}

function main() {
  console.log('=== VALIDATE SEMANTICS ===\n');

  const index = loadIndex();
  const rulesData = loadRules();
  const rules = rulesData.rules || [];

  console.log(`Loaded ${rules.length} semantic rules\n`);

  let totalViolations = 0;

  // Only validate main versions with tasks
  for (const version of index.versions) {
    if (version === 'deferred' || version === 'ideas') continue;

    const spec = loadSpec(version);
    if (!spec) continue;

    totalViolations += validateSpec(version, spec, rules);
  }

  console.log('');

  // Print results
  if (infos.length > 0) {
    console.log(`INFO (${infos.length}):`);
    infos.forEach(i => console.log(`  ℹ ${i}`));
    console.log('');
  }

  if (warnings.length > 0) {
    console.log(`WARNINGS (${warnings.length}):`);
    warnings.forEach(w => console.log(`  ⚠ ${w}`));
    console.log('');
  }

  if (errors.length > 0) {
    console.log(`ERRORS (${errors.length}):`);
    errors.forEach(e => console.log(`  ✗ ${e}`));
    console.log('\n=== SEMANTIC VALIDATION FAILED ===');
    process.exit(1);
  }

  if (totalViolations === 0) {
    console.log('✓ No semantic violations found');
  } else {
    console.log(`✓ Semantic validation passed (${warnings.length} warnings)`);
  }

  console.log('\n=== SEMANTIC VALIDATION PASSED ===');
}

main();
