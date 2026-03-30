/* ════════════════════════════════════════════════
   CIF PROFILES - Dynamic Model Data
════════════════════════════════════════════════ */

const cifProfiles = {
  tsa: {
    health: "Troubles sensoriels et sociaux",
    functions: "Traitement sensoriel atypique",
    activities: "Communication et interaction",
    participation: "Intégration à des groupes sociaux",
    deficiencies: "Hypersensibilité aux bruits et lumières",
    activityLimits: "Difficultés lors d'exposer ses idées",
    participationLimits: "Isolement lors de repas en groupe",
    environmental: [
      "✓ Environnement calme et prévisible",
      "✓ Communications écrites préférées",
      "✓ Pause-sensorielles autorisées"
    ],
    personal: [
      "✓ Pensée logique structurée",
      "✓ Intérêts profonds et soutenus",
      "✓ Attention aux détails remarquable"
    ],
    explanation: "Pour un étudiant TSA, la CIF ne vise pas à \"guérir\" l'autisme mais à créer un environnement où le fonctionnement unique est reconnu comme force."
  },
  tdah: {
    health: "Trouble du déficit de l'attention",
    functions: "Attention et contrôle exécutif",
    activities: "Concentration et organisation",
    participation: "Suivi des délais et des projets",
    deficiencies: "Difficulté à maintenir l'attention prolongée",
    activityLimits: "Problèmes d'organisation et de planification",
    participationLimits: "Perte de délais académiques importants",
    environmental: [
      "✓ Pauses fréquentes encouragées",
      "✓ Rappels et notifications activées",
      "✓ Espaces de travail adaptés (moins de distractions)"
    ],
    personal: [
      "✓ Créativité et pensée flexible",
      "✓ Capacité à résoudre rapidement",
      "✓ Très engagé dans les domaines d'intérêt"
    ],
    explanation: "Un étudiant TDAH n'a pas besoin d'améliorer son attention de manière générale, mais d'accommodations structurelles qui libèrent son potentiel."
  },
  dyslexia: {
    health: "Difficulté spécifique du langage écrit",
    functions: "Décodage et traitement lexical",
    activities: "Lecture et écriture académiques",
    participation: "Participation aux travaux textuels",
    deficiencies: "Vitesse de lecture ralentie",
    activityLimits: "Lenteur lors des examens écrit traditionnels",
    participationLimits: "Sentiment d'exclusion lors de travaux à l'écrit",
    environmental: [
      "✓ Textes en Dyslexie-friendly (police spéciale)",
      "✓ Temps additionnel aux examens",
      "✓ Utilisation de lecteurs d'écran autorisée"
    ],
    personal: [
      "✓ Compréhension orale excellente",
      "✓ Vision globale et spatiale développée",
      "✓ Force en expression orale et débats"
    ],
    explanation: "La dyslexie n'est pas un manque d'intelligence mais une différence de traitement. Les accommodations technologiques transforment les obstacles en accès."
  },
  dyscalculia: {
    health: "Difficulté spécifique du calcul",
    functions: "Traitement numérique et spatial",
    activities: "Calculs et résolution de problèmes mathématiques",
    participation: "Cours de mathématiques et statistiques",
    deficiencies: "Difficultés avec les faits numériques de base",
    activityLimits: "Lenteur en calcul mental et en résolution",
    participationLimits: "Anxiété lors des cours de mathématiques",
    environmental: [
      "✓ Utilisation de calculatrices et outils numériques",
      "✓ Représentations visuelles des concepts",
      "✓ Accompagnement pédagogique spécialisé"
    ],
    personal: [
      "✓ Force en raisonnement conceptuel",
      "✓ Excellente compréhension du langage mathématique",
      "✓ Approche créative de la résolution de problèmes"
    ],
    explanation: "La dyscalculie n'empêche pas de réussir en mathématiques, mais nécessite des outils et méthodes adaptés au fonctionnement unique."
  }
};

// Function to generate dynamic CIF diagram
function generateCIFDiagram(profileKey = 'tsa') {
  const profile = cifProfiles[profileKey];
  
  const svg = `
    <svg class="cif-diagram" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
      <!-- Health Problem (Top - Dark Blue) -->
      <rect x="350" y="20" width="500" height="80" fill="#1B4F7C" rx="6" class="cif-box cif-health-box"/>
      <text x="600" y="50" class="cif-text-main" text-anchor="middle" font-weight="600" fill="white">${profile.health}</text>
      
      <!-- Arrow down -->
      <path d="M 600 100 L 600 135" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      
      <!-- Three main horizontal components -->
      <g>
        <!-- Left: Functions (Blue) -->
        <rect x="80" y="135" width="280" height="100" fill="#2E7BA3" rx="6" class="cif-box"/>
        <text x="220" y="175" class="cif-text-main" text-anchor="middle" font-weight="600" fill="white">Fonctions organiques</text>
        <text x="220" y="205" class="cif-text-small" text-anchor="middle" fill="white">${profile.functions}</text>
        
        <!-- Center: Activities (Medium Blue) -->
        <rect x="460" y="135" width="280" height="100" fill="#3B8AC5" rx="6" class="cif-box"/>
        <text x="600" y="175" class="cif-text-main" text-anchor="middle" font-weight="600" fill="white">Activités</text>
        <text x="600" y="205" class="cif-text-small" text-anchor="middle" fill="white">${profile.activities}</text>
        
        <!-- Right: Participation (Blue) -->
        <rect x="840" y="135" width="280" height="100" fill="#2E7BA3" rx="6" class="cif-box"/>
        <text x="980" y="175" class="cif-text-main" text-anchor="middle" font-weight="600" fill="white">Participation</text>
        <text x="980" y="205" class="cif-text-small" text-anchor="middle" fill="white">${profile.participation}</text>
      </g>
      
      <!-- Connecting arrows from health -->
      <path d="M 420 100 L 220 135" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      <path d="M 600 100 L 600 135" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      <path d="M 780 100 L 980 135" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      
      <!-- Bidirectional arrows between components -->
      <path d="M 360 185 L 460 185" stroke="#A8CADC" stroke-width="1" marker-end="url(#arrowhead-thin)"/>
      <path d="M 460 180 L 360 180" stroke="#A8CADC" stroke-width="1" marker-end="url(#arrowhead-thin)"/>
      
      <path d="M 740 185 L 840 185" stroke="#A8CADC" stroke-width="1" marker-end="url(#arrowhead-thin)"/>
      <path d="M 840 180 L 740 180" stroke="#A8CADC" stroke-width="1" marker-end="url(#arrowhead-thin)"/>
      
      <!-- Three deficiency/limitation boxes -->
      <g>
        <!-- Deficiencies (Light Blue) -->
        <rect x="80" y="295" width="280" height="90" fill="#D4E4F0" rx="6" class="cif-box"/>
        <text x="220" y="335" class="cif-text-main" text-anchor="middle" font-weight="600" fill="#1B4F7C">Déficiences</text>
        <text x="220" y="360" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.deficiencies}</text>
        
        <!-- Activity Limitations (Light Blue) -->
        <rect x="460" y="295" width="280" height="90" fill="#D4E4F0" rx="6" class="cif-box"/>
        <text x="600" y="320" class="cif-text-main" text-anchor="middle" font-weight="600" fill="#1B4F7C">Limitations d'activité</text>
        <text x="600" y="350" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.activityLimits}</text>
        
        <!-- Participation Limitations (Light Blue) -->
        <rect x="840" y="295" width="280" height="90" fill="#D4E4F0" rx="6" class="cif-box"/>
        <text x="980" y="320" class="cif-text-main" text-anchor="middle" font-weight="600" fill="#1B4F7C">Limitations de participation</text>
        <text x="980" y="350" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.participationLimits}</text>
      </g>
      
      <!-- Arrows from main boxes to deficiencies -->
      <path d="M 220 235 L 220 295" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      <path d="M 600 235 L 600 295" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      <path d="M 980 235 L 980 295" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      
      <!-- Arrow down from middle section -->
      <path d="M 600 385 L 600 420" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      
      <!-- Two factor boxes at bottom -->
      <g>
        <!-- Environmental Factors (Very Light Blue) -->
        <rect x="100" y="420" width="400" height="110" fill="#EBF3F8" rx="6" class="cif-box"/>
        <text x="300" y="450" class="cif-text-main" text-anchor="middle" font-weight="600" fill="#1B4F7C">Facteurs environnementaux</text>
        <text x="300" y="475" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.environmental[0]}</text>
        <text x="300" y="495" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.environmental[1]}</text>
        <text x="300" y="515" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.environmental[2]}</text>
        
        <!-- Personal Factors (Very Light Blue) -->
        <rect x="700" y="420" width="400" height="110" fill="#EBF3F8" rx="6" class="cif-box"/>
        <text x="900" y="450" class="cif-text-main" text-anchor="middle" font-weight="600" fill="#1B4F7C">Facteurs personnels</text>
        <text x="900" y="475" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.personal[0]}</text>
        <text x="900" y="495" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.personal[1]}</text>
        <text x="900" y="515" class="cif-text-small" text-anchor="middle" fill="#2E7BA3">${profile.personal[2]}</text>
      </g>
      
      <!-- Upward arrows from factors (subtle) -->
      <path d="M 300 420 L 220 385" stroke="#A8CADC" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead-light)"/>
      <path d="M 900 420 L 980 385" stroke="#A8CADC" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead-light)"/>
      
      <!-- Arrow down to result -->
      <path d="M 600 530 L 600 565" stroke="#5B9CC4" stroke-width="1.5" marker-end="url(#arrowhead-light)"/>
      
      <!-- Final Positive Result -->
      <rect x="280" y="565" width="640" height="100" fill="#1B4F7C" rx="6" class="cif-box"/>
      <text x="600" y="600" class="cif-text-main" text-anchor="middle" font-weight="600" fill="white" font-size="18">RÉSULTAT POSITIF</text>
      <text x="600" y="630" class="cif-text-small" text-anchor="middle" fill="white">✓ Réussite académique     •     ✓ Meilleure participation     •     ✓ Qualité de vie améliorée</text>
      
      <!-- Arrow markers -->
      <defs>
        <marker id="arrowhead-light" markerWidth="8" markerHeight="8" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 8 2.5, 0 5" fill="#5B9CC4" />
        </marker>
        <marker id="arrowhead-thin" markerWidth="6" markerHeight="6" refX="5" refY="2" orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="#A8CADC" />
        </marker>
      </defs>
    </svg>
  `;
  
  return svg;
}

// Initialize CIF diagram on page load
function initializeCIFDiagram() {
  const container = document.getElementById('cifDiagramContainer');
  const profileButtons = document.querySelectorAll('.profile-btn');
  
  if (!container || profileButtons.length === 0) return;
  
  // Generate initial diagram for TSA
  container.innerHTML = generateCIFDiagram('tsa');
  updateExplanation('tsa');
  
  // Add event listeners to profile buttons
  profileButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      profileButtons.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      
      // Update diagram
      const profileKey = this.getAttribute('data-profile');
      container.innerHTML = generateCIFDiagram(profileKey);
      updateExplanation(profileKey);
      changeLanguage(currentLanguage);
    });
  });
}

// Update explanation text
function updateExplanation(profileKey) {
  const explanationElement = document.getElementById('cifExplanation');
  if (explanationElement) {
    const profile = cifProfiles[profileKey];
    explanationElement.innerHTML = `<strong>Comment cela fonctionne:</strong> ${profile.explanation}`;
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeCIFDiagram);

// Also initialize if changing language
const originalChangeLanguage = window.changeLanguage;
window.changeLanguage = function(lang) {
  if (originalChangeLanguage) {
    originalChangeLanguage(lang);
  }
  // Re-translate any data attributes
  updateTranslations();
};

function updateTranslations() {
  const isFALC = document.body.classList.contains("falc-mode");
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    let text = null;
    if (isFALC && translations.falc && translations.falc[key]) {
      text = translations.falc[key];
    } else if (translations[currentLanguage] && translations[currentLanguage][key]) {
      text = translations[currentLanguage][key];
    }
    if (text) {
      el.textContent = text;
    }
  });
}
