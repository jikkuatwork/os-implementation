#!/usr/bin/env node

/**
 * Validation Script 2: Dependency Graph Integrity
 *
 * Checks:
 * - All dependency IDs exist as features
 * - No circular dependencies
 * - Foundation features don't depend on non-foundation
 * - Features don't depend on later-phase features
 */

const fs = require('fs');
const path = require('path');

// Load features data
const dataPath = path.join(__dirname, '..', 'features-evaluation.json');
let data;

try {
  data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
} catch (error) {
  console.error('❌ Failed to load features-evaluation.json:', error.message);
  process.exit(1);
}

let errors = 0;
let warnings = 0;

// Extract all feature IDs and build feature map
const allIds = new Set();
const featureMap = new Map();

Object.entries(data.feature_categories).forEach(([catKey, category]) => {
  category.features.forEach(feature => {
    allIds.add(feature.id);
    featureMap.set(feature.id, {
      ...feature,
      category_key: catKey,
      category_name: category.name
    });

    if (feature.sub_features) {
      feature.sub_features.forEach(subFeature => {
        allIds.add(subFeature.id);
        featureMap.set(subFeature.id, {
          ...subFeature,
          category_key: catKey,
          category_name: category.name,
          parent_id: feature.id
        });
      });
    }
  });
});

// Check for non-existent dependencies
const orphanedDeps = [];

featureMap.forEach((feature, id) => {
  if (feature.dependencies && Array.isArray(feature.dependencies)) {
    feature.dependencies.forEach(dep => {
      if (!allIds.has(dep)) {
        orphanedDeps.push({ feature: id, dependency: dep });
        console.error(`❌ Feature ${id} depends on non-existent feature: "${dep}"`);
        errors++;
      }
    });
  }
});

if (orphanedDeps.length === 0) {
  console.log(`✅ All dependency IDs exist (0 orphaned dependencies)`);
}

// Check for circular dependencies using DFS
function hasCircularDependency(featureId, visited = new Set(), stack = new Set()) {
  if (stack.has(featureId)) {
    return true; // Circular dependency detected
  }

  if (visited.has(featureId)) {
    return false; // Already checked this path
  }

  visited.add(featureId);
  stack.add(featureId);

  const feature = featureMap.get(featureId);
  if (feature && feature.dependencies) {
    for (const dep of feature.dependencies) {
      if (allIds.has(dep)) {
        if (hasCircularDependency(dep, visited, stack)) {
          console.error(`❌ Circular dependency detected involving feature ${featureId} → ${dep}`);
          errors++;
          return true;
        }
      }
    }
  }

  stack.delete(featureId);
  return false;
}

const checkedForCircular = new Set();
featureMap.forEach((feature, id) => {
  if (!checkedForCircular.has(id)) {
    hasCircularDependency(id, new Set(), new Set());
    checkedForCircular.add(id);
  }
});

if (errors === 0 || orphanedDeps.length > 0) {
  // Only report if we didn't already find errors
  if (orphanedDeps.length === 0) {
    console.log('✅ No circular dependencies detected');
  }
}

// Check foundation isolation (0.x features shouldn't depend on 1.x+)
const foundationFeatures = Array.from(featureMap.entries()).filter(([id]) => id.startsWith('0.'));

foundationFeatures.forEach(([id, feature]) => {
  if (feature.dependencies) {
    feature.dependencies.forEach(dep => {
      if (allIds.has(dep) && !dep.startsWith('0.')) {
        console.error(`❌ Foundation feature ${id} depends on non-foundation feature ${dep}`);
        errors++;
      }
    });
  }
});

if (errors === 0 || orphanedDeps.length > 0) {
  if (orphanedDeps.length === 0) {
    console.log('✅ Foundation isolation maintained');
  }
}

// Check temporal ordering (features shouldn't depend on later-phase features)
const phaseOrder = {
  'v0.010': 1,
  'v0.020': 2,
  'v0.030': 3,
  'v0.040': 4,
  'v0.050': 5,
  'Deferred': 6
};

let temporalErrors = 0;

featureMap.forEach((feature, id) => {
  if (feature.dependencies && feature.recommendation_phase) {
    const featurePhaseOrder = phaseOrder[feature.recommendation_phase] || 999;

    feature.dependencies.forEach(dep => {
      const depFeature = featureMap.get(dep);
      if (depFeature && depFeature.recommendation_phase) {
        const depPhaseOrder = phaseOrder[depFeature.recommendation_phase] || 999;

        if (depPhaseOrder > featurePhaseOrder) {
          console.error(
            `❌ Temporal dependency violation: Feature ${id} (${feature.recommendation_phase}) ` +
            `depends on ${dep} (${depFeature.recommendation_phase})`
          );
          temporalErrors++;
          errors++;
        }
      }
    });
  }
});

if (temporalErrors === 0) {
  console.log('✅ Temporal ordering valid');
}

// Calculate and display critical path (bonus)
function calculateCriticalPath() {
  // Topological sort
  const inDegree = new Map();
  const adjList = new Map();

  featureMap.forEach((feature, id) => {
    if (!inDegree.has(id)) inDegree.set(id, 0);
    if (!adjList.has(id)) adjList.set(id, []);

    if (feature.dependencies) {
      feature.dependencies.forEach(dep => {
        if (allIds.has(dep)) {
          if (!adjList.has(dep)) adjList.set(dep, []);
          adjList.get(dep).push(id);
          inDegree.set(id, (inDegree.get(id) || 0) + 1);
        }
      });
    }
  });

  // Find all nodes with no incoming edges
  const queue = [];
  inDegree.forEach((degree, id) => {
    if (degree === 0) queue.push(id);
  });

  const sorted = [];
  while (queue.length > 0) {
    const current = queue.shift();
    sorted.push(current);

    const neighbors = adjList.get(current) || [];
    neighbors.forEach(neighbor => {
      inDegree.set(neighbor, inDegree.get(neighbor) - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    });
  }

  // Calculate longest path (critical path)
  const dist = new Map();
  sorted.forEach(id => {
    dist.set(id, 0);
  });

  sorted.forEach(id => {
    const feature = featureMap.get(id);
    if (feature && feature.dependencies) {
      feature.dependencies.forEach(dep => {
        if (dist.has(dep)) {
          dist.set(id, Math.max(dist.get(id), dist.get(dep) + 1));
        }
      });
    }
  });

  // Find the longest path
  let maxDist = 0;
  let criticalFeature = null;

  dist.forEach((d, id) => {
    if (d > maxDist) {
      maxDist = d;
      criticalFeature = id;
    }
  });

  if (criticalFeature && maxDist > 0) {
    console.log('');
    console.log(`📊 Critical path depth: ${maxDist + 1} features`);
    console.log(`   Longest chain ends at: ${criticalFeature}`);
  }
}

if (errors === 0 && orphanedDeps.length === 0) {
  calculateCriticalPath();
}

// Summary
console.log('');
if (errors > 0) {
  console.error(`❌ Dependency validation failed with ${errors} error(s)`);
  process.exit(1);
} else if (warnings > 0) {
  console.warn(`⚠️  Dependency validation passed with ${warnings} warning(s)`);
  process.exit(0);
} else {
  console.log('✅ All dependency validations passed!');
  process.exit(0);
}
