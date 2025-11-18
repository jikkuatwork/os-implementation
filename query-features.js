#!/usr/bin/env node
/**
 * Utility script to query and analyze the features evaluation JSON
 *
 * Usage examples:
 *   node query-features.js --phase "MVP Phase 1"
 *   node query-features.js --priority Critical
 *   node query-features.js --risk Low
 *   node query-features.js --category deal_flow
 *   node query-features.js --max-weeks 2
 *   node query-features.js --summary
 */

const fs = require('fs');
const path = require('path');

// Load the features data
const dataPath = path.join(__dirname, 'features-evaluation.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Parse command line arguments
const args = process.argv.slice(2);
const getArg = (flag) => {
  const index = args.indexOf(flag);
  return index !== -1 ? args[index + 1] : null;
};

// Helper function to get all features as flat array
function getAllFeatures() {
  const features = [];
  for (const [categoryKey, category] of Object.entries(data.feature_categories)) {
    category.features.forEach(feature => {
      features.push({
        ...feature,
        category: categoryKey,
        category_name: category.name
      });
    });
  }
  return features;
}

// Query functions
function filterByPhase(version) {
  const phaseData = data.implementation_phases.find(p => p.version === version);
  if (!phaseData) {
    console.log(`Version "${version}" not found`);
    return;
  }

  const allFeatures = getAllFeatures();
  const phaseFeatures = allFeatures.filter(f => phaseData.features.includes(f.id));

  const status = phaseData.enabled ? '✅ Enabled' : '❌ Disabled';
  console.log(`\n📋 ${phaseData.version} - ${phaseData.label} (${phaseData.duration_weeks} weeks)\n`);
  console.log(`Status: ${status}`);
  console.log(`Deliverable: ${phaseData.deliverable}\n`);

  phaseFeatures.forEach(f => {
    console.log(`  ${f.id} - ${f.name}`);
    console.log(`    Priority: ${f.evaluation.business_priority} | Time: ${f.evaluation.time_weeks} weeks | Risk: ${f.evaluation.risk_level}`);
  });

  if (phaseData.additional_work && phaseData.additional_work.length > 0) {
    console.log(`\n  Additional work:`);
    phaseData.additional_work.forEach(work => console.log(`    - ${work}`));
  }
}

function filterByPriority(priority) {
  const allFeatures = getAllFeatures();
  const filtered = allFeatures.filter(f =>
    f.evaluation.business_priority.toLowerCase() === priority.toLowerCase()
  );

  console.log(`\n🎯 Features with ${priority} priority:\n`);
  filtered.forEach(f => {
    console.log(`  ${f.id} - ${f.name} (${f.category_name})`);
    console.log(`    Time: ${f.evaluation.time_weeks} weeks | Complexity: ${f.evaluation.complexity}`);
  });
  console.log(`\nTotal: ${filtered.length} features`);
}

function filterByRisk(risk) {
  const allFeatures = getAllFeatures();
  const filtered = allFeatures.filter(f =>
    f.evaluation.risk_level.toLowerCase() === risk.toLowerCase()
  );

  console.log(`\n⚠️  Features with ${risk} risk:\n`);
  filtered.forEach(f => {
    console.log(`  ${f.id} - ${f.name}`);
    console.log(`    Priority: ${f.evaluation.business_priority} | Time: ${f.evaluation.time_weeks} weeks`);
  });
  console.log(`\nTotal: ${filtered.length} features`);
}

function filterByCategory(category) {
  const categoryData = data.feature_categories[category];
  if (!categoryData) {
    console.log(`Category "${category}" not found`);
    return;
  }

  console.log(`\n📦 ${categoryData.name}\n`);
  console.log(`${categoryData.description}\n`);

  categoryData.features.forEach(f => {
    console.log(`  ${f.id} - ${f.name}`);
    console.log(`    ${f.description}`);
    console.log(`    Priority: ${f.evaluation.business_priority} | Time: ${f.evaluation.time_weeks} weeks | Order: ${f.evaluation.order}`);
    console.log('');
  });
}

function filterByMaxWeeks(maxWeeks) {
  const allFeatures = getAllFeatures();
  const filtered = allFeatures.filter(f => {
    const weeks = f.evaluation.time_weeks;
    if (typeof weeks === 'string') {
      const parts = weeks.split('-');
      return parseInt(parts[0]) <= maxWeeks;
    }
    return weeks <= maxWeeks;
  });

  console.log(`\n⏱️  Features taking ≤ ${maxWeeks} weeks:\n`);
  filtered.forEach(f => {
    console.log(`  ${f.id} - ${f.name}`);
    console.log(`    Time: ${f.evaluation.time_weeks} weeks | Priority: ${f.evaluation.business_priority}`);
  });
  console.log(`\nTotal: ${filtered.length} features`);
}

function showSummary() {
  const allFeatures = getAllFeatures();

  console.log('\n📊 Features Summary\n');
  console.log('='.repeat(50));

  // Count by priority
  const byPriority = {};
  allFeatures.forEach(f => {
    const priority = f.evaluation.business_priority;
    byPriority[priority] = (byPriority[priority] || 0) + 1;
  });

  console.log('\n🎯 By Priority:');
  Object.entries(byPriority).sort((a, b) => b[1] - a[1]).forEach(([priority, count]) => {
    console.log(`  ${priority}: ${count} features`);
  });

  // Count by risk
  const byRisk = {};
  allFeatures.forEach(f => {
    const risk = f.evaluation.risk_level;
    byRisk[risk] = (byRisk[risk] || 0) + 1;
  });

  console.log('\n⚠️  By Risk Level:');
  Object.entries(byRisk).sort((a, b) => b[1] - a[1]).forEach(([risk, count]) => {
    console.log(`  ${risk}: ${count} features`);
  });

  // Count by category
  console.log('\n📦 By Category:');
  Object.entries(data.feature_categories).forEach(([key, category]) => {
    console.log(`  ${category.name}: ${category.features.length} features`);
  });

  // Implementation phases
  console.log('\n📅 Implementation Versions:');
  data.implementation_phases.forEach(phase => {
    const weekInfo = phase.duration_weeks ? `${phase.duration_weeks} weeks` : 'TBD';
    const status = phase.enabled ? '✅' : '❌';
    console.log(`  ${status} ${phase.version} - ${phase.label}: ${phase.features.length} features (${weekInfo})`);
  });

  // Total counts
  console.log('\n📈 Totals:');
  console.log(`  Total Features: ${allFeatures.length}`);
  const totalWeeks = data.implementation_phases
    .filter(p => typeof p.duration_weeks === 'number')
    .reduce((sum, p) => sum + p.duration_weeks, 0);
  console.log(`  MVP Duration: ${totalWeeks} weeks (~${Math.ceil(totalWeeks / 4)} months)`);

  // High cost features
  console.log('\n💰 High Cost Features:');
  data.cost_considerations.high_cost_features.forEach(cost => {
    console.log(`  ${cost.feature_id} - ${cost.name}`);
    if (cost.estimated_monthly) {
      console.log(`    Monthly: ${cost.estimated_monthly}`);
    }
    if (cost.estimated_one_time) {
      console.log(`    One-time: ${cost.estimated_one_time}`);
    }
  });

  console.log('\n' + '='.repeat(50) + '\n');
}

function showRiskValueMatrix() {
  console.log('\n🎯 Risk-Value Matrix\n');
  console.log('='.repeat(50));

  for (const [key, matrix] of Object.entries(data.risk_value_matrix)) {
    console.log(`\n${matrix.description}`);
    console.log(`Features: ${matrix.features.join(', ')}`);
  }

  console.log('\n' + '='.repeat(50) + '\n');
}

// Main execution
const phase = getArg('--phase');
const priority = getArg('--priority');
const risk = getArg('--risk');
const category = getArg('--category');
const maxWeeks = getArg('--max-weeks');
const summary = args.includes('--summary');
const riskValue = args.includes('--risk-value');

if (phase) {
  filterByPhase(phase);
} else if (priority) {
  filterByPriority(priority);
} else if (risk) {
  filterByRisk(risk);
} else if (category) {
  filterByCategory(category);
} else if (maxWeeks) {
  filterByMaxWeeks(parseInt(maxWeeks));
} else if (summary) {
  showSummary();
} else if (riskValue) {
  showRiskValueMatrix();
} else {
  console.log(`
Onesource Feature Query Tool

Usage:
  node query-features.js [options]

Options:
  --phase <version>    Filter by implementation version (e.g., "v0.010")
  --priority <level>   Filter by business priority (Critical, High, Medium, Low)
  --risk <level>       Filter by risk level (Low, Medium, High, etc.)
  --category <name>    Show all features in a category (deal_flow, startup_dashboard, etc.)
  --max-weeks <n>      Show features taking ≤ n weeks
  --summary            Show comprehensive summary statistics
  --risk-value         Show risk-value matrix

Examples:
  node query-features.js --phase v0.010
  node query-features.js --priority Critical
  node query-features.js --risk High
  node query-features.js --category deal_flow
  node query-features.js --max-weeks 2
  node query-features.js --summary
  node query-features.js --risk-value
  `);
}
