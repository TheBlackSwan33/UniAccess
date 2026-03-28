/* ════════════════════════════════════════════════
   UDL PROFILES - Exemples d'apports par profil
════════════════════════════════════════════════ */

const udlProfiles = {
  tsa: {
    name: "TSA (Autisme)",
    representation: {
      benefits: [
        "Structure claire et prévisible",
        "Texte avant vidéo (contrôle)",
        "Vocabulaire littéral, sans idiomes",
        "Options de sensibilité sensorielle",
        "Transcriptions complètes",
        "Exemples concrets et détaillés"
      ]
    },
    engagement: {
      benefits: [
        "Itinéraires clairs immuables",
        "Communications async préférées",
        "Choix de format de participation",
        "Délais flexibles mais prévisibles",
        "Environnement sans surprises",
        "Modéles d'attentes explicites"
      ]
    },
    expression: {
      benefits: [
        "Formulaires structurés",
        "Temps illimité pour réfléchir",
        "Réponses écrites acceptées",
        "Démonstration par projet",
        "Évaluation sans révélation d'identité",
        "Critères d'évaluation détaillés"
      ]
    },
    example_title: "Exemple: Cours de biologie",
    example_desc: "Contenu offert en : texte + diagrammes annotés + vidéos avec sous-titres complets. Éléments interactifs cliquables numéro à numéro. Glossaire de termes scientifiques. Évaluation possible par portfolio de dessins annotés OU présentation écrite structurée. Délai de remise flexible avec rappels clairs."
  },
  
  tdah: {
    name: "TDAH",
    representation: {
      benefits: [
        "Contenu fragmenté et modérateur",
        "Vidéos courtes + démonstrations visuelles",
        "Éléments clés surlignés et isolés",
        "Transcriptions pour concentration",
        "Animations et mouvements visuels",
        "Résumés via infographies"
      ]
    },
    engagement: {
      benefits: [
        "Choix fréquent d'activités",
        "Gamification et récompenses",
        "Relevance immédiate au quotidien",
        "Pauses régulières encouragées",
        "Rappels visuels et sonores",
        "Autonomie dans l'ordre des tâches"
      ]
    },
    expression: {
      benefits: [
        "Examens courts et fréquents",
        "Réponses par discussion orale",
        "Démonstration créative acceptée",
        "Mouvements pendant l'examen",
        "Délais fragmentés (mini-tâches)",
        "Feedback immédiat et détaillé"
      ]
    },
    example_title: "Exemple: Cours de littérature",
    example_desc: "Au lieu d'un long essai, proposer : analyse courte (500 mots max) OU présentation vidéo (5 min) OU débat en groupe OU création artistique inspirée du texte. Lectures divisées en chapitres courts avec activités interactives. Vidéos de résumés clés. Disponibilité de pauses régulières. Examens : questions ouvertes, pas de dissertation longue. Notification de date limite 1 semaine à l'avance + rappel 2 jours avant."
  },
  
  dyslexia: {
    name: "Dyslexie",
    representation: {
      benefits: [
        "Polices dyslexia-friendly (ex: OpenDyslexic)",
        "Contenu en audio + texte + visuel",
        "Espacement large entre lignes",
        "Vidéos avec sous-titres",
        "Schémas et mind maps explicites",
        "Énoncés courts et simples"
      ]
    },
    engagement: {
      benefits: [
        "Lectures facultatives",
        "Audiobooks autorisés",
        "Discussions orales valorisées",
        "Autonomie dans formats d'apprentissage",
        "Utilisation d'outils tech encouragée",
        "Confiance en l'expression orale"
      ]
    },
    expression: {
      benefits: [
        "Examen oral possible",
        "Correcteur orthographique autorisé",
        "Présentation orale au lieu de rapport écrit",
        "Temps supplémentaire accepté (50-100%)",
        "Projet collaboratif avec spécialisation",
        "Démonstration verbale valorisée"
      ]
    },
    example_title: "Exemple: Cours d'histoire",
    example_desc: "Contenu : audiobooks + vidéos documentaires + timeline visuelle (infographie). Polices : OpenDyslexic ou Arial (sans-serif). Évaluation : présentation orale du projet personnel OU débat en classe OU création d'une affiche annotée. Examen : QCM avec support de notes, temps x1.5, police adjustée. Pas de dissertation longue exigée, sauf si choix de l'étudiant avec soutien technologique."
  },
  
  dyscalculia: {
    name: "Dyscalculie",
    representation: {
      benefits: [
        "Représentations visuelles des nombres",
        "Diagrammes et graphiques colorés",
        "Concepts mathématiques en contexte",
        "Analogies du monde réel",
        "Manipulatifs visuels interactifs",
        "Explications étape par étape"
      ]
    },
    engagement: {
      benefits: [
        "Choix de contextes applicatifs",
        "Outils de calcul autorisés",
        "Erreurs de calcul ≠ incompréhension",
        "Focus sur concept pas vitesse",
        "Collaboration peer-tutoring",
        "Confiance en conceptualisation"
      ]
    },
    expression: {
      benefits: [
        "Explications conceptuelles valorisées",
        "Calculatrice et outils autorisés",
        "Démonstration de processus exempte de calcul",
        "Questions conceptuelles pas calcul pur",
        "Portfolios montrant progression",
        "Évaluation du raisonnement pas du résultat"
      ]
    },
    example_title: "Exemple: Cours de statistiques",
    example_desc: "Contenu : graphiques colorés + visualisations interactives (Tableau, Power BI) + explications en contexte réel (sport, inflation, etc.). Calculatrice et Excel obligatoires. Examen : questions du type \"Pourquoi ce graphique est trompeur?\" et \"Comment interpréteriez-vous...?\". Pas de calculs mentaux rapides. Projets acceptant les graphiques comme démonstration. Portfolio montrant compréhension conceptuelle avant automaticité."
  }
};

// Generate UDL SVG diagram with profile-specific benefits
function generateUDLSVG(profileKey = 'tsa') {
  const profile = udlProfiles[profileKey];
  if (!profile) return '';
  
  // Function to generate benefit text lines (limited to 5 benefits)
  const generateBenefitLines = (benefits, startX, startY, lineHeight = 20) => {
    return benefits.slice(0, 5).map((benefit, index) => {
      const y = startY + (index * lineHeight);
      return `<text x="${startX}" y="${y}" font-family="Arial" font-size="11" fill="#333333">• ${benefit}</text>`;
    }).join('\n              ');
  };
  
  const svg = `
    <svg class="udl-diagram" viewBox="0 0 1200 700" xmlns="http://www.w3.org/2000/svg">
      <!-- Title -->
      <text x="600" y="40" font-family="Arial" font-size="32" fill="#1B4F7C" text-anchor="middle" font-weight="bold" data-i18n="udl_title">Conception Universelle pour l'Apprentissage</text>
      
      <!-- Central Goal - Top -->
      <rect x="400" y="70" width="400" height="70" fill="#1B4F7C" rx="8"/>
      <text x="600" y="100" font-family="Arial" font-size="18" fill="white" text-anchor="middle" font-weight="bold">Objectif : Engager tous les apprenants</text>
      <text x="600" y="125" font-family="Arial" font-size="16" fill="#D4E4F0" text-anchor="middle">dès la conception du cours</text>

      <!-- Three Main Principles -->
      <g>
        <!-- COLUMN 1: REPRESENTATION -->
        <rect x="50" y="180" width="320" height="480" fill="#EBF3F8" rx="8" stroke="#2E7BA3" stroke-width="2"/>
        
        <!-- Header 1 -->
        <rect x="50" y="180" width="320" height="60" fill="#2E7BA3" rx="8"/>
        <text x="210" y="210" font-family="Arial" font-size="20" fill="white" text-anchor="middle" font-weight="bold" data-i18n="udl_representation">Représentation</text>
        <text x="210" y="230" font-family="Arial" font-size="16" fill="#D4E4F0" text-anchor="middle" data-i18n="udl_repr_subtitle">(Quoi)</text>

        <!-- Content 1 -->
        <text x="65" y="270" font-family="Arial" font-size="14" fill="#1B4F7C" font-weight="bold" data-i18n="udl_repr_key">Diverses façons de présenter</text>
        <text x="65" y="290" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_repr_item1">✓ Textes + images + vidéos</text>
        <text x="65" y="310" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_repr_item2">✓ Transcriptions et sous-titres</text>
        <text x="65" y="330" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_repr_item3">✓ Structure claire et organisée</text>
        <text x="65" y="350" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_repr_item4">✓ Vocabulaire accessible</text>
        <text x="65" y="370" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_repr_item5">✓ Concepts clés en évidence</text>
        <text x="65" y="390" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_repr_item6">✓ Multilingues ou traductibles</text>

        <!-- Benefits -->
        <rect x="65" y="420" width="290" height="220" fill="white" rx="6" stroke="#D4E4F0" stroke-width="1" opacity="0.8"/>
        <text x="75" y="445" font-family="Arial" font-size="12" fill="#1B4F7C" font-weight="bold" data-i18n="udl_repr_benefits">Bénéfices pour ${profile.name} :</text>
        ${generateBenefitLines(profile.representation.benefits, 75, 465)}
      </g>

      <!-- Arrow down from top -->
      <path d="M 600 140 L 600 170" stroke="#A8CADC" stroke-width="2" marker-end="url(#arrowhead-udl)"/>

      <g>
        <!-- COLUMN 2: ENGAGEMENT -->
        <rect x="440" y="180" width="320" height="480" fill="#EBF3F8" rx="8" stroke="#3B8AC5" stroke-width="2"/>
        
        <!-- Header 2 -->
        <rect x="440" y="180" width="320" height="60" fill="#3B8AC5" rx="8"/>
        <text x="600" y="210" font-family="Arial" font-size="20" fill="white" text-anchor="middle" font-weight="bold" data-i18n="udl_engagement">Engagement</text>
        <text x="600" y="230" font-family="Arial" font-size="16" fill="#D4E4F0" text-anchor="middle" data-i18n="udl_engage_subtitle">(Pourquoi)</text>

        <!-- Content 2 -->
        <text x="455" y="270" font-family="Arial" font-size="14" fill="#1B4F7C" font-weight="bold" data-i18n="udl_engage_key">Choix et motivation variés</text>
        <text x="455" y="290" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_engage_item1">✓ Choix de sujets et formats</text>
        <text x="455" y="310" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_engage_item2">✓ Relevance au contexte réel</text>
        <text x="455" y="330" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_engage_item3">✓ Autonomie et contrôle</text>
        <text x="455" y="350" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_engage_item4">✓ Collaboration et communauté</text>
        <text x="455" y="370" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_engage_item5">✓ Rétroaction encourageante</text>
        <text x="455" y="390" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_engage_item6">✓ Défi adapté au niveau</text>

        <!-- Benefits -->
        <rect x="455" y="420" width="290" height="220" fill="white" rx="6" stroke="#D4E4F0" stroke-width="1" opacity="0.8"/>
        <text x="465" y="445" font-family="Arial" font-size="12" fill="#1B4F7C" font-weight="bold" data-i18n="udl_engage_benefits">Bénéfices pour ${profile.name} :</text>
        ${generateBenefitLines(profile.engagement.benefits, 465, 465)}
      </g>

      <g>
        <!-- COLUMN 3: ACTION & EXPRESSION -->
        <rect x="830" y="180" width="320" height="480" fill="#EBF3F8" rx="8" stroke="#2D6A4F" stroke-width="2"/>
        
        <!-- Header 3 -->
        <rect x="830" y="180" width="320" height="60" fill="#2D6A4F" rx="8"/>
        <text x="990" y="210" font-family="Arial" font-size="20" fill="white" text-anchor="middle" font-weight="bold" data-i18n="udl_expression">Expression</text>
        <text x="990" y="230" font-family="Arial" font-size="16" fill="#FFEAA7" text-anchor="middle" data-i18n="udl_expr_subtitle">(Comment)</text>

        <!-- Content 3 -->
        <text x="845" y="270" font-family="Arial" font-size="14" fill="#1B4F7C" font-weight="bold" data-i18n="udl_expr_key">Multiples façons de montrer</text>
        <text x="845" y="290" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_expr_item1">✓ Examens : écrit, oral, pratique</text>
        <text x="845" y="310" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_expr_item2">✓ Portfolios et projets</text>
        <text x="845" y="330" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_expr_item3">✓ Présentations variées</text>
        <text x="845" y="350" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_expr_item4">✓ Technologie d'assistance</text>
        <text x="845" y="370" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_expr_item5">✓ Temps & délais flexibles</text>
        <text x="845" y="390" font-family="Arial" font-size="12" fill="#2E7BA3" data-i18n="udl_expr_item6">✓ Scaffolding et guides</text>

        <!-- Benefits -->
        <rect x="845" y="420" width="290" height="220" fill="white" rx="6" stroke="#D4E4F0" stroke-width="1" opacity="0.8"/>
        <text x="855" y="445" font-family="Arial" font-size="12" fill="#1B4F7C" font-weight="bold" data-i18n="udl_expr_benefits">Bénéfices pour ${profile.name} :</text>
        ${generateBenefitLines(profile.expression.benefits, 855, 465)}
      </g>

      <!-- Arrows -->
      <defs>
        <marker id="arrowhead-udl" markerWidth="8" markerHeight="8" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 8 2.5, 0 5" fill="#A8CADC" />
        </marker>
      </defs>

      <!-- Bottom Result -->
      <rect x="350" y="680" width="500" height="0" fill="#1B4F7C" rx="6"/>
      <text x="600" y="695" font-family="Arial" font-size="16" fill="#1B4F7C" text-anchor="middle" font-weight="bold" data-i18n="udl_result">RÉSULTAT : Accès égal, Apprentissage significatif, Participation pleine</text>
    </svg>
  `;
  
  return svg;
}

// Display UDL content for a profile
function displayUDLProfileContent(profileKey = 'tsa') {
  const profile = udlProfiles[profileKey];
  if (!profile) return;
  
  // Update SVG diagram with profile-specific benefits
  const diagramContainer = document.getElementById('udl-diagram-container');
  if (diagramContainer) {
    diagramContainer.innerHTML = generateUDLSVG(profileKey);
  }
  
  // Update profile example
  const exampleDiv = document.getElementById('udl-profile-example');
  if (exampleDiv) {
    const html = `
      <div class="udl-profile-example">
        <h3 data-i18n="udl_example_title">${profile.example_title || 'Exemple'}</h3>
        <p>${profile.example_desc}</p>
      </div>
    `;
    exampleDiv.innerHTML = html;
  }
}

// Initialize UDL profile selector
function initializeUDLProfiles() {
  const profileButtons = document.querySelectorAll('.profile-btn');
  const container = document.getElementById('udl-diagram-container');
  
  if (!profileButtons.length || !container) return;
  
  // Set initial diagram for TSA
  displayUDLProfileContent('tsa');
  
  // Add event listeners
  profileButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      profileButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      const profileKey = this.getAttribute('data-profile');
      displayUDLProfileContent(profileKey);
      
      // Re-apply i18n to newly added content
      if (typeof changeLanguage !== 'undefined') {
        changeLanguage(currentLanguage);
      }
    });
  });
}

// Listen for page load
document.addEventListener('DOMContentLoaded', initializeUDLProfiles);
