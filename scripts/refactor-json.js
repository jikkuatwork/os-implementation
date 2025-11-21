#!/usr/bin/env node
/**
 * Script to refactor features-evaluation.json to have proper nested structure
 */

const fs = require('fs');
const path = require('path');

// Load the original JSON
const dataPath = path.join(__dirname, 'features-evaluation.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Parent feature definitions
const parentFeatures = {
  "1.5": {
    id: "1.5",
    name: "Advanced Startup Analysis",
    description: "AI-powered tools to evaluate startup quality, team composition, and market positioning",
    is_parent: true,
    sub_features: []
  },
  "2.1": {
    id: "2.1",
    name: "KPI & Metrics Tracking",
    description: "Comprehensive system for startups to track and report key performance indicators",
    is_parent: true,
    sub_features: []
  },
  "3.1": {
    id: "3.1",
    name: "Investment Management",
    description: "Tools for tracking and managing portfolio investments and company intelligence",
    is_parent: true,
    sub_features: []
  }
};

// Helper to determine if a feature should be nested
function getParentId(featureId) {
  const parts = featureId.split('.');
  if (parts.length === 3) {
    const parentId = `${parts[0]}.${parts[1]}`;
    if (parentFeatures[parentId]) {
      return parentId;
    }
  }
  return null;
}

// Process each category
Object.keys(data.feature_categories).forEach(categoryKey => {
  const category = data.feature_categories[categoryKey];
  const newFeatures = [];
  const parentMap = {};

  // First pass: identify sub-features and group them
  category.features.forEach(feature => {
    const parentId = getParentId(feature.id);

    if (parentId) {
      // This is a sub-feature
      if (!parentMap[parentId]) {
        parentMap[parentId] = [];
      }
      parentMap[parentId].push(feature);
    } else {
      // Regular feature
      newFeatures.push(feature);
    }
  });

  // Second pass: insert parent features with their sub-features
  const finalFeatures = [];
  newFeatures.forEach(feature => {
    finalFeatures.push(feature);

    // Check if this feature should have a parent inserted after it
    const nextParentId = `${feature.id}.1`.substring(0, 3); // e.g., "1.5"
    if (parentMap[nextParentId]) {
      // Insert parent feature with sub-features
      const parent = { ...parentFeatures[nextParentId] };
      parent.sub_features = parentMap[nextParentId];

      // Calculate parent evaluation from sub-features
      const subFeatures = parent.sub_features;
      const highestPriority = subFeatures.reduce((max, f) => {
        const priorities = ['Low', 'Medium', 'High', 'Critical'];
        const currentIdx = priorities.indexOf(f.evaluation.business_priority);
        const maxIdx = priorities.indexOf(max);
        return currentIdx > maxIdx ? f.evaluation.business_priority : max;
      }, 'Low');

      const phases = subFeatures.map(f => f.recommendation_phase);
      const recommendationPhase = phases.includes('v0.010') ? 'v0.010' :
                                   phases.includes('v0.020') ? 'v0.020' :
                                   phases.includes('v0.030') ? 'v0.030' :
                                   phases.includes('v0.040') ? 'v0.040' :
                                   phases.includes('v0.050') ? 'v0.050' : 'Deferred';

      parent.evaluation = {
        business_priority: highestPriority,
        has_sub_features: true
      };
      parent.recommendation_phase = recommendationPhase;
      parent.dependencies = [];

      finalFeatures.push(parent);

      // Remove from parentMap so we don't insert it again
      delete parentMap[nextParentId];
    }
  });

  // Handle any remaining parent features that weren't inserted
  Object.keys(parentMap).forEach(parentId => {
    const parent = { ...parentFeatures[parentId] };
    parent.sub_features = parentMap[parentId];

    const subFeatures = parent.sub_features;
    const highestPriority = subFeatures.reduce((max, f) => {
      const priorities = ['Low', 'Medium', 'High', 'Critical'];
      const currentIdx = priorities.indexOf(f.evaluation.business_priority);
      const maxIdx = priorities.indexOf(max);
      return currentIdx > maxIdx ? f.evaluation.business_priority : max;
    }, 'Low');

    const phases = subFeatures.map(f => f.recommendation_phase);
    const recommendationPhase = phases.includes('v0.010') ? 'v0.010' :
                                 phases.includes('v0.020') ? 'v0.020' :
                                 phases.includes('v0.030') ? 'v0.030' :
                                 phases.includes('v0.040') ? 'v0.040' :
                                 phases.includes('v0.050') ? 'v0.050' : 'Deferred';

    parent.evaluation = {
      business_priority: highestPriority,
      has_sub_features: true
    };
    parent.recommendation_phase = recommendationPhase;
    parent.dependencies = [];

    finalFeatures.push(parent);
  });

  category.features = finalFeatures;
});

// Write the refactored JSON
const outputPath = path.join(__dirname, 'features-evaluation.json');
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf8');

console.log('✅ JSON refactored successfully!');
console.log('Created parent features: 1.5, 2.1, 3.1');
console.log('Nested sub-features under their parents');
