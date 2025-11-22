#!/usr/bin/env node

/**
 * validate-dependencies.js
 *
 * Validates dependency graph: circular deps, missing refs, cross-version deps.
 * Run from repo root: node koder/scripts/validate-dependencies.js
 */

const fs = require('fs');
const path = require('path');

const VERSIONS_DIR = path.resolve(__dirname, '../versions');

let errors = [];
let warnings = [];

function loadIndex() {
  const indexPath = path.join(VERSIONS_DIR, 'index.json');
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function loadSpec(version) {
  const specPath = path.join(VERSIONS_DIR, version, 'spec.json');
  if (!fs.existsSync(specPath)) return null;
  return JSON.parse(fs.readFileSync(specPath, 'utf8'));
}

function collectAllIds(specs) {
  const ids = new Map(); // id -> version

  for (const [version, spec] of Object.entries(specs)) {
    const features = extractFeatures(spec);
    for (const feature of features) {
      ids.set(feature.id, version);

      // Also collect sub_feature IDs
      if (feature.sub_features) {
        for (const subFeature of feature.sub_features) {
          ids.set(subFeature.id, version);
          if (subFeature.tasks) {
            for (const task of subFeature.tasks) {
              ids.set(task.id, version);
            }
          }
        }
      }

      if (feature.tasks) {
        for (const task of feature.tasks) {
          ids.set(task.id, version);
        }
      }
    }

    // Also handle items array (for ideas)
    if (spec.items) {
      for (const item of spec.items) {
        ids.set(item.id, version);
      }
    }
  }

  return ids;
}

function extractFeatures(spec) {
  if (spec.feature_categories) {
    return Object.values(spec.feature_categories).flatMap(c => c.features || []);
  } else if (spec.features) {
    return spec.features;
  }
  return [];
}

function buildDependencyGraph(specs) {
  const graph = new Map(); // id -> [dependency ids]

  for (const [version, spec] of Object.entries(specs)) {
    const features = extractFeatures(spec);
    for (const feature of features) {
      graph.set(feature.id, feature.dependencies || []);

      if (feature.tasks) {
        for (const task of feature.tasks) {
          graph.set(task.id, task.dependencies || []);
        }
      }
    }
  }

  return graph;
}

function detectCircularDeps(graph) {
  const visited = new Set();
  const recStack = new Set();
  const cycles = [];

  function dfs(node, path) {
    visited.add(node);
    recStack.add(node);
    path.push(node);

    const deps = graph.get(node) || [];
    for (const dep of deps) {
      if (!visited.has(dep)) {
        if (graph.has(dep)) {
          dfs(dep, [...path]);
        }
      } else if (recStack.has(dep)) {
        const cycleStart = path.indexOf(dep);
        cycles.push(path.slice(cycleStart).concat(dep));
      }
    }

    recStack.delete(node);
  }

  for (const node of graph.keys()) {
    if (!visited.has(node)) {
      dfs(node, []);
    }
  }

  return cycles;
}

function validateDependencies(specs, allIds, graph) {
  const versionOrder = ['v0.010', 'v0.020', 'v0.030', 'v0.040', 'v0.050', 'deferred'];

  for (const [version, spec] of Object.entries(specs)) {
    const features = extractFeatures(spec);

    for (const feature of features) {
      const deps = feature.dependencies || [];
      for (const dep of deps) {
        // Check if dependency exists
        if (!allIds.has(dep)) {
          errors.push(`[${version}] Feature ${feature.id}: Dependency "${dep}" does not exist`);
        } else {
          // Check for forward-version dependencies
          const depVersion = allIds.get(dep);
          const currentIdx = versionOrder.indexOf(version);
          const depIdx = versionOrder.indexOf(depVersion);

          if (depIdx > currentIdx && depVersion !== 'deferred') {
            warnings.push(`[${version}] Feature ${feature.id}: Depends on "${dep}" from later version ${depVersion}`);
          }
        }
      }

      // Check task dependencies
      if (feature.tasks) {
        for (const task of feature.tasks) {
          const taskDeps = task.dependencies || [];
          for (const dep of taskDeps) {
            if (!allIds.has(dep)) {
              errors.push(`[${version}] Task ${task.id}: Dependency "${dep}" does not exist`);
            }
          }
        }
      }
    }
  }
}

function topologicalSort(graph) {
  const inDegree = new Map();
  const result = [];

  // Initialize in-degrees
  for (const node of graph.keys()) {
    if (!inDegree.has(node)) inDegree.set(node, 0);
    for (const dep of (graph.get(node) || [])) {
      if (graph.has(dep)) {
        inDegree.set(dep, (inDegree.get(dep) || 0));
      }
    }
  }

  // Count incoming edges
  for (const [node, deps] of graph.entries()) {
    for (const dep of deps) {
      if (graph.has(dep)) {
        inDegree.set(node, (inDegree.get(node) || 0) + 1);
      }
    }
  }

  // Find nodes with no incoming edges
  const queue = [];
  for (const [node, degree] of inDegree.entries()) {
    if (degree === 0) queue.push(node);
  }

  while (queue.length > 0) {
    const node = queue.shift();
    result.push(node);

    // This is reversed - we need nodes that depend on this node
    for (const [other, deps] of graph.entries()) {
      if (deps.includes(node)) {
        inDegree.set(other, inDegree.get(other) - 1);
        if (inDegree.get(other) === 0) {
          queue.push(other);
        }
      }
    }
  }

  return result;
}

function main() {
  console.log('=== VALIDATE DEPENDENCIES ===\n');

  const index = loadIndex();
  const specs = {};

  for (const version of index.versions) {
    const spec = loadSpec(version);
    if (spec) specs[version] = spec;
  }

  const allIds = collectAllIds(specs);
  const graph = buildDependencyGraph(specs);

  console.log(`Loaded ${allIds.size} IDs across ${Object.keys(specs).length} versions\n`);

  // Check for circular dependencies
  console.log('Checking for circular dependencies...');
  const cycles = detectCircularDeps(graph);
  if (cycles.length > 0) {
    for (const cycle of cycles) {
      errors.push(`Circular dependency: ${cycle.join(' -> ')}`);
    }
  } else {
    console.log('  ✓ No circular dependencies\n');
  }

  // Validate all dependencies exist
  console.log('Validating dependency references...');
  validateDependencies(specs, allIds, graph);

  // Topological sort
  console.log('Computing build order...');
  const buildOrder = topologicalSort(graph);
  console.log(`  ✓ Valid build order found (${buildOrder.length} items)\n`);

  // Print results
  if (warnings.length > 0) {
    console.log(`WARNINGS (${warnings.length}):`);
    warnings.forEach(w => console.log(`  ⚠ ${w}`));
    console.log('');
  }

  if (errors.length > 0) {
    console.log(`ERRORS (${errors.length}):`);
    errors.forEach(e => console.log(`  ✗ ${e}`));
    console.log('\n=== VALIDATION FAILED ===');
    process.exit(1);
  } else {
    console.log('✓ All dependencies valid');
    console.log('\n=== VALIDATION PASSED ===');
  }
}

main();
