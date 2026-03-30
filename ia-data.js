/* ════════════════════════════════════════════════
   IA PRACTICES & TOOLS - Teaching Best Practices & AI Tools
════════════════════════════════════════════════ */

// SECTION 1: TEACHING BEST PRACTICES WITH AI
const aiPractices = {
  'practice-content-generation': {
    title: 'ia_practice_content_title',
    desc: 'ia_practice_content_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="40" y="50" width="120" height="100" fill="#2E7BA3" rx="8"/><line x1="55" y1="70" x2="145" y2="70" stroke="white" stroke-width="2"/><line x1="55" y1="85" x2="145" y2="85" stroke="white" stroke-width="2"/><line x1="55" y1="100" x2="145" y2="100" stroke="white" stroke-width="2"/><line x1="55" y1="115" x2="130" y2="115" stroke="white" stroke-width="2"/><line x1="55" y1="130" x2="120" y2="130" stroke="white" stroke-width="2"/><circle cx="80" cy="65" r="4" fill="#FFD700"/></svg>'
  },
  'practice-personalized-feedback': {
    title: 'ia_practice_feedback_title',
    desc: 'ia_practice_feedback_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="45" y="55" width="110" height="95" fill="white" stroke="#2E7BA3" stroke-width="2" rx="6"/><circle cx="70" cy="75" r="8" fill="#FF6B6B"/><circle cx="130" cy="75" r="8" fill="#2E7BA3"/><line x1="55" y1="95" x2="145" y2="95" stroke="#2E7BA3" stroke-width="1.5"/><path d="M 65 105 Q 80 115 95 105" stroke="#2E7BA3" stroke-width="2" fill="none"/><path d="M 105 105 Q 120 115 135 105" stroke="#2E7BA3" stroke-width="2" fill="none"/></svg>'
  },
  'practice-adaptive-learning': {
    title: 'ia_practice_adaptive_title',
    desc: 'ia_practice_adaptive_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><g transform="translate(50, 55)"><rect width="25" height="20" fill="#3B8AC5" rx="2"/><rect x="30" width="25" height="30" fill="#3B8AC5" rx="2"/><rect x="60" y="10" width="25" height="40" fill="#3B8AC5" rx="2"/><line x1="15" y1="50" x2="85" y2="50" stroke="#2E7BA3" stroke-width="2"/><circle cx="25" cy="65" r="4" fill="#1B4F7C"/><circle cx="55" cy="65" r="4" fill="#1B4F7C"/><circle cx="85" cy="65" r="4" fill="#1B4F7C"/></g></svg>'
  },
  'practice-quiz-generation': {
    title: 'ia_practice_quiz_title',
    desc: 'ia_practice_quiz_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="50" y="50" width="100" height="100" fill="#2E7BA3" rx="6"/><text x="100" y="75" font-family="Arial" font-size="18" fill="white" text-anchor="middle" font-weight="bold">?</text><circle cx="80" cy="110" r="6" stroke="white" stroke-width="2" fill="none"/><circle cx="100" cy="110" r="6" stroke="white" stroke-width="2" fill="white"/><circle cx="120" cy="110" r="6" stroke="white" stroke-width="2" fill="none"/><path d="M 60 135 L 140 135" stroke="white" stroke-width="1.5"/></svg>'
  },
  'practice-accessibility-support': {
    title: 'ia_practice_accessibility_title',
    desc: 'ia_practice_accessibility_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="65" r="20" fill="#2E7BA3"/><path d="M 70 100 L 130 100 L 125 140 L 75 140 Z" fill="#2E7BA3"/><line x1="70" y1="120" x2="50" y2="160" stroke="#2E7BA3" stroke-width="3"/><line x1="130" y1="120" x2="150" y2="160" stroke="#2E7BA3" stroke-width="3"/><circle cx="90" cy="80" r="3" fill="white"/><circle cx="110" cy="80" r="3" fill="white"/><path d="M 95 90 Q 100 95 105 90" stroke="white" stroke-width="1.5" fill="none"/></svg>'
  },
  'practice-differentiation': {
    title: 'ia_practice_differentiation_title',
    desc: 'ia_practice_differentiation_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="45" y="55" width="30" height="80" fill="#FF6B6B" rx="4"/><rect x="85" y="45" width="30" height="90" fill="#3B8AC5" rx="4"/><rect x="125" y="65" width="30" height="70" fill="#2D6A4F" rx="4"/><line x1="40" y1="145" x2="160" y2="145" stroke="#2E7BA3" stroke-width="2"/><circle cx="60" cy="160" r="5" fill="#FF6B6B"/><circle cx="100" cy="160" r="5" fill="#3B8AC5"/><circle cx="140" cy="160" r="5" fill="#2D6A4F"/></svg>'
  },
  'practice-summarization': {
    title: 'ia_practice_summarization_title',
    desc: 'ia_practice_summarization_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="50" y="50" width="100" height="100" fill="#D4E4F0" rx="6" stroke="#2E7BA3" stroke-width="2"/><line x1="65" y1="70" x2="135" y2="70" stroke="#2E7BA3" stroke-width="2"/><line x1="65" y1="85" x2="120" y2="85" stroke="#2E7BA3" stroke-width="1.5" opacity="0.6"/><line x1="65" y1="100" x2="130" y2="100" stroke="#2E7BA3" stroke-width="1.5" opacity="0.6"/><line x1="65" y1="115" x2="110" y2="115" stroke="#2E7BA3" stroke-width="1.5" opacity="0.6"/><circle cx="140" cy="130" r="8" fill="#1B4F7C"/><text x="140" y="135" font-family="Arial" font-size="10" fill="white" text-anchor="middle" font-weight="bold">→</text></svg>'
  },
  'practice-example-generation': {
    title: 'ia_practice_examples_title',
    desc: 'ia_practice_examples_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="65" cy="75" r="18" fill="#2E7BA3"/><text x="65" y="82" font-family="Arial" font-size="14" fill="white" text-anchor="middle" font-weight="bold">Ex</text><g transform="translate(90, 60)"><rect width="40" height="30" fill="#3B8AC5" rx="3"/><line x1="5" y1="40" x2="35" y2="40" stroke="#2E7BA3" stroke-width="1"/><line x1="5" y1="50" x2="30" y2="50" stroke="#2E7BA3" stroke-width="1"/></g><path d="M 65 100 Q 100 115 135 105" stroke="#2E7BA3" stroke-width="2" fill="none"/></svg>'
  },
  'practice-study-planning': {
    title: 'ia_practice_study_planning_title',
    desc: 'ia_practice_study_planning_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="45" y="55" width="110" height="95" fill="white" stroke="#2E7BA3" stroke-width="2" rx="6"/><rect x="55" y="65" width="90" height="12" fill="#2E7BA3" rx="2"/><line x1="55" y1="85" x2="145" y2="85" stroke="#D4E4F0" stroke-width="1.5"/><line x1="55" y1="100" x2="140" y2="100" stroke="#D4E4F0" stroke-width="1.5"/><line x1="55" y1="115" x2="135" y2="115" stroke="#D4E4F0" stroke-width="1.5"/><line x1="55" y1="130" x2="125" y2="130" stroke="#D4E4F0" stroke-width="1.5"/></svg>'
  },
  'practice-difficulty-detection': {
    title: 'ia_practice_detection_title',
    desc: 'ia_practice_detection_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="45" fill="none" stroke="#2E7BA3" stroke-width="2"/><path d="M 80 80 L 100 100 L 120 70" stroke="#FF6B6B" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="#2E7BA3"/><text x="100" y="155" font-family="Arial" font-size="12" fill="#2E7BA3" text-anchor="middle" font-weight="bold">Détection</text></svg>'
  },
  'practice-collaborative-learning': {
    title: 'ia_practice_collaborative_title',
    desc: 'ia_practice_collaborative_desc',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="70" cy="70" r="15" fill="#2E7BA3"/><circle cx="130" cy="70" r="15" fill="#2E7BA3"/><circle cx="100" cy="130" r="15" fill="#3B8AC5"/><path d="M 75 85 L 95 115" stroke="#2E7BA3" stroke-width="2"/><path d="M 125 85 L 105 115" stroke="#2E7BA3" stroke-width="2"/><path d="M 70 110 L 130 110" stroke="#2E7BA3" stroke-width="2" opacity="0.5"/></svg>'
  }
};

// SECTION 2: AI TOOLS FOR ACADEMIC SUCCESS
const iaToolsData = {
  'ia-chatgpt': {
    title: 'ia_chatgpt_title',
    desc: 'ia_chatgpt_desc',
    price: 'Gratuit / 20€/mois',
    website: 'https://www.chatgpt.com',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="60" fill="white" stroke="#10A37F" stroke-width="2"/><path d="M 75 85 Q 85 95 75 105" stroke="#10A37F" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M 100 75 L 110 100 L 100 125 L 90 100 Z" fill="#10A37F" opacity="0.3"/><path d="M 125 85 Q 115 95 125 105" stroke="#10A37F" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>'
  },
  'ia-claude': {
    title: 'ia_claude_title',
    desc: 'ia_claude_desc',
    price: 'Gratuit / 20€/mois',
    website: 'https://claude.ai',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="60" fill="#9D4EDD"/><rect x="75" y="75" width="50" height="50" fill="white" opacity="0.85" rx="4"/><line x1="85" y1="90" x2="115" y2="90" stroke="#9D4EDD" stroke-width="2"/><line x1="85" y1="105" x2="115" y2="105" stroke="#9D4EDD" stroke-width="1.5" opacity="0.6"/><line x1="85" y1="115" x2="105" y2="115" stroke="#9D4EDD" stroke-width="1.5" opacity="0.6"/></svg>'
  },
  'ia-perplexity': {
    title: 'ia_perplexity_title',
    desc: 'ia_perplexity_desc',
    price: 'Gratuit / 20€/mois',
    website: 'https://www.perplexity.ai',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="55" fill="white" stroke="#0066FF" stroke-width="2"/><path d="M 85 85 L 100 70 L 115 85" stroke="#0066FF" stroke-width="2.5" fill="none" stroke-linejoin="round"/><path d="M 85 115 L 100 130 L 115 115" stroke="#0066FF" stroke-width="2.5" fill="none" stroke-linejoin="round"/><circle cx="100" cy="100" r="8" fill="#0066FF"/></svg>'
  },
  'ia-grammarly': {
    title: 'ia_grammarly_title',
    desc: 'ia_grammarly_desc',
    price: 'Gratuit / 12€/mois',
    website: 'https://www.grammarly.com',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="45" y="55" width="110" height="95" fill="#15C784" rx="6"/><text x="100" y="75" font-family="Arial" font-size="18" fill="white" text-anchor="middle" font-weight="bold">✓</text><line x1="60" y1="95" x2="140" y2="95" stroke="white" stroke-width="1.5"/><line x1="60" y1="110" x2="140" y2="110" stroke="white" stroke-width="1.5"/><line x1="60" y1="125" x2="130" y2="125" stroke="white" stroke-width="1.5"/></svg>'
  },
  'ia-quillbot': {
    title: 'ia_quillbot_title',
    desc: 'ia_quillbot_desc',
    price: 'Gratuit / 10€/mois',
    website: 'https://quillbot.com',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><path d="M 80 60 Q 90 50 100 60 Q 110 50 120 60" stroke="#A78BFA" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="50" y="70" width="100" height="75" fill="#A78BFA" opacity="0.2" rx="4"/><line x1="65" y1="90" x2="135" y2="90" stroke="#A78BFA" stroke-width="1.5"/><line x1="65" y1="105" x2="130" y2="105" stroke="#A78BFA" stroke-width="1.5"/><line x1="65" y1="120" x2="125" y2="120" stroke="#A78BFA" stroke-width="1.5"/></svg>'
  },
  'ia-copilot': {
    title: 'ia_copilot_title',
    desc: 'ia_copilot_desc',
    price: 'Gratuit / 20€/mois',
    website: 'https://copilot.microsoft.com',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="55" fill="#0078D4"/><circle cx="80" cy="85" r="10" fill="white"/><circle cx="120" cy="85" r="10" fill="white"/><circle cx="100" cy="120" r="10" fill="white"/><line x1="80" y1="85" x2="100" y2="120" stroke="white" stroke-width="1.5" opacity="0.5"/><line x1="120" y1="85" x2="100" y2="120" stroke="white" stroke-width="1.5" opacity="0.5"/></svg>'
  },
  'ia-gamma': {
    title: 'ia_gamma_title',
    desc: 'ia_gamma_desc',
    price: 'Gratuit / 10€/mois',
    website: 'https://gamma.app',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="50" y="80" width="100" height="60" fill="white" stroke="#6366F1" stroke-width="2" rx="4"/><rect x="60" y="90" width="25" height="40" fill="#6366F1" rx="2"/><rect x="95" y="85" width="40" height="45" fill="#6366F1" rx="2"/><circle cx="85" cy="130" r="4" fill="#6366F1"/><circle cx="110" cy="135" r="4" fill="#6366F1"/><circle cx="130" cy="125" r="4" fill="#6366F1"/></svg>'
  },
  'ia-midjourney': {
    title: 'ia_midjourney_title',
    desc: 'ia_midjourney_desc',
    price: '8€-30€/mois',
    website: 'https://www.midjourney.com',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><defs><linearGradient id="mjGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:1" /><stop offset="100%" style="stop-color:#EC4899;stop-opacity:1" /></linearGradient></defs><circle cx="100" cy="100" r="55" fill="url(#mjGrad)"/><text x="100" y="110" font-family="Arial" font-size="28" fill="white" text-anchor="middle" font-weight="bold">🎨</text></svg>'
  },
  'ia-tutoring': {
    title: 'ia_tutoring_title',
    desc: 'ia_tutoring_desc',
    price: 'Gratuit / 15€/mois',
    website: 'https://www.tutorly.ai',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="75" cy="75" r="18" fill="#2D6A4F"/><path d="M 125 75 L 125 95 L 145 85 Z" fill="#2D6A4F"/><rect x="50" y="110" width="100" height="50" fill="#D1E8D8" rx="4"/><line x1="65" y1="125" x2="135" y2="125" stroke="#2D6A4F" stroke-width="1.5"/><line x1="65" y1="140" x2="135" y2="140" stroke="#2D6A4F" stroke-width="1.5"/></svg>'
  },
  'ia-consensus': {
    title: 'ia_consensus_title',
    desc: 'ia_consensus_desc',
    price: 'Gratuit / 10€/mois',
    website: 'https://consensus.app',
    icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="55" y="60" width="90" height="80" fill="white" stroke="#0066CC" stroke-width="2" rx="6"/><rect x="65" y="70" width="25" height="25" fill="#0066CC" rx="2"/><rect x="100" y="70" width="25" height="25" fill="#FF6B6B" rx="2"/><line x1="65" y1="105" x2="125" y2="105" stroke="#0066CC" stroke-width="1.5"/><line x1="65" y1="120" x2="125" y2="120" stroke="#0066CC" stroke-width="1.5"/></svg>'
  }
};

// Display AI tool content
function displayIAToolContent(toolId, contentDiv) {
  const toolData = iaToolsData[toolId];
  if (!toolData) return;
  
  const titleKey = toolData.title;
  const descKey = toolData.desc;
  const price = toolData.price || 'Contact';
  const website = toolData.website || '#';
  
  // Generate accessibility score badge if function exists
  let scoreBadgeHTML = '';
  if (typeof createScoreBadge !== 'undefined') {
    scoreBadgeHTML = createScoreBadge(toolId);
  }
  
  // Generate Atypie Friendly label if applicable
  let atypieLabelHTML = '';
  if (toolData.atypieLabel) {
    atypieLabelHTML = '<a href="atypie-friendly.html" class="atypie-label" title="Atypie Friendly"><img src="atypie-logo.png" alt="Atypie Friendly" width="34" height="34"></a>';
  }

  const html = `
    <div class="advice-item active">
      <div class="advice-illustration">
        ${atypieLabelHTML}
        ${toolData.icon}
      </div>
      <div class="advice-text">
        <h3 data-i18n="${titleKey}"></h3>
        <p data-i18n="${descKey}"></p>
      </div>
      <div class="app-actions">
        ${scoreBadgeHTML}
      </div>
      <div class="app-footer">
        <div class="app-meta">
          <span class="app-price">💳 ${price}</span>
        </div>
        <a href="${website}" target="_blank" class="app-cta-btn" rel="noopener noreferrer">
          Découvrir &rarr;
        </a>
      </div>
    </div>
  `;
  
  contentDiv.innerHTML = html;
  
  // Re-initialize i18n for newly added elements
  if (typeof changeLanguage !== 'undefined') {
    changeLanguage(currentLanguage);
  }
}

// Display practice content
function displayPracticeContent(practiceId, contentDiv) {
  const practice = aiPractices[practiceId];
  if (!practice) return;
  
  const titleKey = practice.title;
  const descKey = practice.desc;
  
  // Generate accessibility score badge if function exists
  let scoreBadgeHTML = '';
  if (typeof createScoreBadge !== 'undefined') {
    scoreBadgeHTML = createScoreBadge(practiceId);
  }
  
  const html = `
    <div class="advice-item active">
      <div class="advice-illustration">
        ${practice.icon}
      </div>
      <div class="advice-text">
        <h3 data-i18n="${titleKey}"></h3>
        <p data-i18n="${descKey}"></p>
      </div>
      <div class="app-actions">
        ${scoreBadgeHTML}
      </div>
    </div>
  `;
  
  contentDiv.innerHTML = html;
  
  // Re-initialize i18n for newly added elements
  if (typeof changeLanguage !== 'undefined') {
    changeLanguage(currentLanguage);
  }
}

// Select advice for practices
function selectAdviceIA(itemId, button, isToolSection = true) {
  const container = button.closest(".advice-container");
  if (!container) return;
  
  container.querySelectorAll(".advice-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  button.classList.add("active");
  
  const contentDiv = container.querySelector(".advice-content");
  if (isToolSection) {
    displayIAToolContent(itemId, contentDiv);
  } else {
    displayPracticeContent(itemId, contentDiv);
  }
}

// Initialize content on page load
function initializeIAContent() {
  // Initialize practices section
  const practicesContent = document.getElementById('practices-content');
  if (practicesContent) {
    displayPracticeContent('practice-content-generation', practicesContent);
  }
  
  // Initialize tools section
  const toolsContent = document.getElementById('tools-content');
  if (toolsContent) {
    displayIAToolContent('ia-chatgpt', toolsContent);
  }
}

// Listen for page load
document.addEventListener('DOMContentLoaded', initializeIAContent);
