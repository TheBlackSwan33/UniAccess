/* ════════════════════════════════════════════════════════════════
   ACCESSIBILITY RATING SYSTEM - Based on Technology Acceptance Model
   Manages community-driven accessibility scoring for tools and AI
════════════════════════════════════════════════════════════════ */

// 10 Likert Scale Questions based on Modern TAM + Accessibility
const likertQuestions = [
  {
    id: 1,
    category: "utilite",
    question: "Cet outil améliore significativement mon accessibilité académique",
    short: "Utilité pour l'accessibilité"
  },
  {
    id: 2,
    category: "utilite",
    question: "Cet outil m'aide à participer pleinement aux activités d'apprentissage",
    short: "Participation complète"
  },
  {
    id: 3,
    category: "facilite",
    question: "Cet outil est facile à utiliser pour moi",
    short: "Facilité d'utilisation"
  },
  {
    id: 4,
    category: "facilite",
    question: "L'interface et les paramètres sont adaptables à mes besoins",
    short: "Interface adaptable"
  },
  {
    id: 5,
    category: "technologie",
    question: "Cet outil fonctionne bien avec mes dispositifs et technologies d'assistance",
    short: "Compatibilité tech."
  },
  {
    id: 6,
    category: "technologie",
    question: "La documentation d'accessibilité est claire et utile",
    short: "Documentation"
  },
  {
    id: 7,
    category: "attitude",
    question: "J'aime utiliser cet outil pour mes études",
    short: "Attitude positive"
  },
  {
    id: 8,
    category: "confiance",
    question: "Je fais confiance à cet outil concernant la sécurité de mes données",
    short: "Sécurité des données"
  },
  {
    id: 9,
    category: "intention",
    question: "Je continuerai probablement à utiliser cet outil",
    short: "Intention d'utilisation"
  },
  {
    id: 10,
    category: "recommandation",
    question: "Je recommanderais cet outil à d'autres étudiants",
    short: "Recommandation"
  }
];

// Storage structure: toolScores[toolId] = { ratings: [ratings], average: num }
let toolScores = {};

// Initialize ratings system
function initAccessibilityRating() {
  loadScoresFromStorage();
}

// Load scores from localStorage
function loadScoresFromStorage() {
  const stored = localStorage.getItem('toolAccessibilityScores');
  if (stored) {
    try {
      toolScores = JSON.parse(stored);
    } catch (e) {
      console.error('Error loading scores:', e);
      toolScores = {};
    }
  }
}

// Save scores to localStorage
function saveScoresToStorage() {
  localStorage.setItem('toolAccessibilityScores', JSON.stringify(toolScores));
}

// Get or initialize tool score data
function getToolScoreData(toolId) {
  if (!toolScores[toolId]) {
    toolScores[toolId] = {
      ratings: [], // Array of individual rating submissions (array of 10 responses each)
      submissionCount: 0,
      average: 0
    };
  }
  return toolScores[toolId];
}

// Calculate average score
function calculateAverageScore(toolId) {
  const data = getToolScoreData(toolId);
  
  if (data.ratings.length === 0) {
    data.average = 0;
    return 0;
  }
  
  // Calculate average across all submissions and all questions
  let totalScore = 0;
  let total = 0;
  
  data.ratings.forEach(submission => {
    submission.forEach(response => {
      totalScore += response.score;
      total += 5; // Max score is 5
    });
  });
  
  data.average = (totalScore / total) * 10; // Convert to 0-10 scale
  return data.average;
}

// Submit a rating
function submitAccessibilityRating(toolId, responses) {
  // responses = array of { questionId, score }
  const data = getToolScoreData(toolId);
  
  data.ratings.push(responses);
  data.submissionCount++;
  
  calculateAverageScore(toolId);
  saveScoresToStorage();
  
  return data.average;
}

// Get score for display (0-10, rounded to 1 decimal)
function getDisplayScore(toolId) {
  const data = getToolScoreData(toolId);
  return data.average.toFixed(1);
}

// Create score badge HTML
function createScoreBadge(toolId) {
  const score = getDisplayScore(toolId);
  const percentage = (score / 10) * 100;
  
  // Determine color based on score
  let color = '#2D6A4F'; // Green for high scores
  if (score < 4) {
    color = '#DC3545'; // Red for low scores
  } else if (score < 6) {
    color = '#FF9800'; // Orange for medium scores
  } else if (score < 8) {
    color = '#3B8AC5'; // Blue for good scores
  }
  
  const badge = `
    <div class="accessibility-score-badge" data-tool-id="${toolId}" onclick="openRatingModal('${toolId}')" style="cursor: pointer;">
      <svg class="score-circle" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <!-- Background circle -->
        <circle cx="60" cy="60" r="55" fill="none" stroke="#E0E0E0" stroke-width="4"/>
        
        <!-- Progress circle -->
        <circle cx="60" cy="60" r="55" fill="none" stroke="${color}" stroke-width="4" 
                stroke-dasharray="${(percentage / 100) * 345.6} 345.6"
                stroke-linecap="round" style="transform: rotate(-90deg); transform-origin: 60px 60px; transition: stroke-dasharray 0.6s ease;"/>
        
        <!-- Score text -->
        <text x="60" y="70" font-family="Arial" font-size="32" font-weight="bold" fill="${color}" text-anchor="middle">${score}</text>
        <text x="60" y="88" font-family="Arial" font-size="12" fill="#666" text-anchor="middle">/10</text>
      </svg>
      
      <div class="score-tooltip">
        Cliquez pour évaluer l'accessibilité
      </div>
    </div>
  `;
  
  return badge;
}

// Open rating modal for a tool
function openRatingModal(toolId) {
  const modal = createRatingModal(toolId);
  document.body.appendChild(modal);
  
  // Trigger animation
  setTimeout(() => {
    modal.classList.add('active');
  }, 10);
}

// Create rating modal HTML
function createRatingModal(toolId) {
  const modal = document.createElement('div');
  modal.className = 'rating-modal';
  modal.id = `rating-modal-${toolId}`;
  
  let questionsHTML = '';
  likertQuestions.forEach(q => {
    questionsHTML += `
      <div class="likert-question">
        <label class="question-text">${q.question}</label>
        <div class="likert-scale">
          <input type="radio" name="q${q.id}" value="1" id="q${q.id}_1" required>
          <label for="q${q.id}_1" title="Pas du tout en accord" class="likert-option likert-1">1</label>
          
          <input type="radio" name="q${q.id}" value="2" id="q${q.id}_2" required>
          <label for="q${q.id}_2" title="Plutôt pas en accord" class="likert-option likert-2">2</label>
          
          <input type="radio" name="q${q.id}" value="3" id="q${q.id}_3" required>
          <label for="q${q.id}_3" title="Neutre" class="likert-option likert-3">3</label>
          
          <input type="radio" name="q${q.id}" value="4" id="q${q.id}_4" required>
          <label for="q${q.id}_4" title="Plutôt en accord" class="likert-option likert-4">4</label>
          
          <input type="radio" name="q${q.id}" value="5" id="q${q.id}_5" required>
          <label for="q${q.id}_5" title="Tout à fait en accord" class="likert-option likert-5">5</label>
        </div>
      </div>
    `;
  });
  
  modal.innerHTML = `
    <div class="rating-modal-backdrop" onclick="closeRatingModal(this.parentElement)"></div>
    <div class="rating-modal-content">
      <div class="modal-header">
        <h2>Évaluez l'accessibilité de cet outil</h2>
        <button class="modal-close" onclick="closeRatingModal(this.closest('.rating-modal'))">&times;</button>
      </div>
      
      <div class="modal-body">
        <p class="modal-intro">Votre évaluation aide la communauté à comprendre l'accessibilité réelle des outils. Toutes les réponses sont anonymes.</p>
        
        <form id="rating-form-${toolId}" class="likert-form">
          ${questionsHTML}
          
          <div class="form-actions">
            <button type="button" class="btn-secondary" onclick="closeRatingModal(this.closest('.rating-modal'))">Annuler</button>
            <button type="submit" class="btn-primary">Soumettre mon évaluation</button>
          </div>
        </form>
      </div>
    </div>
  `;
  
  // Add form submission handler
  const form = modal.querySelector(`#rating-form-${toolId}`);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitRatingForm(toolId, form, modal);
  });
  
  return modal;
}

// Submit rating form
function submitRatingForm(toolId, form, modal) {
  const formData = new FormData(form);
  const responses = [];
  
  likertQuestions.forEach(q => {
    const score = parseInt(formData.get(`q${q.id}`));
    if (!isNaN(score)) {
      responses.push({
        questionId: q.id,
        score: score
      });
    }
  });
  
  // Check all questions answered
  if (responses.length !== likertQuestions.length) {
    alert('Veuillez répondre à toutes les questions');
    return;
  }
  
  // Submit the rating
  const newScore = submitAccessibilityRating(toolId, responses);
  
  // Update badge display
  updateScoreBadgeDisplay(toolId);
  
  // Re-sort the lists with updated score (without changing active button)
  sortAdviceButtonListsByScore();
  
  // Show success message and close modal
  showSuccessMessage(modal);
  setTimeout(() => {
    closeRatingModal(modal);
  }, 1500);
}

// Update score badge display
function updateScoreBadgeDisplay(toolId) {
  const badge = document.querySelector(`.accessibility-score-badge[data-tool-id="${toolId}"]`);
  if (badge) {
    const newBadgeHTML = createScoreBadge(toolId);
    const newBadge = document.createElement('div');
    newBadge.innerHTML = newBadgeHTML;
    badge.replaceWith(newBadge.firstElementChild);
  }
}

// Show success message
function showSuccessMessage(modal) {
  const form = modal.querySelector('.likert-form');
  const successMsg = document.createElement('div');
  successMsg.className = 'success-message fade-in';
  successMsg.innerHTML = `
    <div class="success-content">
      <span class="success-icon">✓</span>
      <span>Merci pour votre évaluation!</span>
    </div>
  `;
  form.replaceWith(successMsg);
}

// Close rating modal
function closeRatingModal(modal) {
  modal.classList.remove('active');
  setTimeout(() => {
    modal.remove();
  }, 300);
}

// Sort advice buttons by accessibility score (descending) then alphabetically
function sortAdviceButtonListsByScore() {
  // All list containers
  const listContainers = document.querySelectorAll('.scrollable-list, .advice-list');
  
  listContainers.forEach(container => {
    // Get all buttons
    const buttons = Array.from(container.querySelectorAll('.advice-btn'));
    
    // Sort by score (descending) then alphabetically
    buttons.sort((a, b) => {
      const appIdA = a.getAttribute('data-app');
      const appIdB = b.getAttribute('data-app');
      
      const scoreA = calculateAverageScore(appIdA);
      const scoreB = calculateAverageScore(appIdB);
      
      // Check for 0 scores (not voted)
      const hasVotesA = scoreA > 0;
      const hasVotesB = scoreB > 0;
      
      // Items with votes come first
      if (hasVotesA !== hasVotesB) {
        return hasVotesB - hasVotesA;
      }
      
      // If both have votes, sort by score descending
      if (scoreA !== scoreB) {
        return scoreB - scoreA;
      }
      
      // If scores are equal, sort alphabetically
      const nameA = a.querySelector('.app-name')?.textContent || '';
      const nameB = b.querySelector('.app-name')?.textContent || '';
      return nameA.localeCompare(nameB);
    });
    
    // Reorder buttons in the DOM
    buttons.forEach(btn => container.appendChild(btn));
  });
}

// Reset active button to the first button in each list
function resetActiveButtonsToFirst() {
  const listContainers = document.querySelectorAll('.scrollable-list, .advice-list');
  
  listContainers.forEach(container => {
    const buttons = container.querySelectorAll('.advice-btn');
    // Remove active from all buttons
    buttons.forEach(btn => btn.classList.remove('active'));
    // Set active on first button
    if (buttons.length > 0) {
      buttons[0].classList.add('active');
    }
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initAccessibilityRating();
  sortAdviceButtonListsByScore();
  resetActiveButtonsToFirst();
  
  // Initialize app content display if function exists
  if (typeof initializeAppContent !== 'undefined') {
    initializeAppContent();
  }
  if (typeof initializeIAContent !== 'undefined') {
    initializeIAContent();
  }
});
