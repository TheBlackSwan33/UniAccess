/* ════════════════════════════════════════════════
   COMPARISON MODAL - Compare apps by accessibility criteria
════════════════════════════════════════════════ */

// Accessibility evaluation criteria based on Technology Acceptance Model
const ACCESSIBILITY_CRITERIA = {
  academicAccessibility: { 
    label: "Améliore mon accessibilité académique", 
    icon: "📚",
    category: "utilite"
  },
  fullParticipation: { 
    label: "M'aide à participer pleinement", 
    icon: "👥",
    category: "utilite"
  },
  easeOfUse: { 
    label: "Est facile à utiliser pour moi", 
    icon: "✨",
    category: "facilite"
  },
  adaptableInterface: { 
    label: "Interface adaptable à mes besoins", 
    icon: "⚙️",
    category: "facilite"
  },
  assistanceTechnology: { 
    label: "Fonctionne avec technologies d'assistance", 
    icon: "🔧",
    category: "technologie"
  },
  documentation: { 
    label: "Documentation d'accessibilité claire", 
    icon: "📖",
    category: "technologie"
  },
  positiveAttitude: { 
    label: "J'aime utiliser cet outil", 
    icon: "😊",
    category: "attitude"
  },
  dataSecurity: { 
    label: "Je fais confiance à cet outil", 
    icon: "🔒",
    category: "confiance"
  },
  continuedUse: { 
    label: "Je continuerai à l'utiliser", 
    icon: "↩️",
    category: "intention"
  },
  recommendation: { 
    label: "Je le recommanderais", 
    icon: "⭐",
    category: "recommandation"
  }
};

// Mock accessibility scores for apps (1-10 Likert scale)
const APP_ACCESSIBILITY_SCORES = {
  'learning-myhomework': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 9, adaptableInterface: 7, assistanceTechnology: 8, documentation: 6, positiveAttitude: 8, dataSecurity: 7, continuedUse: 8, recommendation: 7 },
  'learning-penultimate': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 7, dataSecurity: 7, continuedUse: 8, recommendation: 7 },
  'learning-evernote': { academicAccessibility: 9, fullParticipation: 8, easeOfUse: 9, adaptableInterface: 8, assistanceTechnology: 9, documentation: 8, positiveAttitude: 8, dataSecurity: 8, continuedUse: 8, recommendation: 8 },
  'learning-onenote': { academicAccessibility: 9, fullParticipation: 9, easeOfUse: 9, adaptableInterface: 9, assistanceTechnology: 9, documentation: 8, positiveAttitude: 8, dataSecurity: 8, continuedUse: 9, recommendation: 8 },
  'learning-anki': { academicAccessibility: 7, fullParticipation: 6, easeOfUse: 7, adaptableInterface: 6, assistanceTechnology: 7, documentation: 5, positiveAttitude: 7, dataSecurity: 6, continuedUse: 7, recommendation: 6 },
  'learning-quizlet': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 7, assistanceTechnology: 8, documentation: 6, positiveAttitude: 8, dataSecurity: 7, continuedUse: 8, recommendation: 8 },
  'learning-notion': { academicAccessibility: 8, fullParticipation: 7, easeOfUse: 7, adaptableInterface: 8, assistanceTechnology: 8, documentation: 6, positiveAttitude: 8, dataSecurity: 8, continuedUse: 8, recommendation: 7 },
  'learning-zotero': { academicAccessibility: 7, fullParticipation: 6, easeOfUse: 6, adaptableInterface: 6, assistanceTechnology: 7, documentation: 5, positiveAttitude: 6, dataSecurity: 7, continuedUse: 6, recommendation: 6 },
  'learning-mendeley': { academicAccessibility: 8, fullParticipation: 7, easeOfUse: 7, adaptableInterface: 7, assistanceTechnology: 8, documentation: 6, positiveAttitude: 7, dataSecurity: 7, continuedUse: 7, recommendation: 7 },
  'learning-feynman': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 9, dataSecurity: 8, continuedUse: 8, recommendation: 8 },
  
  'comm-sitwithus': { academicAccessibility: 7, fullParticipation: 8, easeOfUse: 7, adaptableInterface: 6, assistanceTechnology: 6, documentation: 5, positiveAttitude: 8, dataSecurity: 6, continuedUse: 7, recommendation: 7 },
  'comm-circleof6': { academicAccessibility: 7, fullParticipation: 7, easeOfUse: 7, adaptableInterface: 6, assistanceTechnology: 7, documentation: 5, positiveAttitude: 8, dataSecurity: 6, continuedUse: 7, recommendation: 7 },
  'comm-slack': { academicAccessibility: 9, fullParticipation: 9, easeOfUse: 9, adaptableInterface: 9, assistanceTechnology: 9, documentation: 8, positiveAttitude: 9, dataSecurity: 8, continuedUse: 9, recommendation: 9 },
  'comm-discord': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 6, positiveAttitude: 9, dataSecurity: 7, continuedUse: 8, recommendation: 8 },
  'comm-teams': { academicAccessibility: 9, fullParticipation: 9, easeOfUse: 9, adaptableInterface: 9, assistanceTechnology: 9, documentation: 8, positiveAttitude: 8, dataSecurity: 8, continuedUse: 9, recommendation: 9 },
  'comm-zoom': { academicAccessibility: 9, fullParticipation: 9, easeOfUse: 9, adaptableInterface: 8, assistanceTechnology: 9, documentation: 8, positiveAttitude: 8, dataSecurity: 8, continuedUse: 9, recommendation: 9 },
  'comm-googlemeet': { academicAccessibility: 9, fullParticipation: 9, easeOfUse: 9, adaptableInterface: 8, assistanceTechnology: 9, documentation: 8, positiveAttitude: 8, dataSecurity: 8, continuedUse: 9, recommendation: 9 },
  'comm-canva': { academicAccessibility: 8, fullParticipation: 7, easeOfUse: 8, adaptableInterface: 7, assistanceTechnology: 7, documentation: 6, positiveAttitude: 8, dataSecurity: 7, continuedUse: 7, recommendation: 7 },
  'comm-padlet': { academicAccessibility: 7, fullParticipation: 8, easeOfUse: 7, adaptableInterface: 6, assistanceTechnology: 6, documentation: 5, positiveAttitude: 7, dataSecurity: 6, continuedUse: 7, recommendation: 7 },
  'comm-miro': { academicAccessibility: 8, fullParticipation: 7, easeOfUse: 7, adaptableInterface: 8, assistanceTechnology: 7, documentation: 6, positiveAttitude: 8, dataSecurity: 7, continuedUse: 7, recommendation: 7 },
  
  'exec-habitica': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 9, dataSecurity: 7, continuedUse: 8, recommendation: 8 },
  'exec-befocused': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 8, dataSecurity: 7, continuedUse: 8, recommendation: 8 },
  'exec-forest': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 9, dataSecurity: 8, continuedUse: 8, recommendation: 8 },
  'exec-rescuetime': { academicAccessibility: 7, fullParticipation: 7, easeOfUse: 7, adaptableInterface: 7, assistanceTechnology: 7, documentation: 6, positiveAttitude: 7, dataSecurity: 7, continuedUse: 7, recommendation: 7 },
  'exec-todoist': { academicAccessibility: 9, fullParticipation: 9, easeOfUse: 9, adaptableInterface: 9, assistanceTechnology: 9, documentation: 8, positiveAttitude: 9, dataSecurity: 8, continuedUse: 9, recommendation: 9 },
  'exec-toggl': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 7, dataSecurity: 7, continuedUse: 8, recommendation: 7 },
  'exec-brainfocus': { academicAccessibility: 8, fullParticipation: 7, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 6, positiveAttitude: 8, dataSecurity: 7, continuedUse: 8, recommendation: 7 },
  'exec-mystudylife': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 8, dataSecurity: 7, continuedUse: 8, recommendation: 8 },
  'exec-clockify': { academicAccessibility: 8, fullParticipation: 8, easeOfUse: 8, adaptableInterface: 8, assistanceTechnology: 8, documentation: 7, positiveAttitude: 7, dataSecurity: 8, continuedUse: 8, recommendation: 7 },
  'exec-coldturkey': { academicAccessibility: 6, fullParticipation: 6, easeOfUse: 6, adaptableInterface: 5, assistanceTechnology: 6, documentation: 4, positiveAttitude: 7, dataSecurity: 8, continuedUse: 6, recommendation: 5 }
};

// Get accessibility scores for an app (uses user ratings from localStorage)
function getAppAccessibilityScores(appId) {
  const stored = localStorage.getItem('toolAccessibilityScores');
  let toolScores = {};
  
  if (stored) {
    try {
      toolScores = JSON.parse(stored);
    } catch (e) {
      console.error('Error loading scores:', e);
    }
  }
  
  const appData = toolScores[appId];
  const scores = {
    academicAccessibility: 0,
    fullParticipation: 0,
    easeOfUse: 0,
    adaptableInterface: 0,
    assistanceTechnology: 0,
    documentation: 0,
    positiveAttitude: 0,
    dataSecurity: 0,
    continuedUse: 0,
    recommendation: 0
  };
  
  // Map LikertQuestions to our criteria (questionId 1-10)
  const questionMapping = {
    1: 'academicAccessibility',      // Cet outil améliore mon accessibilité académique
    2: 'fullParticipation',           // M'aide à participer pleinement
    3: 'easeOfUse',                   // Facile à utiliser
    4: 'adaptableInterface',          // Interface adaptable
    5: 'assistanceTechnology',        // Fonctionne avec technologies d'assistance
    6: 'documentation',               // Documentation
    7: 'positiveAttitude',            // J'aime utiliser
    8: 'dataSecurity',                // Confiance sécurité
    9: 'continuedUse',                // Continuerai à utiliser
    10: 'recommendation'              // Recommanderais
  };
  
  if (appData && appData.ratings && appData.ratings.length > 0) {
    // Calculate average for each criterion
    const criterionTotals = {};
    const criterionCounts = {};
    
    Object.values(questionMapping).forEach(criterion => {
      criterionTotals[criterion] = 0;
      criterionCounts[criterion] = 0;
    });
    
    appData.ratings.forEach(submission => {
      submission.forEach(response => {
        const criterionKey = questionMapping[response.questionId];
        if (criterionKey) {
          criterionTotals[criterionKey] += response.score;
          criterionCounts[criterionKey]++;
        }
      });
    });
    
    // Calculate averages (convert 1-5 scale to 1-10 scale)
    Object.keys(scores).forEach(key => {
      if (criterionCounts[key] > 0) {
        scores[key] = Math.round((criterionTotals[key] / criterionCounts[key]) * 2);
      }
    });
    
    return scores;  // Return actual user ratings
  }
  
  // Return empty scores (all zeros) if no user ratings exist
  return scores;
}

let selectedAppsForComparison = [];

// Open comparison modal
function openComparisonModal(categoryId, selectedAppId = null) {
  selectedAppsForComparison = [];
  
  const modal = document.createElement('div');
  modal.className = 'comparison-modal';
  modal.id = 'comparisonModal';
  
  // Get all apps in this category
  const categorySelector = categoryId; // e.g., 'learning', 'comm', 'exec'
  const categoryLabel = getCategoryLabel(categorySelector);
  
  const html = `
    <div class="comparison-modal-content">
      <div class="comparison-modal-header">
        <h2 data-i18n="comparison_title">Comparer deux applications</h2>
        <button class="comparison-modal-close" onclick="closeComparisonModal()" aria-label="Fermer">✕</button>
      </div>
      
      <div class="comparison-modal-body">
        <div class="comparison-section">
          <h3 data-i18n="comparison_select_apps">Sélectionnez deux applications à comparer</h3>
          
          <div class="comparison-selection">
            <div class="comparison-select-group">
              <label data-i18n="comparison_first_app">Première application</label>
              <select class="comparison-app-select" id="comparisonApp1" onchange="updateComparisonPreview()">
                <option value="">-- Sélectionner --</option>
                ${generateAppOptions(categorySelector)}
              </select>
              <div id="comparisonPreview1" class="comparison-preview"></div>
            </div>
            
            <div class="comparison-vs">
              <span data-i18n="vs">VS</span>
            </div>
            
            <div class="comparison-select-group">
              <label data-i18n="comparison_second_app">Deuxième application</label>
              <select class="comparison-app-select" id="comparisonApp2" onchange="updateComparisonPreview()">
                <option value="">-- Sélectionner --</option>
                ${generateAppOptions(categorySelector)}
              </select>
              <div id="comparisonPreview2" class="comparison-preview"></div>
            </div>
          </div>
          
          <button class="comparison-btn-analyze" onclick="generateComparison()" data-i18n="comparison_analyze">
            Analyser et comparer →
          </button>
        </div>
        
        <div id="comparisonResults" class="comparison-results" style="display:none;">
          <!-- Results will be inserted here -->
        </div>
      </div>
    </div>
    <div class="comparison-modal-overlay" onclick="closeComparisonModal()"></div>
  `;
  
  modal.innerHTML = html;
  document.body.appendChild(modal);
  
  // Pre-select the app if provided
  if (selectedAppId && document.getElementById('comparisonApp1')) {
    document.getElementById('comparisonApp1').value = selectedAppId;
    updateComparisonPreview('comparisonApp1');
  }
  
  // Initialize i18n for new elements
  if (typeof changeLanguage !== 'undefined') {
    changeLanguage(currentLanguage);
  }
}

// Generate app options for select
function generateAppOptions(categorySelector) {
  const prefixes = {
    'learning': 'learning',
    'communication': 'comm',
    'executive': 'exec'
  };
  
  const prefix = prefixes[categorySelector] || 'learning';
  
  let options = '';
  for (const [appId, appData] of Object.entries(applicationsData)) {
    if (appId.startsWith(prefix + '-')) {
      options += `<option value="${appId}">${getAppName(appId)}</option>`;
    }
  }
  
  return options;
}

// Get app name
function getAppName(appId) {
  const appData = applicationsData[appId];
  if (!appData) return '';
  
  // Extract name from title key
  const titleKey = appData.title;
  const translations = document.querySelector('[data-i18n]')?.getAttribute('data-i18n') || 'app_myhomework_name';
  
  // For demo, just extract name from ID
  return appId.split('-').pop().toUpperCase();
}

// Update preview when selection changes
function updateComparisonPreview(elementId = null) {
  if (elementId) {
    // Called with specific element (for pre-selection)
    const appId = document.getElementById(elementId).value;
    updatePreviewBox(elementId === 'comparisonApp1' ? 'comparisonPreview1' : 'comparisonPreview2', appId);
  } else {
    // Called from change events on both selects
    const app1 = document.getElementById('comparisonApp1').value;
    const app2 = document.getElementById('comparisonApp2').value;
    
    updatePreviewBox('comparisonPreview1', app1);
    updatePreviewBox('comparisonPreview2', app2);
  }
}

// Update single preview box
function updatePreviewBox(elementId, appId) {
  const preview = document.getElementById(elementId);
  if (!appId) {
    preview.innerHTML = '';
    return;
  }
  
  const appData = applicationsData[appId];
  if (!appData) return;
  
  const nameKey = appData.title;
  const name = getI18nText(nameKey) || capitalizeFirstLetter(appId.split('-').pop());
  
  preview.innerHTML = `
    <div class="comparison-preview-item">
      <div class="comparison-preview-icon">
        ${appData.icon}
      </div>
      <p class="comparison-preview-name">${name}</p>
    </div>
  `;
}

// Get i18n text
function getI18nText(key) {
  const element = document.querySelector(`[data-i18n="${key}"]`);
  return element ? element.textContent : null;
}

// Capitalize first letter
function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Generate comparison results
function generateComparison() {
  const app1Id = document.getElementById('comparisonApp1').value;
  const app2Id = document.getElementById('comparisonApp2').value;
  
  if (!app1Id || !app2Id) {
    alert('Veuillez sélectionner deux applications');
    return;
  }
  
  if (app1Id === app2Id) {
    alert('Veuillez sélectionner deux applications différentes');
    return;
  }
  
  const scores1 = getAppAccessibilityScores(app1Id);
  const scores2 = getAppAccessibilityScores(app2Id);
  const app1Data = applicationsData[app1Id];
  const app2Data = applicationsData[app2Id];
  
  const app1Name = getI18nText(app1Data.title) || capitalizeFirstLetter(app1Id.split('-').pop());
  const app2Name = getI18nText(app2Data.title) || capitalizeFirstLetter(app2Id.split('-').pop());
  
  let resultsHTML = `
    <div class="comparison-results-header">
      <h3 data-i18n="comparison_results">Résultats de la comparaison</h3>
    </div>
    
    <div class="comparison-results-grid">
  `;
  
  for (const [criterionKey, criterionData] of Object.entries(ACCESSIBILITY_CRITERIA)) {
    const score1 = scores1[criterionKey] || 0;
    const score2 = scores2[criterionKey] || 0;
    const winner = score1 > score2 ? 1 : score2 > score1 ? 2 : 0;
    const barPercent1 = (score1 / 10) * 100;
    const barPercent2 = (score2 / 10) * 100;
    
    // Get i18n key for criterion
    const i18nKey = `comparison_criterion_${criterionKey}`;
    
    resultsHTML += `
      <div class="comparison-criterion">
        <div class="criterion-header">
          <span class="criterion-icon">${criterionData.icon}</span>
          <span class="criterion-label" data-i18n="${i18nKey}">${criterionData.label}</span>
        </div>
        
        <div class="comparison-scores">
          <div class="score-item ${winner === 1 ? 'winner' : ''}">
            <div class="score-label">${app1Name}</div>
            <div class="score-bar-container">
              <div class="score-bar" style="width: ${barPercent1}%"></div>
            </div>
            <div class="score-value">${score1}/10</div>
          </div>
          
          <div class="score-item ${winner === 2 ? 'winner' : ''}">
            <div class="score-label">${app2Name}</div>
            <div class="score-bar-container">
              <div class="score-bar" style="width: ${barPercent2}%"></div>
            </div>
            <div class="score-value">${score2}/10</div>
          </div>
        </div>
      </div>
    `;
  }
  
  resultsHTML += `</div>`;
  
  // Add summary
  const avg1 = (Object.values(scores1).reduce((a, b) => a + b, 0) / Object.keys(scores1).length).toFixed(1);
  const avg2 = (Object.values(scores2).reduce((a, b) => a + b, 0) / Object.keys(scores2).length).toFixed(1);
  
  resultsHTML += `
    <div class="comparison-summary">
      <h3 data-i18n="comparison_summary">Résumé</h3>
      <div class="summary-scores">
        <div class="summary-item">
          <p class="summary-label">${app1Name}</p>
          <p class="summary-average">${avg1}/10</p>
        </div>
        <div class="summary-item winner-box ${parseFloat(avg1) > parseFloat(avg2) ? 'winner' : ''}">
          <p data-i18n="comparison_winner" data-winner-label="Gagnant">Gagnant</p>
        </div>
        <div class="summary-item">
          <p class="summary-label">${app2Name}</p>
          <p class="summary-average">${avg2}/10</p>
        </div>
      </div>
    </div>
  `;
  
  const resultsDiv = document.getElementById('comparisonResults');
  resultsDiv.innerHTML = resultsHTML;
  resultsDiv.style.display = 'block';
  
  // Initialize i18n
  if (typeof changeLanguage !== 'undefined') {
    changeLanguage(currentLanguage);
  }
}

// Get category label
function getCategoryLabel(categoryId) {
  const labels = {
    'learning': 'Outils d\'apprentissage',
    'communication': 'Outils de communication',
    'executive': 'Outils de fonctions exécutives'
  };
  return labels[categoryId] || categoryId;
}

// Close modal
function closeComparisonModal() {
  const modal = document.getElementById('comparisonModal');
  if (modal) {
    modal.remove();
  }
}

// Handle clicking overlay to close
document.addEventListener('click', function(event) {
  if (event.target.classList && event.target.classList.contains('comparison-modal-overlay')) {
    closeComparisonModal();
  }
});
