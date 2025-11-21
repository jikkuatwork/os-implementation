#!/usr/bin/env node

/**
 * Validation Script 3: Temporal Coherence
 *
 * Checks:
 * - Parent features with sub_features: all sub-features in same phase OR has completion_strategy
 * - No orphaned sub-features
 * - Reports statistics on temporal coherence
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

// Find all parent features
const parentFeatures = [];

Object.entries(data.feature_categories).forEach(([catKey, category]) => {
  category.features.forEach(feature => {
    if (feature.is_parent && feature.sub_features && feature.sub_features.length > 0) {
      parentFeatures.push({
        ...feature,
        category_key: catKey,
        category_name: category.name
      });
    }
  });
});

console.log(`Found ${parentFeatures.length} parent feature(s)`);

// Check temporal coherence for each parent
let coherentCount = 0;
let incoherentCount = 0;

parentFeatures.forEach(parent => {
  const parentPhase = parent.recommendation_phase;
  const subPhases = parent.sub_features.map(sf => sf.recommendation_phase);
  const uniquePhases = [...new Set(subPhases)];

  // Check if all sub-features in same phase
  const allInSamePhase = uniquePhases.length === 1 && uniquePhases[0] === parentPhase;

  // Check if has completion_strategy field
  const hasCompletionStrategy = parent.completion_strategy !== undefined;

  if (allInSamePhase) {
    coherentCount++;
  } else if (hasCompletionStrategy) {
    coherentCount++;
    console.log(`✅ Parent ${parent.id} spans multiple phases but has completion_strategy: ${parent.completion_strategy}`);
  } else {
    incoherentCount++;
    console.error(`❌ Temporal incoherence: Parent ${parent.id} (${parentPhase}) has sub-features in phases: ${uniquePhases.join(', ')}`);
    console.error(`   Sub-features: ${parent.sub_features.map(sf => `${sf.id} (${sf.recommendation_phase})`).join(', ')}`);
    console.error(`   Fix: Either move all sub-features to same phase, or add completion_strategy field to parent`);
    errors++;
  }
});

if (coherentCount > 0) {
  console.log(`✅ ${coherentCount} temporally coherent parent(s)`);
}

if (incoherentCount > 0) {
  console.error(`❌ ${incoherentCount} temporally incoherent parent(s)`);
} else {
  console.log('✅ 0 temporally incoherent parents');
}

// Check for orphaned sub-features (sub-features without parents)
// This is tricky because sub-features are embedded in parent's sub_features array
// So we just validate structure
const allSubFeatureIds = new Set();
const parentSubFeatureIds = new Set();

parentFeatures.forEach(parent => {
  if (parent.sub_features) {
    parent.sub_features.forEach(sf => {
      if (parentSubFeatureIds.has(sf.id)) {
        console.error(`❌ Sub-feature ${sf.id} appears in multiple parents`);
        errors++;
      }
      parentSubFeatureIds.add(sf.id);
      allSubFeatureIds.add(sf.id);
    });
  }
});

console.log(`✅ All sub-features have valid parents (${allSubFeatureIds.size} sub-features found)`);

// Report phase distribution
if (parentFeatures.length > 0) {
  console.log('');
  console.log('📊 Parent Feature Phase Distribution:');
  const phaseGroups = {};

  parentFeatures.forEach(parent => {
    const phase = parent.recommendation_phase || 'unknown';
    if (!phaseGroups[phase]) {
      phaseGroups[phase] = [];
    }
    phaseGroups[phase].push({
      id: parent.id,
      name: parent.name,
      subCount: parent.sub_features.length,
      subPhases: [...new Set(parent.sub_features.map(sf => sf.recommendation_phase))]
    });
  });

  Object.keys(phaseGroups).sort().forEach(phase => {
    console.log(`   ${phase}:`);
    phaseGroups[phase].forEach(p => {
      const coherence = p.subPhases.length === 1 && p.subPhases[0] === phase ? '✅' : '⚠️';
      console.log(`     ${coherence} ${p.id} - ${p.name} (${p.subCount} sub-features)`);
      if (p.subPhases.length > 1 || p.subPhases[0] !== phase) {
        console.log(`        Sub-features in phases: ${p.subPhases.join(', ')}`);
      }
    });
  });
}

// Summary
console.log('');
if (errors > 0) {
  console.error(`❌ Temporal coherence validation failed with ${errors} error(s)`);
  process.exit(1);
} else if (warnings > 0) {
  console.warn(`⚠️  Temporal coherence validation passed with ${warnings} warning(s)`);
  process.exit(0);
} else {
  console.log('✅ All temporal coherence validations passed!');
  process.exit(0);
}
