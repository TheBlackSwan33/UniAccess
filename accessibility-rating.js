/* ════════════════════════════════════════════════════════════════
   ACCESSIBILITY RATING SYSTEM - Firestore-backed
   Scores are community averages; each user has 1 vote per tool.
════════════════════════════════════════════════════════════════ */

// 10 Likert Scale Questions based on Modern TAM + Accessibility
const likertQuestions = [
  { id: 1, category: "utilite", question: "Cet outil améliore significativement mon accessibilité académique", short: "Utilité pour l'accessibilité" },
  { id: 2, category: "utilite", question: "Cet outil m'aide à participer pleinement aux activités d'apprentissage", short: "Participation complète" },
  { id: 3, category: "facilite", question: "Cet outil est facile à utiliser pour moi", short: "Facilité d'utilisation" },
  { id: 4, category: "facilite", question: "L'interface et les paramètres sont adaptables à mes besoins", short: "Interface adaptable" },
  { id: 5, category: "technologie", question: "Cet outil fonctionne bien avec mes dispositifs et technologies d'assistance", short: "Compatibilité tech." },
  { id: 6, category: "technologie", question: "La documentation d'accessibilité est claire et utile", short: "Documentation" },
  { id: 7, category: "attitude", question: "J'aime utiliser cet outil pour mes études", short: "Attitude positive" },
  { id: 8, category: "confiance", question: "Je fais confiance à cet outil concernant la sécurité de mes données", short: "Sécurité des données" },
  { id: 9, category: "intention", question: "Je continuerai probablement à utiliser cet outil", short: "Intention d'utilisation" },
  { id: 10, category: "recommandation", question: "Je recommanderais cet outil à d'autres étudiants", short: "Recommandation" }
];

/* ── In-memory caches ──
   toolScores[toolId] = { ratingCount, questionTotals: { "1": sum, ... }, average }
   userRatings[toolId] = [ { questionId, score }, ... ]
*/
let toolScores = {};
let userRatings = {};

// ── Firebase helpers ──
function _getDb() {
  return (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0)
    ? firebase.firestore() : null;
}
function _getCurrentUser() {
  return (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0)
    ? firebase.auth().currentUser : null;
}

// ══════════════════════════════════════════
//  LOAD DATA
// ══════════════════════════════════════════

// Load all tool aggregate scores from Firestore
function loadToolScores() {
  var db = _getDb();
  if (!db) return Promise.resolve();
  return db.collection('toolScores').get().then(function(snapshot) {
    snapshot.forEach(function(doc) {
      toolScores[doc.id] = doc.data();
    });
  }).catch(function(e) {
    console.error('Error loading tool scores:', e);
  });
}

// Load the current user's individual ratings
function loadUserRatings() {
  var user = _getCurrentUser();
  var db = _getDb();
  if (!user || !db) {
    userRatings = {};
    return Promise.resolve();
  }
  return db.collection('userRatings').doc(user.uid).get().then(function(doc) {
    userRatings = (doc.exists && doc.data().ratings) ? doc.data().ratings : {};
  }).catch(function(e) {
    console.error('Error loading user ratings:', e);
    userRatings = {};
  });
}

// ══════════════════════════════════════════
//  SCORE HELPERS
// ══════════════════════════════════════════

// Get the community average for a tool (0-10 scale, 1 decimal)
function getDisplayScore(toolId) {
  var data = toolScores[toolId];
  if (!data || !data.average) return '0.0';
  return Number(data.average).toFixed(1);
}

// Get numeric average for sorting (returns number)
function calculateAverageScore(toolId) {
  var data = toolScores[toolId];
  return (data && data.average) ? data.average : 0;
}

// ══════════════════════════════════════════
//  SCORE BADGE (with checkmark)
// ══════════════════════════════════════════

function createScoreBadge(toolId) {
  var score = getDisplayScore(toolId);
  var percentage = (parseFloat(score) / 10) * 100;
  var hasRated = !!userRatings[toolId];

  var color = '#2D6A4F';
  if (score < 4) color = '#DC3545';
  else if (score < 6) color = '#FF9800';
  else if (score < 8) color = '#3B8AC5';

  var checkHTML = hasRated
    ? '<div class="score-rated-check" title="Vous avez déjà noté cet outil">' +
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none">' +
          '<path d="M20 6L9 17L4 12" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>'
    : '';

  return '' +
    '<div class="accessibility-score-badge" data-tool-id="' + toolId + '" onclick="openRatingModal(\'' + toolId + '\')" style="cursor:pointer;position:relative;">' +
      '<svg class="score-circle" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="60" cy="60" r="55" fill="none" stroke="#E0E0E0" stroke-width="4"/>' +
        '<circle cx="60" cy="60" r="55" fill="none" stroke="' + color + '" stroke-width="4" ' +
          'stroke-dasharray="' + ((percentage / 100) * 345.6) + ' 345.6" ' +
          'stroke-linecap="round" style="transform:rotate(-90deg);transform-origin:60px 60px;transition:stroke-dasharray 0.6s ease;"/>' +
        '<text x="60" y="70" font-family="Arial" font-size="32" font-weight="bold" fill="' + color + '" text-anchor="middle">' + score + '</text>' +
        '<text x="60" y="88" font-family="Arial" font-size="12" fill="#666" text-anchor="middle">/10</text>' +
      '</svg>' +
      '<div class="score-tooltip">Cliquez pour évaluer l\'accessibilité</div>' +
      checkHTML +
    '</div>';
}

// Update all visible score badges
function updateAllBadges() {
  document.querySelectorAll('.accessibility-score-badge[data-tool-id]').forEach(function(badge) {
    var tid = badge.getAttribute('data-tool-id');
    var tmp = document.createElement('div');
    tmp.innerHTML = createScoreBadge(tid);
    if (tmp.firstElementChild) badge.replaceWith(tmp.firstElementChild);
  });
}

// Update a single badge
function updateScoreBadgeDisplay(toolId) {
  var badge = document.querySelector('.accessibility-score-badge[data-tool-id="' + toolId + '"]');
  if (badge) {
    var tmp = document.createElement('div');
    tmp.innerHTML = createScoreBadge(toolId);
    if (tmp.firstElementChild) badge.replaceWith(tmp.firstElementChild);
  }
}

// ══════════════════════════════════════════
//  RATING MODAL (requires auth)
// ══════════════════════════════════════════

function openRatingModal(toolId) {
  // Require login
  var user = _getCurrentUser();
  if (!user) {
    if (typeof authOpenLogin === 'function') authOpenLogin();
    return;
  }

  var modal = createRatingModal(toolId);
  document.body.appendChild(modal);
  setTimeout(function() { modal.classList.add('active'); }, 10);
}

function createRatingModal(toolId) {
  var existingResponses = userRatings[toolId] || null;
  var isUpdate = !!existingResponses;

  // Build a lookup: questionId → score for pre-filling
  var prefill = {};
  if (existingResponses) {
    existingResponses.forEach(function(r) { prefill[r.questionId] = r.score; });
  }

  var modal = document.createElement('div');
  modal.className = 'rating-modal';
  modal.id = 'rating-modal-' + toolId;

  var questionsHTML = '';
  likertQuestions.forEach(function(q) {
    questionsHTML += '<div class="likert-question">' +
      '<label class="question-text">' + q.question + '</label>' +
      '<div class="likert-scale">';
    for (var v = 1; v <= 5; v++) {
      var titles = ['', 'Pas du tout en accord', 'Plutôt pas en accord', 'Neutre', 'Plutôt en accord', 'Tout à fait en accord'];
      var checked = (prefill[q.id] === v) ? ' checked' : '';
      questionsHTML +=
        '<input type="radio" name="q' + q.id + '" value="' + v + '" id="q' + q.id + '_' + v + '"' + checked + ' required>' +
        '<label for="q' + q.id + '_' + v + '" title="' + titles[v] + '" class="likert-option likert-' + v + '">' + v + '</label>';
    }
    questionsHTML += '</div></div>';
  });

  var titleText = isUpdate ? 'Modifier votre évaluation' : 'Évaluez l\'accessibilité de cet outil';
  var introText = isUpdate
    ? 'Vous avez déjà noté cet outil. Modifiez vos réponses ci-dessous.'
    : 'Votre évaluation aide la communauté à comprendre l\'accessibilité réelle des outils.';
  var submitText = isUpdate ? 'Mettre à jour' : 'Soumettre mon évaluation';

  modal.innerHTML =
    '<div class="rating-modal-backdrop" onclick="closeRatingModal(this.parentElement)"></div>' +
    '<div class="rating-modal-content">' +
      '<div class="modal-header">' +
        '<h2>' + titleText + '</h2>' +
        '<button class="modal-close" onclick="closeRatingModal(this.closest(\'.rating-modal\'))">&times;</button>' +
      '</div>' +
      '<div class="modal-body">' +
        '<p class="modal-intro">' + introText + '</p>' +
        '<form id="rating-form-' + toolId + '" class="likert-form">' +
          questionsHTML +
          '<div class="form-actions">' +
            '<button type="button" class="btn-secondary" onclick="closeRatingModal(this.closest(\'.rating-modal\'))">Annuler</button>' +
            '<button type="submit" class="btn-primary">' + submitText + '</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</div>';

  var form = modal.querySelector('#rating-form-' + toolId);
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    submitRatingForm(toolId, form, modal);
  });

  return modal;
}

// ══════════════════════════════════════════
//  SUBMIT RATING (Firestore transaction)
// ══════════════════════════════════════════

function submitRatingForm(toolId, form, modal) {
  var formData = new FormData(form);
  var responses = [];

  likertQuestions.forEach(function(q) {
    var score = parseInt(formData.get('q' + q.id));
    if (!isNaN(score)) responses.push({ questionId: q.id, score: score });
  });

  if (responses.length !== likertQuestions.length) {
    alert('Veuillez répondre à toutes les questions');
    return;
  }

  var submitBtn = form.querySelector('.btn-primary');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Envoi…';

  submitRatingToFirestore(toolId, responses).then(function() {
    updateScoreBadgeDisplay(toolId);
    sortAdviceButtonListsByScore();
    showSuccessMessage(modal);
    setTimeout(function() { closeRatingModal(modal); }, 1500);
  }).catch(function(err) {
    console.error('Rating submit error:', err);
    alert('Erreur lors de l\'envoi. Veuillez réessayer.');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Soumettre';
  });
}

function submitRatingToFirestore(toolId, responses) {
  var db = _getDb();
  var user = _getCurrentUser();
  if (!db || !user) return Promise.reject(new Error('Not authenticated'));

  var toolRef = db.collection('toolScores').doc(toolId);
  var userRef = db.collection('userRatings').doc(user.uid);

  return db.runTransaction(function(transaction) {
    return Promise.all([
      transaction.get(toolRef),
      transaction.get(userRef)
    ]).then(function(docs) {
      var toolDoc = docs[0];
      var userDoc = docs[1];

      // Current aggregates
      var toolData = toolDoc.exists
        ? toolDoc.data()
        : { ratingCount: 0, questionTotals: {}, average: 0 };

      // Current user ratings map
      var allUserRatings = (userDoc.exists && userDoc.data().ratings) ? userDoc.data().ratings : {};
      var oldResponses = allUserRatings[toolId] || null;

      // Clone questionTotals
      var qt = {};
      for (var k in toolData.questionTotals) qt[k] = toolData.questionTotals[k];
      var count = toolData.ratingCount || 0;

      // If updating, subtract old scores
      if (oldResponses) {
        oldResponses.forEach(function(r) {
          qt[String(r.questionId)] = (qt[String(r.questionId)] || 0) - r.score;
        });
      } else {
        count++;
      }

      // Add new scores
      responses.forEach(function(r) {
        qt[String(r.questionId)] = (qt[String(r.questionId)] || 0) + r.score;
      });

      // Recalculate average (0-10 scale)
      var totalSum = 0;
      for (var qk in qt) totalSum += qt[qk];
      var avg = count > 0 ? (totalSum / (count * 10 * 5)) * 10 : 0;

      // Write tool aggregate
      transaction.set(toolRef, { ratingCount: count, questionTotals: qt, average: avg });

      // Write user rating
      allUserRatings[toolId] = responses;
      transaction.set(userRef, {
        ratings: allUserRatings,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      // Update local caches
      toolScores[toolId] = { ratingCount: count, questionTotals: qt, average: avg };
      userRatings = allUserRatings;
    });
  });
}

// ══════════════════════════════════════════
//  UI HELPERS
// ══════════════════════════════════════════

function showSuccessMessage(modal) {
  var form = modal.querySelector('.likert-form');
  var msg = document.createElement('div');
  msg.className = 'success-message fade-in';
  msg.innerHTML = '<div class="success-content"><span class="success-icon">✓</span><span>Merci pour votre évaluation !</span></div>';
  form.replaceWith(msg);
}

function closeRatingModal(modal) {
  modal.classList.remove('active');
  setTimeout(function() { modal.remove(); }, 300);
}

// ══════════════════════════════════════════
//  SORTING
// ══════════════════════════════════════════

function sortAdviceButtonListsByScore() {
  var listContainers = document.querySelectorAll('.scrollable-list, .advice-list');
  listContainers.forEach(function(container) {
    var buttons = Array.from(container.querySelectorAll('.advice-btn'));
    buttons.sort(function(a, b) {
      var scoreA = calculateAverageScore(a.getAttribute('data-app'));
      var scoreB = calculateAverageScore(b.getAttribute('data-app'));
      var hasA = scoreA > 0;
      var hasB = scoreB > 0;
      if (hasA !== hasB) return hasB - hasA;
      if (scoreA !== scoreB) return scoreB - scoreA;
      var nA = (a.querySelector('.app-name') || {}).textContent || '';
      var nB = (b.querySelector('.app-name') || {}).textContent || '';
      return nA.localeCompare(nB);
    });
    buttons.forEach(function(btn) { container.appendChild(btn); });
  });
}

function resetActiveButtonsToFirst() {
  document.querySelectorAll('.scrollable-list, .advice-list').forEach(function(c) {
    var btns = c.querySelectorAll('.advice-btn');
    btns.forEach(function(b) { b.classList.remove('active'); });
    if (btns.length > 0) btns[0].classList.add('active');
  });
}

// ══════════════════════════════════════════
//  INIT (robust, order-independent)
// ══════════════════════════════════════════

var _ratingInitDone = false;

function initAccessibilityRating() {
  if (_ratingInitDone) return;
  var db = _getDb();
  if (!db) return;
  _ratingInitDone = true;

  console.log('[Rating] Firestore OK – loading scores…');

  // Load tool scores then init UI
  loadToolScores().then(function() {
    console.log('[Rating] Tool scores loaded:', Object.keys(toolScores).length, 'tools');
    sortAdviceButtonListsByScore();
    updateAllBadges();
  });

  // Listen for auth state changes to load/clear user ratings
  firebase.auth().onAuthStateChanged(function(user) {
    if (user) {
      console.log('[Rating] User logged in, loading ratings…');
      loadUserRatings().then(function() {
        console.log('[Rating] User ratings loaded:', Object.keys(userRatings).length, 'tools rated');
        updateAllBadges();
      });
    } else {
      console.log('[Rating] User logged out, clearing ratings');
      userRatings = {};
      updateAllBadges();
    }
  });
}

// Try to init — called from multiple sources for reliability
function _tryInitRating() {
  if (_ratingInitDone) return;
  if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0) {
    initAccessibilityRating();
    // Also init app content after rating system is ready
    if (typeof initializeAppContent !== 'undefined') initializeAppContent();
    if (typeof initializeIAContent !== 'undefined') initializeIAContent();
    sortAdviceButtonListsByScore();
    resetActiveButtonsToFirst();
  }
}

// Method 1: Firebase dispatches 'firebaseReady' event from auth.js
document.addEventListener('firebaseReady', _tryInitRating);

// Method 2: Fallback on DOMContentLoaded + delay
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(_tryInitRating, 300);
  setTimeout(_tryInitRating, 1000);
});
