#!/usr/bin/env node

/**
 * validate-all.js
 *
 * Run all validation scripts in sequence.
 * Single command for post-change verification.
 *
 * Usage:
 *   node koder/scripts/validate-all.js
 *   node koder/scripts/validate-all.js --strict  # Fail on warnings
 */

const { execSync, spawnSync } = require('child_process');
const path = require('path');

const SCRIPTS_DIR = __dirname;

const validators = [
  { name: 'Structural', script: 'validate-specs.js' },
  { name: 'Dependencies', script: 'validate-dependencies.js' },
  { name: 'Integrity', script: 'validate-integrity.js' },
  { name: 'Semantics', script: 'validate-semantics.js' }
];

function parseArgs() {
  const args = process.argv.slice(2);
  return {
    strict: args.includes('--strict'),
    help: args.includes('--help') || args.includes('-h')
  };
}

function printHelp() {
  console.log(`
Usage: node koder/scripts/validate-all.js [options]

Options:
  --strict    Fail if any warnings are found
  --help, -h  Show this help

Runs all validators in sequence:
  1. validate-specs.js      - Structure, required fields, ID format
  2. validate-dependencies.js - Circular deps, missing references
  3. validate-integrity.js  - Counts, hour totals, checksums
  4. validate-semantics.js  - Semantic rules (heuristic)
`);
}

function runValidator(validator) {
  const scriptPath = path.join(SCRIPTS_DIR, validator.script);
  const result = spawnSync('node', [scriptPath], {
    encoding: 'utf8',
    stdio: ['inherit', 'pipe', 'pipe']
  });

  return {
    name: validator.name,
    exitCode: result.status,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
    hasWarnings: (result.stdout || '').includes('WARNING')
  };
}

function main() {
  const options = parseArgs();

  if (options.help) {
    printHelp();
    return;
  }

  console.log('╔══════════════════════════════════════════════════════════════════╗');
  console.log('║                    FULL VALIDATION SUITE                         ║');
  console.log('╚══════════════════════════════════════════════════════════════════╝\n');

  const results = [];
  let allPassed = true;
  let hasWarnings = false;

  for (const validator of validators) {
    console.log(`─── ${validator.name.toUpperCase()} VALIDATION ───\n`);

    const result = runValidator(validator);
    results.push(result);

    // Print output
    if (result.stdout) {
      console.log(result.stdout);
    }
    if (result.stderr) {
      console.error(result.stderr);
    }

    if (result.exitCode !== 0) {
      allPassed = false;
    }
    if (result.hasWarnings) {
      hasWarnings = true;
    }

    console.log('');
  }

  // Summary
  console.log('╔══════════════════════════════════════════════════════════════════╗');
  console.log('║                         SUMMARY                                  ║');
  console.log('╚══════════════════════════════════════════════════════════════════╝\n');

  results.forEach(r => {
    const status = r.exitCode === 0
      ? (r.hasWarnings ? '⚠' : '✓')
      : '✗';
    const statusText = r.exitCode === 0
      ? (r.hasWarnings ? 'PASSED (warnings)' : 'PASSED')
      : 'FAILED';
    console.log(`  ${status} ${r.name}: ${statusText}`);
  });

  console.log('');

  if (!allPassed) {
    console.log('══════════════════════════════════════════════════════════════════');
    console.log('  VALIDATION FAILED - Fix errors before committing');
    console.log('══════════════════════════════════════════════════════════════════');
    process.exit(1);
  }

  if (hasWarnings && options.strict) {
    console.log('══════════════════════════════════════════════════════════════════');
    console.log('  VALIDATION FAILED (strict mode) - Fix warnings before committing');
    console.log('══════════════════════════════════════════════════════════════════');
    process.exit(1);
  }

  console.log('══════════════════════════════════════════════════════════════════');
  console.log('  ALL VALIDATIONS PASSED');
  console.log('══════════════════════════════════════════════════════════════════');
}

main();
