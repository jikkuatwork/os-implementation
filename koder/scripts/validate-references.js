#!/usr/bin/env node

/**
 * validate-references.js
 *
 * Validates that all artefact references resolve to real files.
 * Run from repo root: node koder/scripts/validate-references.js
 */

const fs = require('fs');
const path = require('path');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');

let errors = [];

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadSpec(version) {
  const specPath = path.join(VERSIONS_DIR, version, 'spec.json');
  if (!fs.existsSync(specPath)) return null;
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
}

function validateArtefacts(version, spec) {
  if (!spec.artefacts) return;

  const versionDir = path.join(VERSIONS_DIR, version);

  for (const [name, relativePath] of Object.entries(spec.artefacts)) {
    const fullPath = path.resolve(versionDir, relativePath);

    if (!fs.existsSync(fullPath)) {
      errors.push(`[${version}] Artefact "${name}" not found: ${relativePath}`);
    } else {
      console.log(`  ✓ ${name}: ${relativePath}`);
    }
  }
}

function main() {
  console.log('=== VALIDATE REFERENCES ===\n');

  const index = loadIndex();

  for (const version of index.versions) {
    const spec = loadSpec(version);
    if (!spec) {
      console.log(`[${version}] No spec.json found`);
      continue;
    }

    console.log(`Checking ${version}...`);
    validateArtefacts(version, spec);
  }

  console.log('');

  if (errors.length > 0) {
    console.log(`ERRORS (${errors.length}):`);
    errors.forEach(e => console.log(`  ✗ ${e}`));
    console.log('\n=== VALIDATION FAILED ===');
    process.exit(1);
  } else {
    console.log('✓ All references valid');
    console.log('\n=== VALIDATION PASSED ===');
  }
}

main();
