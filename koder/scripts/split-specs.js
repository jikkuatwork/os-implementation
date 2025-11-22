#!/usr/bin/env node

/**
 * split-specs.js
 *
 * Splits features-evaluation.json into version-specific spec.json files.
 * Run from repo root: node koder/scripts/split-specs.js
 */

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '../..');
const SOURCE_FILE = path.join(REPO_ROOT, 'features-evaluation.json');
const VERSIONS_DIR = path.join(REPO_ROOT, 'koder/versions');

// Version configuration with labels and estimated hours
const VERSION_CONFIG = {
  'v0.010': { label: 'Core Deal Flow + Portfolio Basics', estimated_hours: null }, // computed from tasks
  'v0.020': { label: 'AI & Insights', estimated_hours: null },
  'v0.030': { label: 'Startup Dashboard', estimated_hours: null },
  'v0.040': { label: 'Portfolio Management', estimated_hours: null },
  'v0.050': { label: 'Enhancements', estimated_hours: null },
  'deferred': { label: 'Future / Low Priority', estimated_hours: null }
};

function loadSourceData() {
  const raw = fs.readFileSync(SOURCE_FILE, 'utf8');
  return JSON.parse(raw);
}

function extractFeaturesForVersion(data, targetVersion) {
  const result = {};

  for (const [categoryKey, category] of Object.entries(data.feature_categories)) {
    const matchingFeatures = category.features.filter(f => f.recommendation_phase === targetVersion);

    if (matchingFeatures.length > 0) {
      // Add enabled: true to each feature if not present
      const featuresWithEnabled = matchingFeatures.map(f => ({
        ...f,
        enabled: f.enabled !== undefined ? f.enabled : true
      }));

      result[categoryKey] = {
        name: category.name,
        description: category.description,
        features: featuresWithEnabled
      };
    }
  }

  return result;
}

function computeEstimatedHours(featureCategories) {
  let total = 0;

  for (const category of Object.values(featureCategories)) {
    for (const feature of category.features) {
      if (feature.tasks && Array.isArray(feature.tasks)) {
        total += feature.tasks.reduce((sum, task) => sum + (task.time_hours || 0), 0);
      } else {
        // Estimate from time_weeks if no tasks
        const timeWeeks = feature.evaluation?.time_weeks;
        if (timeWeeks) {
          const weeks = parseFloat(timeWeeks.split('-')[0]) || 0;
          total += weeks * 40; // 40 hours per week
        }
      }
    }
  }

  return total;
}

function createSpecJson(version, featureCategories, artefacts = null) {
  const config = VERSION_CONFIG[version] || { label: version, estimated_hours: null };
  const estimatedHours = computeEstimatedHours(featureCategories);

  const spec = {
    version,
    label: config.label,
    estimated_hours: estimatedHours || null,
    feature_categories: featureCategories
  };

  if (artefacts) {
    spec.artefacts = artefacts;
  }

  return spec;
}

function writeSpecFile(version, spec) {
  const versionDir = path.join(VERSIONS_DIR, version);
  const specPath = path.join(versionDir, 'spec.json');

  // Ensure directory exists
  if (!fs.existsSync(versionDir)) {
    fs.mkdirSync(versionDir, { recursive: true });
  }

  fs.writeFileSync(specPath, JSON.stringify(spec, null, 2) + '\n');
  console.log(`  Created: ${specPath}`);

  return spec;
}

function printSummary(results) {
  console.log('\n=== SPLIT SUMMARY ===\n');

  let totalFeatures = 0;
  let totalTasks = 0;
  let totalHours = 0;

  for (const [version, spec] of Object.entries(results)) {
    let featureCount = 0;
    let taskCount = 0;

    for (const category of Object.values(spec.feature_categories)) {
      featureCount += category.features.length;
      for (const feature of category.features) {
        taskCount += (feature.tasks?.length || 0);
      }
    }

    console.log(`${version}:`);
    console.log(`  Features: ${featureCount}`);
    console.log(`  Tasks: ${taskCount}`);
    console.log(`  Hours: ${spec.estimated_hours || 'N/A'}`);
    console.log('');

    totalFeatures += featureCount;
    totalTasks += taskCount;
    totalHours += (spec.estimated_hours || 0);
  }

  console.log('TOTAL:');
  console.log(`  Features: ${totalFeatures}`);
  console.log(`  Tasks: ${totalTasks}`);
  console.log(`  Hours: ${totalHours}`);
}

function main() {
  console.log('=== SPLIT SPECS ===\n');
  console.log(`Source: ${SOURCE_FILE}`);
  console.log(`Target: ${VERSIONS_DIR}\n`);

  // Load source data
  const data = loadSourceData();
  console.log('Loaded source data.\n');

  const results = {};
  const versions = Object.keys(VERSION_CONFIG);

  for (const version of versions) {
    console.log(`Processing ${version}...`);

    const featureCategories = extractFeaturesForVersion(data, version);

    // Special case: v0.010 has schema artefact
    const artefacts = version === 'v0.010' ? { schema: './artefacts/schema.sql' } : null;

    const spec = createSpecJson(version, featureCategories, artefacts);
    results[version] = writeSpecFile(version, spec);
  }

  printSummary(results);

  console.log('\n=== SPLIT COMPLETE ===');
}

main();
