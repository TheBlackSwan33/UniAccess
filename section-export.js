/* ════════════════════════════════════════════════
   SECTION EXPORT - Word & PDF Export
════════════════════════════════════════════════ */

(function() {

  // Get translated text for a key
  function t(key) {
    const isFALC = document.body.classList.contains("falc-mode");
    if (isFALC && translations.falc && translations.falc[key]) return translations.falc[key];
    if (translations[currentLanguage] && translations[currentLanguage][key]) return translations[currentLanguage][key];
    return key;
  }

  // Get accessibility score for a tool
  function getScore(toolId) {
    try {
      const stored = localStorage.getItem('toolAccessibilityScores');
      if (!stored) return null;
      const scores = JSON.parse(stored);
      if (scores[toolId] && scores[toolId].average > 0) {
        return scores[toolId].average.toFixed(1) + '/10';
      }
    } catch(e) {}
    return null;
  }

  // ─── Content builders per section type ───

  function buildCIFContent() {
    const profiles = ['tsa', 'tdah', 'dyslexia', 'dyscalculia'];
    const profileNames = {
      tsa: t('cif_profile_tsa'),
      tdah: t('cif_profile_tdah'),
      dyslexia: t('cif_profile_dyslexia'),
      dyscalculia: t('cif_profile_dyscalculia')
    };
    let html = '<h1>' + t('cif_title') + '</h1>';
    html += '<p><em>' + t('cif_subtitle') + '</em></p>';
    html += '<p>' + t('cif_intro') + '</p>';

    profiles.forEach(key => {
      if (typeof cifProfiles === 'undefined') return;
      const p = cifProfiles[key];
      if (!p) return;
      html += '<h2>' + profileNames[key] + '</h2>';
      html += '<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%">';
      html += '<tr><td><strong>Problème de santé</strong></td><td>' + p.health + '</td></tr>';
      html += '<tr><td><strong>Fonctions organiques</strong></td><td>' + p.functions + '</td></tr>';
      html += '<tr><td><strong>Activités</strong></td><td>' + p.activities + '</td></tr>';
      html += '<tr><td><strong>Participation</strong></td><td>' + p.participation + '</td></tr>';
      html += '<tr><td><strong>Déficiences</strong></td><td>' + p.deficiencies + '</td></tr>';
      html += '<tr><td><strong>Limitations d\'activité</strong></td><td>' + p.activityLimits + '</td></tr>';
      html += '<tr><td><strong>Limitations de participation</strong></td><td>' + p.participationLimits + '</td></tr>';
      html += '<tr><td><strong>Facteurs environnementaux</strong></td><td>' + p.environmental.join('<br>') + '</td></tr>';
      html += '<tr><td><strong>Facteurs personnels</strong></td><td>' + p.personal.join('<br>') + '</td></tr>';
      html += '</table>';
      html += '<p><strong>Comment cela fonctionne :</strong> ' + p.explanation + '</p>';
    });
    return html;
  }

  function buildUDLContent() {
    const profiles = ['tsa', 'tdah', 'dyslexia', 'dyscalculia'];
    const profileNames = {
      tsa: t('cif_profile_tsa'),
      tdah: t('cif_profile_tdah'),
      dyslexia: t('cif_profile_dyslexia'),
      dyscalculia: t('cif_profile_dyscalculia')
    };
    let html = '<h1>' + t('udl_title') + '</h1>';
    html += '<p><em>' + t('udl_subtitle') + '</em></p>';
    html += '<p>' + t('udl_intro') + '</p>';

    profiles.forEach(key => {
      if (typeof udlProfiles === 'undefined') return;
      const p = udlProfiles[key];
      if (!p) return;
      html += '<h2>' + profileNames[key] + '</h2>';
      html += '<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%">';
      html += '<tr style="background:#2E7BA3;color:white"><th>Représentation</th><th>Engagement</th><th>Expression</th></tr>';
      html += '<tr>';
      html += '<td><ul>' + p.representation.benefits.map(b => '<li>' + b + '</li>').join('') + '</ul></td>';
      html += '<td><ul>' + p.engagement.benefits.map(b => '<li>' + b + '</li>').join('') + '</ul></td>';
      html += '<td><ul>' + p.expression.benefits.map(b => '<li>' + b + '</li>').join('') + '</ul></td>';
      html += '</tr></table>';
      if (p.example_title) {
        html += '<p><strong>' + p.example_title + '</strong><br>' + p.example_desc + '</p>';
      }
    });
    html += '<p>' + t('udl_explanation') + '</p>';
    return html;
  }

  function buildAppsContent(categoryPrefix, titleKey, descKey) {
    if (typeof applicationsData === 'undefined') return '';
    let html = '<h1>' + t(titleKey) + '</h1>';
    html += '<p>' + t(descKey) + '</p>';
    html += '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">';
    html += '<tr style="background:#2E7BA3;color:white"><th>Application</th><th>Description</th><th>Prix</th><th>Score accessibilité</th><th>Lien</th></tr>';

    Object.keys(applicationsData).forEach(id => {
      if (!id.startsWith(categoryPrefix)) return;
      const app = applicationsData[id];
      const name = t(app.title);
      const desc = t(app.desc);
      const score = getScore(id) || 'Non évalué';
      html += '<tr>';
      html += '<td><strong>' + name + '</strong></td>';
      html += '<td>' + desc + '</td>';
      html += '<td>' + app.price + '</td>';
      html += '<td>' + score + '</td>';
      html += '<td><a href="' + app.website + '">' + app.website + '</a></td>';
      html += '</tr>';
    });
    html += '</table>';
    return html;
  }

  function buildIAToolsContent() {
    if (typeof iaToolsData === 'undefined') return '';
    let html = '<h1>' + t('ia_tools_title') + '</h1>';
    html += '<p>' + t('ia_tools_desc') + '</p>';
    html += '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">';
    html += '<tr style="background:#2E7BA3;color:white"><th>Outil IA</th><th>Description</th><th>Prix</th><th>Score accessibilité</th><th>Lien</th></tr>';

    Object.keys(iaToolsData).forEach(id => {
      const tool = iaToolsData[id];
      const name = t(tool.title);
      const desc = t(tool.desc);
      const score = getScore(id) || 'Non évalué';
      html += '<tr>';
      html += '<td><strong>' + name + '</strong></td>';
      html += '<td>' + desc + '</td>';
      html += '<td>' + (tool.price || '') + '</td>';
      html += '<td>' + score + '</td>';
      html += '<td><a href="' + (tool.website || '#') + '">' + (tool.website || '') + '</a></td>';
      html += '</tr>';
    });
    html += '</table>';
    return html;
  }

  function buildIAPracticesContent() {
    if (typeof aiPractices === 'undefined') return '';
    let html = '<h1>' + t('ia_practices_title') + '</h1>';
    html += '<p>' + t('ia_practices_desc') + '</p>';

    Object.keys(aiPractices).forEach(id => {
      const p = aiPractices[id];
      html += '<h2>' + t(p.title) + '</h2>';
      html += '<p>' + t(p.desc) + '</p>';
    });
    return html;
  }

  function buildGamificationContent() {
    const elements = [
      'points', 'badges', 'leaderboard', 'levels', 'quests', 'progress',
      'narrative', 'rewards', 'feedback', 'collections',
      'avatars', 'boosts', 'challenges', 'streaks', 'trophies', 'unlockables'
    ];
    let html = '<h1>' + t('engagement_gamification') + '</h1>';
    html += '<p><strong>' + t('gamification_definition_title') + '</strong></p>';
    html += '<p>' + t('gamification_definition') + '</p>';
    html += '<p>' + t('gamification_benefits') + '</p>';

    html += '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">';
    html += '<tr style="background:#2E7BA3;color:white"><th>Élément</th><th>Description</th></tr>';
    elements.forEach(el => {
      const name = t('gamification_' + el + '_name') || t('gamification_' + el + '_title');
      const text = t('gamification_' + el + '_text');
      html += '<tr><td><strong>' + name + '</strong></td><td>' + text + '</td></tr>';
    });
    html += '</table>';
    return html;
  }

  function buildQuizContent() {
    const apps = ['kahoot', 'quizlet_live', 'gimkit', 'blooket', 'quizizz', 'sporcle', 'duolingo', 'classcraft'];
    const elements = ['immediate_feedback', 'time_pressure', 'leaderboards_quiz', 'progress_bars', 'animations', 'power_ups', 'streaks_quiz', 'sound_effects', 'achievements'];

    let html = '<h1>' + t('engagement_quiz') + '</h1>';

    html += '<h2>' + t('quiz_apps_title') + '</h2>';
    html += '<p>' + t('quiz_apps_desc') + '</p>';
    html += '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">';
    html += '<tr style="background:#2E7BA3;color:white"><th>Application</th><th>Description</th></tr>';
    apps.forEach(el => {
      const name = t('quiz_' + el + '_name') || t('quiz_' + el + '_title');
      const text = t('quiz_' + el + '_text');
      html += '<tr><td><strong>' + name + '</strong></td><td>' + text + '</td></tr>';
    });
    html += '</table>';

    html += '<h2>' + t('quiz_elements_title') + '</h2>';
    html += '<p>' + t('quiz_elements_desc') + '</p>';
    html += '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">';
    html += '<tr style="background:#2E7BA3;color:white"><th>Élément</th><th>Description</th></tr>';
    elements.forEach(el => {
      const name = t('quiz_' + el + '_name') || t('quiz_' + el + '_title');
      const text = t('quiz_' + el + '_text');
      html += '<tr><td><strong>' + name + '</strong></td><td>' + text + '</td></tr>';
    });
    html += '</table>';
    return html;
  }

  function buildPedagogieContent(sectionId) {
    // Read content directly from the DOM
    const section = document.getElementById(sectionId);
    if (!section) return '';

    const titleEl = section.querySelector('.section-title');
    const descEl = section.querySelector('.section-description');
    let html = '<h1>' + (titleEl ? titleEl.textContent : sectionId) + '</h1>';
    if (descEl) html += '<p><em>' + descEl.textContent + '</em></p>';

    // Get all advice items
    const items = section.querySelectorAll('.advice-item');
    items.forEach(item => {
      const h3 = item.querySelector('h3');
      const p = item.querySelector('p');
      if (h3) html += '<h2>' + h3.textContent + '</h2>';
      if (p) html += '<p>' + p.textContent + '</p>';
    });

    return html;
  }

  // ─── Export functions ───

  function wrapInDocument(bodyContent, title) {
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>${title}</title>
<style>
  body { font-family: Calibri, Arial, sans-serif; margin: 40px; color: #333; line-height: 1.6; }
  h1 { color: #1B4F7C; border-bottom: 2px solid #2E7BA3; padding-bottom: 8px; }
  h2 { color: #2E7BA3; margin-top: 24px; }
  table { width: 100%; margin: 16px 0; }
  th { text-align: left; }
  td, th { vertical-align: top; padding: 8px; }
  a { color: #2E7BA3; }
  p { margin: 8px 0; }
  em { color: #666; }
  ul { margin: 4px 0; padding-left: 20px; }
  .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #ccc; color: #999; font-size: 12px; }
</style>
</head>
<body>
${bodyContent}
<div class="footer">Exporté depuis UniAccess — ${new Date().toLocaleDateString('fr-FR')}</div>
</body>
</html>`;
  }

  function downloadAsWord(content, filename) {
    const fullHtml = wrapInDocument(content, filename);
    const blob = new Blob(['\ufeff' + fullHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename + '.doc';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function downloadAsPDF(content, filename) {
    const fullHtml = wrapInDocument(content, filename);
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    printWindow.document.write(fullHtml);
    printWindow.document.close();
    printWindow.onload = function() {
      setTimeout(function() {
        printWindow.print();
      }, 500);
    };
  }

  // ─── Section map ───

  const sectionBuilders = {
    'cif': buildCIFContent,
    'udl': buildUDLContent,
    'learning-tools': () => buildAppsContent('learning-', 'app_learning_title', 'app_learning_desc'),
    'communication-tools': () => buildAppsContent('comm-', 'app_communication_title', 'app_communication_desc'),
    'executive-function-tools': () => buildAppsContent('exec-', 'app_executive_title', 'app_executive_desc'),
    'practices-section': buildIAPracticesContent,
    'tools-section': buildIAToolsContent,
    'gamification': buildGamificationContent,
    'quiz': buildQuizContent,
    'powerpoint': () => buildPedagogieContent('powerpoint'),
    'regles': () => buildPedagogieContent('regles'),
    'contenu': () => buildPedagogieContent('contenu'),
    'moodle': () => buildPedagogieContent('moodle')
  };

  // ─── Dropdown button creation ───

  function createExportButton(sectionId) {
    const wrapper = document.createElement('div');
    wrapper.className = 'export-dropdown';

    const btn = document.createElement('button');
    btn.className = 'export-btn';
    btn.setAttribute('aria-label', 'Exporter cette section');
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1v9M4.5 6.5L8 10l3.5-3.5M2 12v2h12v-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg> Exporter`;

    const menu = document.createElement('div');
    menu.className = 'export-menu';

    const wordBtn = document.createElement('button');
    wordBtn.className = 'export-option';
    wordBtn.textContent = '📄 Word (.doc)';
    wordBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const builder = sectionBuilders[sectionId];
      if (builder) downloadAsWord(builder(), 'UniAccess_' + sectionId);
      menu.classList.remove('active');
    });

    const pdfBtn = document.createElement('button');
    pdfBtn.className = 'export-option';
    pdfBtn.textContent = '📑 PDF';
    pdfBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const builder = sectionBuilders[sectionId];
      if (builder) downloadAsPDF(builder(), 'UniAccess_' + sectionId);
      menu.classList.remove('active');
    });

    menu.appendChild(wordBtn);
    menu.appendChild(pdfBtn);
    wrapper.appendChild(btn);
    wrapper.appendChild(menu);

    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      // Close all other menus
      document.querySelectorAll('.export-menu.active').forEach(m => {
        if (m !== menu) m.classList.remove('active');
      });
      menu.classList.toggle('active');
    });

    return wrapper;
  }

  // Close menus on outside click
  document.addEventListener('click', function() {
    document.querySelectorAll('.export-menu.active').forEach(m => m.classList.remove('active'));
  });

  // ─── Propose a tool ───

  function createProposeButton() {
    const btn = document.createElement('button');
    btn.className = 'propose-btn';
    btn.setAttribute('aria-label', 'Proposer un outil');
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg> <span data-i18n="propose_btn">Proposer un outil</span>';
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      openProposeModal();
    });
    return btn;
  }

  function openProposeModal() {
    var user = (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0)
      ? firebase.auth().currentUser : null;
    if (!user) {
      if (typeof authOpenLogin === 'function') authOpenLogin();
      return;
    }
    var modal = document.getElementById('proposeToolModal');
    if (modal) {
      // Reset form
      var form = modal.querySelector('.propose-form');
      if (form) form.reset();
      var err = document.getElementById('proposeError');
      if (err) { err.style.display = 'none'; err.textContent = ''; }
      var success = document.getElementById('proposeSuccess');
      if (success) success.style.display = 'none';
      var submitBtn = document.getElementById('proposeSubmitBtn');
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = t('propose_submit') || 'Envoyer'; }
      modal.classList.add('active');
    }
  }

  function closeProposeModal() {
    var modal = document.getElementById('proposeToolModal');
    if (modal) modal.classList.remove('active');
  }

  function submitProposal() {
    var user = (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0)
      ? firebase.auth().currentUser : null;
    if (!user) return;

    var name = document.getElementById('proposeToolName').value.trim();
    var price = document.querySelector('input[name="proposePrice"]:checked');
    var desc = document.getElementById('proposeToolDesc').value.trim();
    var access = document.getElementById('proposeToolAccess').value.trim();
    var errEl = document.getElementById('proposeError');
    var submitBtn = document.getElementById('proposeSubmitBtn');

    // Validation
    if (!name) {
      if (errEl) { errEl.textContent = t('propose_error_name') || 'Le nom de l\'outil est obligatoire.'; errEl.style.display = 'block'; }
      return;
    }
    if (errEl) errEl.style.display = 'none';
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '...'; }

    var db = firebase.firestore();
    db.collection('toolProposals').add({
      name: name,
      price: price ? price.value : 'gratuit',
      description: desc,
      accessibility: access,
      isAtypieLabeled: !!(document.getElementById('proposeAtypie') && document.getElementById('proposeAtypie').checked),
      userId: user.uid,
      userEmail: user.email,
      userName: user.displayName || '',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(function() {
      var success = document.getElementById('proposeSuccess');
      if (success) success.style.display = 'block';
      if (submitBtn) submitBtn.style.display = 'none';
    }).catch(function(err) {
      if (errEl) { errEl.textContent = 'Erreur : ' + err.message; errEl.style.display = 'block'; }
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = t('propose_submit') || 'Envoyer'; }
    });
  }

  function createProposeModal() {
    if (document.getElementById('proposeToolModal')) return;
    var overlay = document.createElement('div');
    overlay.id = 'proposeToolModal';
    overlay.className = 'propose-modal-overlay';
    overlay.innerHTML =
      '<div class="propose-modal">' +
        '<button class="auth-modal-close" onclick="document.getElementById(\'proposeToolModal\').classList.remove(\'active\')">&times;</button>' +
        '<h2 class="auth-modal-title" data-i18n="propose_title">Proposer un outil</h2>' +
        '<p class="auth-modal-subtitle" data-i18n="propose_subtitle">Partagez un outil utile avec la communauté</p>' +
        '<form class="propose-form" onsubmit="return false;">' +
          '<div class="auth-field">' +
            '<label for="proposeToolName" data-i18n="propose_name">Nom de l\'outil ou de l\'application *</label>' +
            '<input type="text" id="proposeToolName" class="auth-input" maxlength="100" required>' +
          '</div>' +
          '<div class="auth-field">' +
            '<label data-i18n="propose_price">Prix</label>' +
            '<div class="propose-radio-group">' +
              '<label class="propose-radio"><input type="radio" name="proposePrice" value="gratuit" checked> <span data-i18n="propose_free">Gratuit</span></label>' +
              '<label class="propose-radio"><input type="radio" name="proposePrice" value="abonnement"> <span data-i18n="propose_paid">Abonnement</span></label>' +
            '</div>' +
          '</div>' +
          '<div class="auth-field">' +
            '<label for="proposeToolDesc" data-i18n="propose_desc">Description (10 lignes max)</label>' +
            '<textarea id="proposeToolDesc" class="auth-input propose-textarea" rows="5" maxlength="1000"></textarea>' +
          '</div>' +
          '<div class="auth-field">' +
            '<label for="proposeToolAccess" data-i18n="propose_access">Accessibilité (10 lignes max)</label>' +
            '<textarea id="proposeToolAccess" class="auth-input propose-textarea" rows="5" maxlength="1000"></textarea>' +
          '</div>' +
          '<div class="auth-field">' +
            '<label class="propose-radio" style="cursor:pointer;display:flex;align-items:center;gap:8px;">' +
              '<input type="checkbox" id="proposeAtypie">' +
              '<span data-i18n="propose_atypie">Cet outil porte le label Atypie Friendly</span>' +
            '</label>' +
          '</div>' +
          '<div class="auth-error" id="proposeError" style="display:none;"></div>' +
          '<div class="propose-success" id="proposeSuccess" style="display:none;">' +
            '<svg width="32" height="32" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#2D6A4F"/><path d="M7 12.5L10.5 16L17 9" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<p data-i18n="propose_success">Merci ! Votre proposition a été envoyée.</p>' +
          '</div>' +
          '<button type="button" id="proposeSubmitBtn" class="auth-submit-btn" onclick="(function(){' +
            'var user=(typeof firebase!==\'undefined\'&&firebase.apps&&firebase.apps.length>0)?firebase.auth().currentUser:null;' +
            'if(!user)return;' +
            'var name=document.getElementById(\'proposeToolName\').value.trim();' +
            'var price=document.querySelector(\'input[name=proposePrice]:checked\');' +
            'var desc=document.getElementById(\'proposeToolDesc\').value.trim();' +
            'var access=document.getElementById(\'proposeToolAccess\').value.trim();' +
            'var errEl=document.getElementById(\'proposeError\');' +
            'var submitBtn=document.getElementById(\'proposeSubmitBtn\');' +
            'if(!name){if(errEl){errEl.textContent=\'Le nom est obligatoire.\';errEl.style.display=\'block\';}return;}' +
            'if(errEl)errEl.style.display=\'none\';' +
            'if(submitBtn){submitBtn.disabled=true;submitBtn.textContent=\'...\';}' +
            'var isAtypie=document.getElementById(\'proposeAtypie\')&&document.getElementById(\'proposeAtypie\').checked;' +
            'firebase.firestore().collection(\'toolProposals\').add({' +
              'name:name,price:price?price.value:\'gratuit\',description:desc,accessibility:access,' +
              'isAtypieLabeled:!!isAtypie,' +
              'userId:user.uid,userEmail:user.email,userName:user.displayName||\'\','+
              'createdAt:firebase.firestore.FieldValue.serverTimestamp()' +
            '}).then(function(){' +
              'var s=document.getElementById(\'proposeSuccess\');if(s)s.style.display=\'block\';' +
              'if(submitBtn)submitBtn.style.display=\'none\';' +
              'setTimeout(function(){var m=document.getElementById(\'proposeToolModal\');if(m)m.classList.remove(\'active\');},1500);' +
            '}).catch(function(e){' +
              'if(errEl){errEl.textContent=\'Erreur : \'+e.message;errEl.style.display=\'block\';}' +
              'if(submitBtn){submitBtn.disabled=false;submitBtn.textContent=\'Envoyer\';}' +
            '});' +
          '})()" data-i18n="propose_submit">Envoyer</button>' +
        '</form>' +
      '</div>';
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) overlay.classList.remove('active');
    });
    document.body.appendChild(overlay);
  }

  // Expose openProposeModal globally for use from other contexts
  window.openProposeModal = openProposeModal;

  // ─── Initialize ───

  function init() {
    // Create the propose modal once
    createProposeModal();

    const sectionIds = Object.keys(sectionBuilders);
    sectionIds.forEach(id => {
      const section = document.getElementById(id);
      if (!section) return;

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'section-actions';

      const exportBtn = createExportButton(id);
      actionsDiv.appendChild(exportBtn);

      const proposeBtn = createProposeButton();
      actionsDiv.appendChild(proposeBtn);

      section.appendChild(actionsDiv);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // Use setTimeout to ensure other scripts have finished initializing
    setTimeout(init, 200);
  }

})();
