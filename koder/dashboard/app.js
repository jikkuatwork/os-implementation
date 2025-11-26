/**
 * Onesource Features Viewer - Application Logic
 * Updated for Koder Protocol (versioned specs + progress tracking)
 */

// Global state
let featuresData = null;
let allFeatures = [];
let expandedCategories = new Set();
let allExpanded = false;
let showTimeEstimates = false;
let versionsIndex = null;
let currentVersion = null;
let progressData = { tasks: {} };
let currentTab = 'versions'; // 'versions', 'deferred', 'ideas'
let agentsIndex = null;
let currentAgent = null;

// Check query string for show-time-estimates
const urlParams = new URLSearchParams(window.location.search);
showTimeEstimates = urlParams.has('show-time-estimates');
const runTests = urlParams.has('run-tests');

// Helper function to get phase label
function getPhaseLabel(version) {
    const phases = {
        'v0.010': 'Core Deal Flow + Portfolio Basics',
        'v0.020': 'AI & Insights',
        'v0.030': 'Startup Dashboard',
        'v0.040': 'Portfolio Management',
        'v0.050': 'Enhancements',
        'Deferred': 'Deferred/Future'
    };
    return phases[version] || version;
}

// Get task status from progress data
function getTaskStatus(taskId) {
    return progressData.tasks[taskId] || 'pending';
}

// Load versions index
async function loadVersionsIndex() {
    const response = await fetch('./versions/index.json');
    return response.json();
}

// Load spec for a version
async function loadSpec(version) {
    const response = await fetch(`./versions/${version}/spec.json`);
    return response.json();
}

// Load agents index - gracefully handles missing/empty progress folder
async function loadAgentsIndex() {
    try {
        const response = await fetch('./progress/index.json');
        if (response.ok) {
            return response.json();
        }
    } catch (e) {
        // Agents index doesn't exist - that's OK
    }
    return { agents: [], current: null };
}

// Load progress for an agent (from dashboard/progress/{agent}.json symlink)
async function loadAgentProgress(agentId) {
    if (!agentId) return { tasks: {} };
    try {
        const response = await fetch(`./progress/${agentId}.json`);
        if (response.ok) {
            return response.json();
        }
    } catch (e) {
        // Agent progress file doesn't exist - that's OK
    }
    return { tasks: {} };
}

// Load progress - now agent-aware
async function loadProgress(version) {
    // If an agent is selected, load their progress
    if (currentAgent) {
        return loadAgentProgress(currentAgent);
    }

    // Fallback to legacy version-based progress
    try {
        const response = await fetch(`./versions/${version}/progress.json`);
        if (response.ok) {
            return response.json();
        }
    } catch (e) {
        // Progress file doesn't exist
    }
    return { tasks: {} };
}

// Get versions filtered by type
function getVersionsByType(type) {
    if (!versionsIndex) return [];

    if (type === 'versions') {
        // Return actual versioned releases (v0.XXX format)
        return versionsIndex.versions.filter(v => /^v\d+\.\d+/.test(v));
    } else if (type === 'deferred') {
        return ['deferred'];
    } else if (type === 'ideas') {
        return ['ideas'];
    }
    return [];
}

// Switch tab
window.switchTab = async function(tab) {
    currentTab = tab;

    // Update tab button styles
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active', 'border-violet-500', 'text-violet-600');
        btn.classList.add('border-transparent', 'text-gray-500');
    });

    const activeBtn = document.getElementById(`tab-${tab}`);
    if (activeBtn) {
        activeBtn.classList.add('active', 'border-violet-500', 'text-violet-600');
        activeBtn.classList.remove('border-transparent', 'text-gray-500');
    }

    // Show/hide version selector (only for versions tab)
    const versionSelector = document.getElementById('version-selector-container');
    if (versionSelector) {
        versionSelector.style.display = tab === 'versions' ? 'flex' : 'none';
    }

    // Update version dropdown and load appropriate version
    if (tab === 'versions') {
        populateVersionSelector();
        // Load current version (or first available)
        const versions = getVersionsByType('versions');
        if (versions.length > 0) {
            const targetVersion = versionsIndex.current && versions.includes(versionsIndex.current)
                ? versionsIndex.current
                : versions[0];
            await switchVersion(targetVersion);
        }
    } else if (tab === 'deferred') {
        await switchVersion('deferred');
    } else if (tab === 'ideas') {
        await switchVersion('ideas');
    }

    lucide.createIcons();
}

// Switch to a different version
async function switchVersion(version) {
    currentVersion = version;
    document.getElementById('loading').style.display = 'block';

    try {
        featuresData = await loadSpec(version);
        progressData = await loadProgress(version);

        // Flatten features for filtering
        flattenFeatures();

        displayFeatures();
        updateFeatureCount();
        updateProgressSummary();
        document.getElementById('loading').style.display = 'none';
        lucide.createIcons();
    } catch (error) {
        console.error('Error loading version:', error);
        document.getElementById('loading').innerHTML = `
            <div class="text-center text-red-600">
                <i data-lucide="alert-circle" class="w-8 h-8 mx-auto mb-2"></i>
                <p>Error loading version ${version}.</p>
            </div>
        `;
        lucide.createIcons();
    }
}

// Flatten features for search/filter
function flattenFeatures() {
    allFeatures = [];

    if (featuresData.feature_categories) {
        Object.entries(featuresData.feature_categories).forEach(([catKey, category]) => {
            category.features.forEach(feature => {
                allFeatures.push({
                    ...feature,
                    category_key: catKey,
                    category_name: category.name,
                    category_description: category.description
                });

                // Add sub-features to the flat list as well
                if (feature.sub_features && feature.sub_features.length > 0) {
                    feature.sub_features.forEach(subFeature => {
                        allFeatures.push({
                            ...subFeature,
                            category_key: catKey,
                            category_name: category.name,
                            category_description: category.description,
                            parent_id: feature.id
                        });
                    });
                }
            });
        });
    } else if (featuresData.features) {
        // Deferred version has flat features array
        featuresData.features.forEach(feature => {
            allFeatures.push({
                ...feature,
                category_key: 'deferred',
                category_name: 'Deferred',
                category_description: 'Features deferred for future consideration'
            });
        });
    } else if (featuresData.items) {
        // Ideas version has items array
        featuresData.items.forEach(item => {
            allFeatures.push({
                ...item,
                category_key: 'ideas',
                category_name: 'Ideas',
                category_description: 'Raw concepts and exploration for future consideration'
            });
        });
    }
}

// Update progress summary display
function updateProgressSummary() {
    const summaryEl = document.getElementById('progress-summary');
    if (!summaryEl) return;

    let totalTasks = 0;
    let completedTasks = 0;

    allFeatures.forEach(feature => {
        if (feature.tasks) {
            feature.tasks.forEach(task => {
                totalTasks++;
                if (getTaskStatus(task.id) === 'completed') {
                    completedTasks++;
                }
            });
        }
    });

    if (totalTasks > 0) {
        const percent = Math.round(completedTasks / totalTasks * 100);
        summaryEl.innerHTML = `<span class="text-green-600">${completedTasks}/${totalTasks}</span> tasks (${percent}%)`;
    } else {
        summaryEl.innerHTML = '';
    }
}

// Populate agent selector dropdown
function populateAgentSelector() {
    const selector = document.getElementById('agent-selector');
    if (!selector || !agentsIndex) return;

    // Keep the "No Agent" option
    selector.innerHTML = '<option value="">No Agent</option>';

    agentsIndex.agents.forEach(agentId => {
        const option = document.createElement('option');
        option.value = agentId;
        option.textContent = agentId;
        if (agentId === currentAgent) {
            option.selected = true;
        }
        selector.appendChild(option);
    });
}

// Switch to a different agent
async function switchAgent(agentId) {
    currentAgent = agentId || null;

    // Reload progress for new agent
    progressData = await loadProgress(currentVersion);

    // Re-display features with new progress
    displayFeatures(getCurrentFilters());
    updateProgressSummary();
    lucide.createIcons();
}

// Load and display features
async function loadFeatures() {
    try {
        // Load versions index
        versionsIndex = await loadVersionsIndex();
        currentVersion = versionsIndex.current;

        // Load agents index (gracefully handles missing progress folder)
        agentsIndex = await loadAgentsIndex();
        currentAgent = agentsIndex.current;

        // Populate selectors
        populateVersionSelector();
        populateAgentSelector();

        // Load current version's spec and progress
        featuresData = await loadSpec(currentVersion);
        progressData = await loadProgress(currentVersion);

        // Flatten features for filtering
        flattenFeatures();

        displayFeatures();
        updateFeatureCount();
        updateProgressSummary();
        document.getElementById('loading').style.display = 'none';
        lucide.createIcons();

        // Run tests if requested
        if (runTests && typeof DashboardTests !== 'undefined') {
            DashboardTests.run();
        }
    } catch (error) {
        console.error('Error loading features:', error);
        document.getElementById('loading').innerHTML = `
            <div class="text-center text-red-600">
                <i data-lucide="alert-circle" class="w-8 h-8 mx-auto mb-2"></i>
                <p>Error loading features. Make sure versions/index.json exists.</p>
            </div>
        `;
        lucide.createIcons();
    }
}

// Populate version dropdown (only shows actual versions, not deferred/ideas)
function populateVersionSelector() {
    const selector = document.getElementById('filter-version');
    if (!selector || !versionsIndex) return;

    selector.innerHTML = '';
    const versions = getVersionsByType('versions');
    versions.forEach(version => {
        const option = document.createElement('option');
        option.value = version;
        option.textContent = version;
        if (version === currentVersion) {
            option.selected = true;
        }
        selector.appendChild(option);
    });
}

function matchesSearch(feature, searchTerm) {
    if (!searchTerm) return true;

    const term = searchTerm.toLowerCase();
    const searchableText = [
        feature.id || '',
        feature.name || '',
        feature.description || '',
        feature.recommendation_phase || '',
        feature.evaluation?.business_priority || '',
        feature.evaluation?.risk_level || '',
        feature.evaluation?.complexity || '',
        feature.evaluation?.effort || '',
        (feature.dependencies || []).join(' '),
        feature.notes || '',
        feature.recommendation || '',
        feature.reason || '' // For deferred features
    ].join(' ').toLowerCase();

    return searchableText.includes(term);
}

function displayFeatures(filters = {}) {
    const container = document.getElementById('features-container');
    container.innerHTML = '';

    // Track which categories have matches for auto-expansion
    const categoriesToExpand = new Set();

    // Handle both category-based and flat feature structures
    if (featuresData.feature_categories) {
        Object.entries(featuresData.feature_categories).forEach(([catKey, category]) => {
            // Filter features
            let features = category.features;

            if (filters.search) {
                features = features.filter(f => matchesSearch(f, filters.search));
                if (features.length > 0) {
                    categoriesToExpand.add(catKey);
                }
            }
            if (filters.priority && features.some(f => f.evaluation)) {
                features = features.filter(f => f.evaluation?.business_priority === filters.priority);
            }
            if (filters.phase) {
                features = features.filter(f => f.recommendation_phase === filters.phase);
            }
            if (filters.risk && features.some(f => f.evaluation)) {
                features = features.filter(f => f.evaluation?.risk_level?.includes(filters.risk));
            }

            if (features.length === 0) return;

            const categoryCard = createCategoryCard(catKey, category, features);
            container.appendChild(categoryCard);
        });
    } else if (featuresData.features) {
        // Deferred version has flat features array
        let features = featuresData.features;

        if (filters.search) {
            features = features.filter(f => matchesSearch(f, filters.search));
        }

        if (features.length > 0) {
            const deferredCategory = {
                name: 'Deferred Features',
                description: featuresData.description || 'Features deferred for future consideration'
            };
            const categoryCard = createCategoryCard('deferred', deferredCategory, features);
            container.appendChild(categoryCard);
        } else {
            container.appendChild(createEmptyState('deferred'));
        }
    } else if (featuresData.items !== undefined) {
        // Ideas version has items array
        let items = featuresData.items || [];

        if (filters.search) {
            items = items.filter(f => matchesSearch(f, filters.search));
        }

        if (items.length > 0) {
            const ideasCategory = {
                name: 'Ideas & Exploration',
                description: featuresData.description || 'Raw concepts and exploration for future consideration'
            };
            const categoryCard = createCategoryCard('ideas', ideasCategory, items);
            container.appendChild(categoryCard);
        } else {
            container.appendChild(createEmptyState('ideas'));
        }
    }

    // Auto-expand categories with search matches
    if (filters.search) {
        categoriesToExpand.forEach(catKey => {
            expandedCategories.add(catKey);
        });
    }

    lucide.createIcons();
}

// Create empty state display
function createEmptyState(type) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-xl border border-gray-200 p-8 text-center';

    const configs = {
        ideas: {
            icon: 'lightbulb',
            title: 'No Ideas Yet',
            description: 'Ideas are raw concepts and explorations. Add your first idea to start building the pipeline.',
            color: 'yellow'
        },
        deferred: {
            icon: 'pause-circle',
            title: 'No Deferred Features',
            description: 'Features that are evaluated but not yet scheduled will appear here.',
            color: 'amber'
        }
    };

    const config = configs[type] || configs.ideas;

    card.innerHTML = `
        <div class="flex flex-col items-center justify-center py-8">
            <div class="w-16 h-16 bg-${config.color}-100 rounded-full flex items-center justify-center mb-4">
                <i data-lucide="${config.icon}" class="w-8 h-8 text-${config.color}-500"></i>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">${config.title}</h3>
            <p class="text-sm text-gray-600 max-w-md">${config.description}</p>
        </div>
    `;

    return card;
}

function createCategoryCard(catKey, category, features) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-xl border border-gray-200 hover:bg-gray-50 hover:shadow-lg transition-colors transition-shadow duration-200';
    card.dataset.category = catKey;

    const isExpanded = expandedCategories.has(catKey);

    card.innerHTML = `
        <div class="p-4 cursor-pointer" onclick="toggleCategory('${catKey}')">
            <div class="flex items-start justify-between">
                <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 mb-1">
                        <h2 class="text-lg font-semibold text-gray-900">${category.name}</h2>
                        <span class="text-xs text-gray-500 font-medium flex-shrink-0">${features.length} feature${features.length !== 1 ? 's' : ''}</span>
                    </div>
                    <p class="text-sm text-gray-600">${category.description}</p>
                </div>
                <div class="flex items-center gap-2 ml-4 flex-shrink-0">
                    <i data-lucide="${isExpanded ? 'chevron-up' : 'chevron-down'}" class="w-5 h-5 text-gray-400"></i>
                </div>
            </div>
        </div>
        <div class="sub-feature ${isExpanded ? 'expanded' : ''}" id="sub-${catKey}">
            <div class="p-4 pt-0 space-y-2">
                ${features.map(feature => createFeatureCard(feature)).join('')}
            </div>
        </div>
    `;

    return card;
}

function createFeatureCard(feature) {
    // Check if this is a parent feature with sub-features
    if (feature.is_parent && feature.sub_features && feature.sub_features.length > 0) {
        return createParentFeatureCard(feature);
    }

    // Check if feature has tasks (new in schema v3.0.0)
    if (feature.tasks && feature.tasks.length > 0) {
        return createFeatureWithTasksCard(feature);
    }

    // Check if this is a deferred feature (no evaluation)
    if (!feature.evaluation) {
        return createDeferredFeatureCard(feature);
    }

    // Regular feature card
    const priorityClass = `priority-${feature.evaluation.business_priority.toLowerCase()}`;
    const riskClass = feature.evaluation.risk_level ? `risk-${feature.evaluation.risk_level.toLowerCase().replace(/\s+/g, '-')}` : '';

    return `
        <div class="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors border border-gray-200">
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                    <span class="text-xs font-bold text-gray-600">${feature.id}</span>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2 mb-2">
                        <h3 class="text-sm font-semibold text-gray-900 flex-1 min-w-0">${feature.name}</h3>
                        ${!feature.is_parent ? `
                        <button class="evaluation-btn flex-shrink-0" onclick="toggleEvaluation(event, '${feature.id}')">
                            <i data-lucide="info" class="w-4 h-4 text-violet-600 hover:text-violet-700 cursor-pointer"></i>
                            ${createEvaluationTooltip(feature)}
                        </button>
                        ` : ''}
                    </div>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">${feature.description}</p>
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge ${priorityClass}">
                            <i data-lucide="zap" class="w-3 h-3"></i>
                            ${feature.evaluation.business_priority}
                        </span>
                        <span class="badge phase-badge" title="${getPhaseLabel(feature.recommendation_phase)}">
                            <i data-lucide="calendar" class="w-3 h-3"></i>
                            ${feature.recommendation_phase}
                        </span>
                        ${showTimeEstimates && feature.evaluation.time_weeks ? `
                        <span class="badge bg-gray-100 text-gray-700 border border-gray-200">
                            <i data-lucide="clock" class="w-3 h-3"></i>
                            ${feature.evaluation.time_weeks}w
                        </span>
                        ` : ''}
                        ${feature.evaluation.risk_level && feature.evaluation.risk_level !== 'Low' ? `
                            <span class="badge ${riskClass}">
                                <i data-lucide="alert-triangle" class="w-3 h-3"></i>
                                ${feature.evaluation.risk_level} Risk
                            </span>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createDeferredFeatureCard(feature) {
    return `
        <div class="bg-amber-50 rounded-lg p-3 hover:bg-amber-100 transition-colors border border-amber-200">
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-white rounded-lg border border-amber-300 flex items-center justify-center">
                    <span class="text-xs font-bold text-amber-600">${feature.id}</span>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2 mb-2">
                        <h3 class="text-sm font-semibold text-gray-900 flex-1 min-w-0">${feature.name}</h3>
                        <span class="badge bg-amber-100 text-amber-700 border border-amber-200 flex-shrink-0">
                            <i data-lucide="pause-circle" class="w-3 h-3"></i>
                            Deferred
                        </span>
                    </div>
                    ${feature.reason ? `
                    <p class="text-xs text-gray-600 mb-2">${feature.reason}</p>
                    ` : ''}
                    ${feature.reconsider_when ? `
                    <div class="text-xs text-amber-700 bg-amber-100 p-2 rounded mt-2">
                        <strong>Reconsider when:</strong> ${feature.reconsider_when}
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

function createParentFeatureCard(feature) {
    const priorityClass = `priority-${feature.evaluation.business_priority.toLowerCase()}`;
    const isExpanded = expandedCategories.has(`feature-${feature.id}`);

    return `
        <div class="bg-violet-50 rounded-lg p-3 hover:bg-violet-100 transition-colors border border-violet-200 cursor-pointer" onclick="toggleFeatureExpand('${feature.id}')">
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                    <span class="text-xs font-bold text-gray-600">${feature.id}</span>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2 mb-2">
                        <h3 class="text-sm font-semibold text-gray-900 flex-1 min-w-0">${feature.name}</h3>
                        <div class="flex items-center gap-2 flex-shrink-0">
                            <span class="text-xs text-gray-500 font-medium">${feature.sub_features.length} features</span>
                            <i data-lucide="${isExpanded ? 'chevron-up' : 'chevron-down'}" class="w-5 h-5 text-gray-400"></i>
                        </div>
                    </div>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">${feature.description}</p>
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge ${priorityClass}">
                            <i data-lucide="zap" class="w-3 h-3"></i>
                            ${feature.evaluation.business_priority}
                        </span>
                        <span class="badge phase-badge" title="${getPhaseLabel(feature.recommendation_phase)}">
                            <i data-lucide="calendar" class="w-3 h-3"></i>
                            ${feature.recommendation_phase}
                        </span>
                    </div>
                </div>
            </div>
        </div>
        <!-- Sub-features -->
        <div class="sub-feature ${isExpanded ? 'expanded' : ''}" id="sub-feature-${feature.id}">
            <div class="ml-8 mt-2 space-y-2">
                ${feature.sub_features.map(sub => createSubFeatureCard(sub)).join('')}
            </div>
        </div>
    `;
}

function createSubFeatureCard(subFeature) {
    const priorityClass = `priority-${subFeature.evaluation.business_priority.toLowerCase()}`;
    const riskClass = `risk-${subFeature.evaluation.risk_level.toLowerCase().replace(/\s+/g, '-')}`;

    return `
        <div class="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors border border-gray-200">
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                    <span class="text-xs font-bold text-gray-600">${subFeature.id}</span>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2 mb-2">
                        <h3 class="text-sm font-semibold text-gray-900 flex-1 min-w-0">${subFeature.name}</h3>
                        <button class="evaluation-btn flex-shrink-0" onclick="toggleEvaluation(event, '${subFeature.id}')">
                            <i data-lucide="info" class="w-4 h-4 text-violet-600 hover:text-violet-700 cursor-pointer"></i>
                            ${createEvaluationTooltip(subFeature)}
                        </button>
                    </div>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">${subFeature.description}</p>
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge ${priorityClass}">
                            <i data-lucide="zap" class="w-3 h-3"></i>
                            ${subFeature.evaluation.business_priority}
                        </span>
                        <span class="badge phase-badge" title="${getPhaseLabel(subFeature.recommendation_phase)}">
                            <i data-lucide="calendar" class="w-3 h-3"></i>
                            ${subFeature.recommendation_phase}
                        </span>
                        ${showTimeEstimates ? `
                        <span class="badge bg-gray-100 text-gray-700 border border-gray-200">
                            <i data-lucide="clock" class="w-3 h-3"></i>
                            ${subFeature.evaluation.time_weeks}w
                        </span>
                        ` : ''}
                        ${subFeature.evaluation.risk_level !== 'Low' ? `
                            <span class="badge ${riskClass}">
                                <i data-lucide="alert-triangle" class="w-3 h-3"></i>
                                ${subFeature.evaluation.risk_level} Risk
                            </span>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createFeatureWithTasksCard(feature) {
    const priorityClass = `priority-${feature.evaluation.business_priority.toLowerCase()}`;
    const isExpanded = expandedCategories.has(`feature-${feature.id}`);

    // Calculate total hours from tasks
    const totalHours = feature.tasks.reduce((sum, task) => sum + (task.time_hours || 0), 0);
    const agentFriendlyCount = feature.tasks.filter(t => t.agent_friendly).length;

    return `
        <div class="bg-blue-50 rounded-lg p-3 hover:bg-blue-100 transition-colors border border-blue-200 cursor-pointer" onclick="toggleFeatureExpand('${feature.id}')">
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                    <span class="text-xs font-bold text-gray-600">${feature.id}</span>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2 mb-2">
                        <h3 class="text-sm font-semibold text-gray-900 flex-1 min-w-0">${feature.name}</h3>
                        <div class="flex items-center gap-2 flex-shrink-0">
                            <span class="text-xs text-gray-500 font-medium">${feature.tasks.length} tasks</span>
                            ${showTimeEstimates ? `<span class="text-xs text-blue-600 font-medium">${totalHours}h</span>` : ''}
                            <i data-lucide="${isExpanded ? 'chevron-up' : 'chevron-down'}" class="w-5 h-5 text-gray-400"></i>
                        </div>
                    </div>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">${feature.description}</p>
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge ${priorityClass}">
                            <i data-lucide="zap" class="w-3 h-3"></i>
                            ${feature.evaluation.business_priority}
                        </span>
                        <span class="badge phase-badge" title="${getPhaseLabel(feature.recommendation_phase)}">
                            <i data-lucide="calendar" class="w-3 h-3"></i>
                            ${feature.recommendation_phase}
                        </span>
                        ${showTimeEstimates ? `
                        <span class="badge bg-green-100 text-green-700 border border-green-200" title="${agentFriendlyCount} agent-friendly tasks">
                            <i data-lucide="bot" class="w-3 h-3"></i>
                            ${agentFriendlyCount}/${feature.tasks.length} Agent
                        </span>
                        ` : ''}
                        ${feature.review_points && Object.values(feature.review_points).some(v => v) ? `
                            <span class="badge bg-amber-100 text-amber-700 border border-amber-200" title="Requires human review">
                                <i data-lucide="eye" class="w-3 h-3"></i>
                                Review Required
                            </span>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
        <!-- Tasks -->
        <div class="sub-feature ${isExpanded ? 'expanded' : ''}" id="sub-feature-${feature.id}">
            <div class="ml-8 mt-2 space-y-2">
                ${feature.tasks.map(task => createTaskCard(task)).join('')}
            </div>
        </div>
    `;
}

function createTaskCard(task) {
    const status = getTaskStatus(task.id);
    const statusStyles = {
        'completed': 'bg-green-50 border-green-300',
        'in_progress': 'bg-yellow-50 border-yellow-300',
        'pending': 'bg-white border-gray-200'
    };
    const statusIcons = {
        'completed': '✓',
        'in_progress': '▶',
        'pending': '○'
    };
    const statusColors = {
        'completed': 'text-green-600',
        'in_progress': 'text-yellow-600',
        'pending': 'text-gray-400'
    };

    return `
        <div class="${statusStyles[status]} rounded-lg p-3 border hover:border-blue-300 transition-colors">
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-gray-50 rounded border border-gray-200 flex items-center justify-center">
                    <span class="text-xs ${statusColors[status]}" title="${status}">${statusIcons[status]}</span>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2 mb-1">
                        <h4 class="text-xs font-semibold text-gray-800 ${status === 'completed' ? 'line-through text-gray-500' : ''}">${task.name}</h4>
                        <div class="flex items-center gap-1 flex-shrink-0">
                            <span class="text-xs text-gray-400">${task.id}</span>
                            ${showTimeEstimates ? `
                            <span class="text-xs text-gray-500">${task.time_hours}h</span>
                            ` : ''}
                            ${task.agent_friendly ?
                                `<span class="text-xs text-green-600" title="Agent-friendly task">🤖</span>` :
                                `<span class="text-xs text-amber-600" title="Requires human judgment">👤</span>`
                            }
                        </div>
                    </div>
                    <p class="text-xs text-gray-600 mb-2">${task.description}</p>
                    ${task.acceptance_criteria && task.acceptance_criteria.length > 0 ? `
                    <details class="text-xs">
                        <summary class="text-blue-600 cursor-pointer hover:text-blue-700 font-medium mb-1">Acceptance Criteria (${task.acceptance_criteria.length})</summary>
                        <ul class="list-disc list-inside text-gray-600 space-y-0.5 mt-1 ml-2">
                            ${task.acceptance_criteria.map(criteria => `<li>${criteria}</li>`).join('')}
                        </ul>
                    </details>
                    ` : ''}
                    ${task.technical_notes ? `
                    <div class="text-xs text-gray-500 italic mt-2 bg-gray-50 p-2 rounded">
                        💡 ${task.technical_notes}
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// Helper to convert values to percentage for visual bars
function getMetricPercentage(type, value) {
    const scales = {
        effort: { 'Low': 20, 'Low-Medium': 35, 'Medium': 50, 'Medium-High': 65, 'High': 80, 'Very High': 100 },
        complexity: { 'Low': 20, 'Low-Medium': 35, 'Medium': 50, 'Medium-High': 65, 'High': 80, 'Very High': 100 }
    };
    return scales[type]?.[value] || 50;
}

function getWeeksPercentage(weeks) {
    // Parse weeks string (e.g., "2-3" -> 2.5, "1" -> 1, "5-6" -> 5.5)
    if (typeof weeks === 'string') {
        if (weeks.includes('-')) {
            const [min, max] = weeks.split('-').map(Number);
            weeks = (min + max) / 2;
        } else {
            weeks = parseFloat(weeks);
        }
    }
    // Scale: 1 week = 10%, cap at 100% for 10+ weeks
    return Math.min(weeks * 10, 100);
}

function createMetricBar(label, percentage) {
    const filled = Math.round(percentage / 14.3); // 7 blocks total
    const empty = 7 - filled;
    return `
        <div class="flex items-center gap-1.5 text-[10px]">
            <span class="text-gray-600 w-14 flex-shrink-0">${label}</span>
            <div class="flex items-center gap-px">
                ${Array(filled).fill('<div class="h-2 w-1 bg-violet-500 rounded-sm"></div>').join('')}
                ${Array(empty).fill('<div class="h-2 w-1 bg-gray-200 rounded-sm"></div>').join('')}
            </div>
        </div>
    `;
}

function createEvaluationTooltip(feature) {
    const deps = feature.dependencies.length > 0
        ? feature.dependencies.join(', ')
        : 'None';

    const effortPct = getMetricPercentage('effort', feature.evaluation.effort);
    const complexityPct = getMetricPercentage('complexity', feature.evaluation.complexity);
    const durationPct = getWeeksPercentage(feature.evaluation.time_weeks);
    const orderPct = Math.min((feature.evaluation.order / 21) * 100, 100); // Max order is ~21

    return `
        <div class="evaluation-tooltip bg-white rounded-lg shadow-xl border border-gray-200 p-3 text-left" style="width: 240px;" onclick="event.stopPropagation()">
            <div class="space-y-2.5">
                ${showTimeEstimates ? `
                <div class="grid grid-cols-2 gap-x-3 gap-y-1.5 items-start">
                    ${createMetricBar('Effort', effortPct)}
                    ${createMetricBar('Complexity', complexityPct)}
                    ${createMetricBar('Duration', durationPct)}
                    ${createMetricBar('Order', orderPct)}
                </div>
                ` : ''}

                <div class="bg-gray-50 rounded p-2 text-xs text-left">
                    <div class="text-gray-500 mb-1 text-left">Dependencies</div>
                    <div class="font-medium text-gray-900 break-words text-left">${deps}</div>
                </div>

                ${feature.notes ? `
                    <div class="text-xs text-gray-600 border-t border-gray-200 pt-2 text-left">
                        <div class="font-medium text-gray-700 mb-1 text-left">Notes</div>
                        <div class="break-words text-left">${feature.notes}</div>
                    </div>
                ` : ''}

                ${feature.recommendation ? `
                    <div class="text-xs bg-violet-50 rounded p-2 border-l-2 border-violet-500 text-left">
                        <div class="font-medium text-violet-900 mb-1 text-left">Recommendation</div>
                        <div class="text-violet-700 break-words text-left">${feature.recommendation}</div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function toggleCategory(catKey) {
    const subFeature = document.getElementById(`sub-${catKey}`);
    const isExpanded = expandedCategories.has(catKey);

    if (isExpanded) {
        expandedCategories.delete(catKey);
        subFeature.classList.remove('expanded');
    } else {
        expandedCategories.add(catKey);
        subFeature.classList.add('expanded');
    }

    // Update icon
    const card = document.querySelector(`[data-category="${catKey}"]`);
    const icon = card.querySelector('i[data-lucide*="chevron"]');
    icon.setAttribute('data-lucide', isExpanded ? 'chevron-down' : 'chevron-up');
    lucide.createIcons();
}

// Make functions globally accessible for onclick handlers
window.toggleFeatureExpand = function(featureId, event) {
    if (event) {
        event.stopPropagation();
    }

    const subFeature = document.getElementById(`sub-feature-${featureId}`);
    const key = `feature-${featureId}`;
    const isExpanded = expandedCategories.has(key);

    if (isExpanded) {
        expandedCategories.delete(key);
        subFeature.classList.remove('expanded');
    } else {
        expandedCategories.add(key);
        subFeature.classList.add('expanded');
    }

    // Re-render to update chevron icon
    displayFeatures(getCurrentFilters());
}

function toggleEvaluation(event, featureId) {
    event.stopPropagation();
    const tooltip = event.currentTarget.querySelector('.evaluation-tooltip');

    // Close all other tooltips
    document.querySelectorAll('.evaluation-tooltip').forEach(t => {
        if (t !== tooltip) {
            t.classList.remove('show');
        }
    });

    tooltip.classList.toggle('show');
}

function updateFeatureCount() {
    const count = allFeatures.length;
    document.getElementById('feature-count').textContent = `${count} feature${count !== 1 ? 's' : ''}`;
}

function getCurrentFilters() {
    return {
        search: document.getElementById('filter-search').value.trim(),
        priority: document.getElementById('filter-priority').value,
        phase: document.getElementById('filter-phase').value,
        risk: document.getElementById('filter-risk').value
    };
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Expand/Collapse All
    document.getElementById('expand-all').addEventListener('click', () => {
        allExpanded = !allExpanded;
        const btn = document.getElementById('expand-all');

        if (allExpanded) {
            // Expand all
            if (featuresData.feature_categories) {
                Object.keys(featuresData.feature_categories).forEach(catKey => {
                    expandedCategories.add(catKey);
                });
            }
            btn.innerHTML = '<i data-lucide="minimize" class="w-4 h-4"></i> Collapse All';
        } else {
            // Collapse all
            expandedCategories.clear();
            btn.innerHTML = '<i data-lucide="expand" class="w-4 h-4"></i> Expand All';
        }

        displayFeatures(getCurrentFilters());
        lucide.createIcons();
    });

    // Version change event
    document.getElementById('filter-version').addEventListener('change', (e) => {
        switchVersion(e.target.value);
    });

    // Agent change event
    document.getElementById('agent-selector').addEventListener('change', (e) => {
        switchAgent(e.target.value);
    });

    // Filter events
    document.getElementById('filter-search').addEventListener('input', () => {
        displayFeatures(getCurrentFilters());
    });

    document.getElementById('filter-priority').addEventListener('change', () => {
        displayFeatures(getCurrentFilters());
    });

    document.getElementById('filter-phase').addEventListener('change', () => {
        displayFeatures(getCurrentFilters());
    });

    document.getElementById('filter-risk').addEventListener('change', () => {
        displayFeatures(getCurrentFilters());
    });

    document.getElementById('clear-filters').addEventListener('click', () => {
        document.getElementById('filter-search').value = '';
        document.getElementById('filter-priority').value = '';
        document.getElementById('filter-phase').value = '';
        document.getElementById('filter-risk').value = '';
        displayFeatures();
    });

    // Close tooltips when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.evaluation-btn')) {
            document.querySelectorAll('.evaluation-tooltip').forEach(t => {
                t.classList.remove('show');
            });
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        const searchInput = document.getElementById('filter-search');

        // Press "/" to focus search (unless already in an input)
        if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }

        // Press "Escape" to clear search when focused
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.blur();
            displayFeatures(getCurrentFilters());
        }
    });

    // Initialize
    loadFeatures();
});
