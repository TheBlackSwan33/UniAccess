/* ════════════════════════════════════════════════
   APPLICATIONS DATA - With Pricing & URLs
════════════════════════════════════════════════ */

const applicationsData = {
  // Learning Tools
  'learning-myhomework': { title: 'app_myhomework_title', desc: 'app_myhomework_desc', price: 'Gratuit / 2,99€/mois', website: 'https://www.myhomework.app', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#4A90E2;stop-opacity:1" /><stop offset="100%" style="stop-color:#357ABD;stop-opacity:1" /></linearGradient></defs><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="35" y="35" width="130" height="130" fill="url(#g1)" rx="12"/><rect x="50" y="55" width="100" height="85" fill="white" rx="6" opacity="0.95"/><rect x="60" y="65" width="80" height="8" fill="#4A90E2"/><circle cx="70" cy="72" r="3" fill="#FF6B6B"/><line x1="60" y1="85" x2="140" y2="85" stroke="#E0E0E0" stroke-width="1"/><line x1="60" y1="98" x2="140" y2="98" stroke="#E0E0E0" stroke-width="1"/><line x1="60" y1="111" x2="140" y2="111" stroke="#E0E0E0" stroke-width="1"/><circle cx="80" cy="128" r="5" fill="#51CF66" stroke="#51CF66" stroke-width="1"/><text x="86" y="133" font-family="Arial" font-size="10" fill="white" font-weight="bold">✓</text></svg>' },
  'learning-penultimate': { title: 'app_penultimate_title', desc: 'app_penultimate_desc', price: 'Gratuit / 9,99€/mois', website: 'https://www.microsoft.com/en-us/microsoft-365/OneNote', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#9B59B6;stop-opacity:1" /><stop offset="100%" style="stop-color:#7D3C79;stop-opacity:1" /></linearGradient></defs><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="30" y="30" width="140" height="140" fill="url(#g2)" rx="12"/><rect x="50" y="50" width="100" height="100" fill="white" opacity="0.1" rx="6"/><path d="M 60 70 L 80 60 L 100 75 L 120 65 L 140 80" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="75" cy="110" r="4" fill="white" opacity="0.8"/><circle cx="100" cy="120" r="4" fill="white" opacity="0.8"/><circle cx="125" cy="105" r="4" fill="white" opacity="0.8"/></svg>' },
  'learning-evernote': { title: 'app_evernote_title', desc: 'app_evernote_desc', price: 'Gratuit / 7,99€/mois', website: 'https://evernote.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="70" fill="#2DBA4E"/><path d="M 85 75 L 115 75 L 115 115 L 85 115 Z" fill="white" opacity="0.9" rx="4"/><text x="100" y="105" font-family="Arial" font-size="28" font-weight="bold" fill="#2DBA4E" text-anchor="middle">EN</text></svg>' },
  'learning-onenote': { title: 'app_onenote_title', desc: 'app_onenote_desc', price: 'Inclus dans Office 365', website: 'https://www.microsoft.com/en-us/microsoft-365/onenote', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="35" y="35" width="130" height="130" fill="#7F5C8B" rx="12"/><g transform="translate(60, 60)"><circle cx="10" cy="20" r="16" fill="white" opacity="0.2"/><rect x="0" y="50" width="80" height="6" fill="white" opacity="0.8"/><rect x="0" y="65" width="70" height="6" fill="white" opacity="0.8"/><rect x="0" y="80" width="60" height="6" fill="white" opacity="0.8"/></g></svg>' },
  'learning-anki': { title: 'app_anki_title', desc: 'app_anki_desc', price: 'Gratuit', website: 'https://apps.ankiweb.net', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><g transform="translate(50, 45)"><rect width="100" height="110" fill="#FF6B6B" rx="8"/><text x="50" y="65" font-family="Arial" font-size="48" font-weight="bold" fill="white" text-anchor="middle">?</text></g></svg>' },
  'learning-quizlet': { title: 'app_quizlet_title', desc: 'app_quizlet_desc', price: 'Gratuit / 11,99€/mois', website: 'https://quizlet.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><g transform="translate(40, 55)"><rect width="45" height="55" fill="#FF8C42" rx="4"/><text x="22" y="37" font-family="Arial" font-size="28" fill="white" text-anchor="middle" font-weight="bold">Q</text><rect x="55" y="0" width="45" height="55" fill="#6BCB77" rx="4"/><text x="77" y="37" font-family="Arial" font-size="28" fill="white" text-anchor="middle" font-weight="bold">A</text></g></svg>' },
  'learning-notion': { title: 'app_notion_title', desc: 'app_notion_desc', price: 'Gratuit / 10€/mois', website: 'https://www.notion.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="65" fill="white" stroke="#000" stroke-width="2"/><g transform="translate(75, 75)"><rect width="12" height="12" fill="#000"/><rect x="16" width="12" height="12" fill="#000"/><rect x="32" width="12" height="12" fill="#000"/><rect y="16" width="12" height="12" fill="#000"/><rect x="16" y="16" width="12" height="12" fill="white"/><rect x="32" y="16" width="12" height="12" fill="#000"/></g></svg>' },
  'learning-zotero': { title: 'app_zotero_title', desc: 'app_zotero_desc', price: 'Gratuit', website: 'https://www.zotero.org', atypieLabel: true, icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="40" y="40" width="120" height="120" fill="#DC3545" rx="8"/><rect x="55" y="55" width="90" height="20" fill="white" opacity="0.9"/><line x1="60" y1="85" x2="140" y2="85" stroke="white" stroke-width="1.5" opacity="0.7"/><line x1="60" y1="100" x2="140" y2="100" stroke="white" stroke-width="1.5" opacity="0.7"/><line x1="60" y1="115" x2="140" y2="115" stroke="white" stroke-width="1.5" opacity="0.7"/></svg>' },
  'learning-mendeley': { title: 'app_mendeley_title', desc: 'app_mendeley_desc', price: 'Gratuit / plans pro', website: 'https://www.mendeley.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><path d="M 100 40 L 150 90 L 140 160 L 60 160 L 50 90 Z" fill="#E74C3C" stroke="#E74C3C" stroke-width="2"/><circle cx="100" cy="110" r="18" fill="white"/><text x="100" y="116" font-family="Arial" font-size="14" fill="#E74C3C" text-anchor="middle" font-weight="bold">M</text></svg>' },
  'learning-feynman': { title: 'app_feynman_title', desc: 'app_feynman_desc', price: 'Gratuit / 5€/mois', website: 'https://feynmanlabs.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="75" r="28" fill="#3498DB" stroke="#3498DB" stroke-width="2"/><path d="M 85 85 Q 100 95 115 85" stroke="#3498DB" stroke-width="2" fill="none"/><rect x="50" y="120" width="100" height="50" fill="#3498DB" opacity="0.2" rx="4"/><line x1="60" y1="135" x2="140" y2="135" stroke="#3498DB" stroke-width="1"/><line x1="60" y1="150" x2="140" y2="150" stroke="#3498DB" stroke-width="1"/></svg>' },

  // Communication Tools
  'comm-sitwithus': { title: 'app_sitwithus_title', desc: 'app_sitwithus_desc', price: 'Gratuit', website: 'https://sitwithus.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="65" cy="75" r="18" fill="#FF6B9D"/><circle cx="135" cy="75" r="18" fill="#C44569"/><circle cx="100" cy="75" r="16" fill="#FFB6C1" opacity="0.7"/><rect x="40" y="110" width="120" height="40" fill="#FFA07A" rx="4"/><text x="100" y="135" font-family="Arial" font-size="14" fill="white" text-anchor="middle" font-weight="bold">TABLE</text></svg>' },
  'comm-circleof6': { title: 'app_circleof6_title', desc: 'app_circleof6_desc', price: 'Gratuit', website: 'https://www.circleof6.org', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="55" fill="none" stroke="#667BC6" stroke-width="2"/><circle cx="100" cy="55" r="7" fill="#667BC6"/><circle cx="130" cy="75" r="7" fill="#667BC6"/><circle cx="135" cy="110" r="7" fill="#667BC6"/><circle cx="110" cy="142" r="7" fill="#667BC6"/><circle cx="70" cy="142" r="7" fill="#667BC6"/><circle cx="65" cy="110" r="7" fill="#667BC6"/><circle cx="70" cy="75" r="7" fill="#667BC6"/></svg>' },
  'comm-slack': { title: 'app_slack_title', desc: 'app_slack_desc', price: 'Gratuit / à partir de 7,25€/mois', website: 'https://slack.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><g transform="translate(60, 60)"><rect width="18" height="18" fill="#E01E5A"/><rect x="28" width="18" height="18" fill="#36C5F0"/><rect y="28" width="18" height="18" fill="#2EB67D"/><rect x="28" y="28" width="18" height="18" fill="#ECB22E"/></g></svg>' },
  'comm-discord': { title: 'app_discord_title', desc: 'app_discord_desc', price: 'Gratuit / plans pro', website: 'https://discord.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="45" y="45" width="110" height="110" fill="#5865F2" rx="10"/><circle cx="70" cy="70" r="10" fill="white" opacity="0.9"/><text x="70" y="73" font-family="Arial" font-size="10" fill="#5865F2" text-anchor="middle" font-weight="bold">#</text><circle cx="130" cy="70" r="10" fill="white" opacity="0.9"/><text x="130" y="73" font-family="Arial" font-size="10" fill="#5865F2" text-anchor="middle" font-weight="bold">#</text><rect x="60" y="95" width="80" height="7" fill="white" opacity="0.7" rx="2"/><rect x="60" y="110" width="80" height="7" fill="white" opacity="0.7" rx="2"/></svg>' },
  'comm-teams': { title: 'app_teams_title', desc: 'app_teams_desc', price: 'Gratuit / plans entreprise', website: 'https://www.microsoft.com/teams', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><g transform="translate(60, 60)"><rect width="16" height="16" fill="#464EB8"/><rect x="22" width="16" height="16" fill="#464EB8"/><rect y="22" width="16" height="16" fill="#464EB8"/><rect x="22" y="22" width="16" height="16" fill="#464EB8"/></g></svg>' },
  'comm-zoom': { title: 'app_zoom_title', desc: 'app_zoom_desc', price: 'Gratuit / à partir de 15,99€/mois', website: 'https://zoom.us', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="40" y="50" width="120" height="75" fill="#0B5CFF" rx="8"/><circle cx="65" cy="78" r="11" fill="white"/><circle cx="100" cy="78" r="11" fill="white"/><circle cx="135" cy="78" r="11" fill="white"/><path d="M 58 95 Q 65 100 72 95" stroke="white" stroke-width="1.5" fill="none"/><path d="M 93 95 Q 100 100 107 95" stroke="white" stroke-width="1.5" fill="none"/><path d="M 128 95 Q 135 100 142 95" stroke="white" stroke-width="1.5" fill="none"/></svg>' },
  'comm-googlemeet': { title: 'app_googlemeet_title', desc: 'app_googlemeet_desc', price: 'Gratuit / inclus dans Google Workspace', website: 'https://meet.google.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><g transform="translate(55, 50)"><circle cx="15" cy="25" r="12" fill="#34A853"/><circle cx="45" cy="15" r="12" fill="#4285F4"/><circle cx="45" cy="50" r="12" fill="#FBBC04"/><circle cx="15" cy="40" r="12" fill="#EA4335"/></g></svg>' },
  'comm-canva': { title: 'app_canva_title', desc: 'app_canva_desc', price: 'Gratuit / 12,99€/mois', website: 'https://www.canva.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="50" y="50" width="100" height="100" fill="white" stroke="#0ACE83" stroke-width="2" rx="6"/><circle cx="70" cy="70" r="8" fill="#FF0000"/><rect x="64" y="90" width="30" height="30" fill="#0066FF"/><polygon points="130,70 145,90 115,90" fill="#FFCC00"/></svg>' },
  'comm-padlet': { title: 'app_padlet_title', desc: 'app_padlet_desc', price: 'Gratuit / 8€/mois', website: 'https://padlet.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="50" y="50" width="100" height="100" fill="#FF6B6B" rx="4"/><rect x="60" y="60" width="32" height="32" fill="white" opacity="0.9"/><rect x="108" y="60" width="32" height="32" fill="white" opacity="0.9"/><rect x="60" y="108" width="32" height="32" fill="white" opacity="0.9"/><rect x="108" y="108" width="32" height="32" fill="white" opacity="0.9"/></svg>' },
  'comm-miro': { title: 'app_miro_title', desc: 'app_miro_desc', price: 'Gratuit / plans pro', website: 'https://miro.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="40" y="40" width="120" height="120" fill="#FFD700" rx="8"/><circle cx="70" cy="70" r="15" fill="#FF6B6B"/><circle cx="130" cy="70" r="15" fill="#4ECDC4"/><circle cx="70" cy="130" r="15" fill="#95E1D3"/><circle cx="130" cy="130" r="15" fill="#F38181"/></svg>' },

  // Executive Function Tools
  'exec-habitica': { title: 'app_habitica_title', desc: 'app_habitica_desc', price: 'Gratuit / 4,99€/mois', website: 'https://habitica.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="85" r="32" fill="#9B59B6"/><path d="M 85 65 L 90 55 L 95 65" fill="#9B59B6"/><path d="M 115 65 L 110 55 L 105 65" fill="#9B59B6"/><circle cx="90" cy="85" r="3" fill="white"/><circle cx="110" cy="85" r="3" fill="white"/><path d="M 95 98 Q 100 102 105 98" stroke="white" stroke-width="1.5" fill="none"/><path d="M 68 118 L 78 128" stroke="#9B59B6" stroke-width="2.5"/><path d="M 132 118 L 122 128" stroke="#9B59B6" stroke-width="2.5"/></svg>' },
  'exec-befocused': { title: 'app_befocused_title', desc: 'app_befocused_desc', price: '3,99€ (achat unique)', website: 'https://www.befocusedapp.com', atypieLabel: true, icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="50" fill="none" stroke="#FF6B6B" stroke-width="4"/><circle cx="100" cy="100" r="40" fill="none" stroke="#FF6B6B" stroke-width="1" stroke-dasharray="5,5"/><text x="100" y="108" font-family="Arial" font-size="22" fill="#FF6B6B" text-anchor="middle" font-weight="bold">25</text></svg>' },
  'exec-forest': { title: 'app_forest_title', desc: 'app_forest_desc', price: 'Gratuit / 1,99€/mois', website: 'https://www.forestapp.cc', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><g><polygon points="80,50 65,85 95,85" fill="#2ECC71"/><polygon points="120,40 105,75 135,75" fill="#27AE60"/><polygon points="100,65 85,95 115,95" fill="#229954"/><rect x="78" y="85" width="4" height="25" fill="#8B4513"/><rect x="118" y="75" width="4" height="35" fill="#8B4513"/><rect x="98" y="95" width="4" height="20" fill="#8B4513"/></g></svg>' },
  'exec-rescuetime': { title: 'app_rescuetime_title', desc: 'app_rescuetime_desc', price: 'Gratuit / 9€/mois', website: 'https://www.rescuetime.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="55" y="55" width="90" height="90" fill="white" stroke="#FF6B6B" stroke-width="2" rx="6"/><rect x="65" y="70" width="70" height="8" fill="#FF6B6B"/><rect x="65" y="85" width="50" height="8" fill="#4ECDC4"/><rect x="65" y="100" width="30" height="8" fill="#95E1D3"/><rect x="65" y="115" width="60" height="8" fill="#F38181"/></svg>' },
  'exec-todoist': { title: 'app_todoist_title', desc: 'app_todoist_desc', price: 'Gratuit / 3€/mois', website: 'https://todoist.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="50" y="50" width="100" height="100" fill="white" stroke="#E44332" stroke-width="2" rx="6"/><line x1="65" y1="70" x2="135" y2="70" stroke="#E44332" stroke-width="2"/><circle cx="60" cy="90" r="5" stroke="#E44332" stroke-width="2" fill="none"/><line x1="70" y1="90" x2="135" y2="90" stroke="#CCCCCC" stroke-width="1"/><circle cx="60" cy="110" r="5" stroke="#E44332" stroke-width="2" fill="white"/><line x1="70" y1="110" x2="135" y2="110" stroke="#CCCCCC" stroke-width="1"/><path d="M 58 128 L 63 133 L 70 125" stroke="#E44332" stroke-width="2" fill="none"/><line x1="75" y1="130" x2="135" y2="130" stroke="#CCCCCC" stroke-width="1"/></svg>' },
  'exec-toggl': { title: 'app_toggl_title', desc: 'app_toggl_desc', price: 'Gratuit / 9€/mois', website: 'https://toggl.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="50" fill="none" stroke="#797EF6" stroke-width="2"/><rect x="95" y="50" width="10" height="50" fill="#797EF6"/><line x1="100" y1="100" x2="100" y2="150" stroke="#797EF6" stroke-width="2"/><circle cx="100" cy="100" r="4" fill="#797EF6"/></svg>' },
  'exec-brainfocus': { title: 'app_brainfocus_title', desc: 'app_brainfocus_desc', price: 'Gratuit / 2,99€/mois', website: 'https://www.brainfocus.app', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="85" r="32" fill="#FF9800" opacity="0.2" stroke="#FF9800" stroke-width="2"/><path d="M 85 70 Q 100 60 115 70 Q 110 80 100 85 Q 90 80 85 70" fill="#FF9800"/><circle cx="65" cy="100" r="8" fill="#FF9800"/><circle cx="135" cy="100" r="8" fill="#FF9800"/><path d="M 75 125 Q 100 135 125 125" stroke="#FF9800" stroke-width="2" fill="none"/></svg>' },
  'exec-mystudylife': { title: 'app_mystudylife_title', desc: 'app_mystudylife_desc', price: 'Gratuit / 4,99€/mois', website: 'https://www.mystudylife.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><rect x="45" y="50" width="110" height="100" fill="#3498DB" rx="8"/><circle cx="70" cy="75" r="14" fill="white" opacity="0.85"/><text x="70" y="80" font-family="Arial" font-size="11" fill="#3498DB" text-anchor="middle" font-weight="bold">MON</text><circle cx="130" cy="75" r="14" fill="white" opacity="0.85"/><rect x="50" y="105" width="40" height="30" fill="white" opacity="0.6" rx="3"/><rect x="110" y="105" width="40" height="30" fill="white" opacity="0.6" rx="3"/></svg>' },
  'exec-clockify': { title: 'app_clockify_title', desc: 'app_clockify_desc', price: 'Gratuit / 7€/mois', website: 'https://clockify.me', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><circle cx="100" cy="100" r="50" fill="white" stroke="#0066CC" stroke-width="2"/><text x="100" y="82" font-family="Arial" font-size="16" fill="#0066CC" text-anchor="middle" font-weight="bold">09:30</text><circle cx="100" cy="100" r="4" fill="#0066CC"/><line x1="100" y1="100" x2="100" y2="70" stroke="#0066CC" stroke-width="2"/><line x1="100" y1="100" x2="130" y2="100" stroke="#FF6B6B" stroke-width="2"/></svg>' },
  'exec-coldturkey': { title: 'app_coldturkey_title', desc: 'app_coldturkey_desc', price: '39€ (achat unique)', website: 'https://getcoldturkey.com', icon: '<svg viewBox="0 0 200 200" class="app-icon" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f4f8" rx="20"/><polygon points="100,40 150,130 50,130" fill="#FF6B6B"/><circle cx="100" cy="100" r="12" fill="white"/><text x="100" y="108" font-family="Arial" font-size="16" fill="#FF6B6B" text-anchor="middle" font-weight="bold">×</text></svg>' }
};

// Display app content with price and CTA button
function displayAppContent(appId, contentDiv) {
  const appData = applicationsData[appId];
  if (!appData) return;
  
  const titleKey = appData.title;
  const descKey = appData.desc;
  const price = appData.price || 'Contact';
  const website = appData.website || '#';
  
  // Determine category for comparison modal
  let categoryId = 'learning';
  if (appId.startsWith('comm-')) {
    categoryId = 'communication';
  } else if (appId.startsWith('exec-')) {
    categoryId = 'executive';
  }
  
  // Generate accessibility score badge if function exists
  let scoreBadgeHTML = '';
  if (typeof createScoreBadge !== 'undefined') {
    scoreBadgeHTML = createScoreBadge(appId);
  }
  
  // Generate comparison button SVG
  const comparisonButtonSVG = `
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
      <circle cx="256" cy="256" r="220" stroke="currentColor" stroke-width="16"/>
      <rect x="110" y="140" width="90" height="180" rx="18" stroke="currentColor" stroke-width="10"/>
      <circle cx="155" cy="300" r="4" fill="currentColor"/>
      <rect x="312" y="140" width="90" height="180" rx="18" stroke="currentColor" stroke-width="10"/>
      <circle cx="357" cy="300" r="4" fill="currentColor"/>
      <path d="M210 220H302" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
      <path d="M210 220L230 200" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
      <path d="M210 220L230 240" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
      <path d="M302 280H210" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
      <path d="M302 280L282 260" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
      <path d="M302 280L282 300" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
    </svg>
  `;
  
  // Generate Atypie Friendly label if applicable
  let atypieLabelHTML = '';
  if (appData.atypieLabel) {
    atypieLabelHTML = '<a href="atypie-friendly.html" class="atypie-label" title="Atypie Friendly"><img src="atypie-logo.png" alt="Atypie Friendly" width="34" height="34"></a>';
  }

  const html = `
    <div class="advice-item active">
        <div class="advice-illustration">
          ${atypieLabelHTML}
          ${appData.icon}
        </div>
        <div class="advice-text">
          <h3 data-i18n="${titleKey}"></h3>
          <p data-i18n="${descKey}"></p>
        </div>
        <div class="app-actions">
          ${scoreBadgeHTML}
          <button class="comparison-btn" onclick="openComparisonModal('${categoryId}', '${appId}')" title="Comparer avec une autre application" aria-label="Comparer">
            ${comparisonButtonSVG}
          </button>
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

// Select advice for apps
function selectAdviceApp(appId, button) {
  const container = button.closest(".advice-container");
  if (!container) return;
  
  container.querySelectorAll(".advice-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  button.classList.add("active");
  
  const contentDiv = container.querySelector(".advice-content");
  displayAppContent(appId, contentDiv);
}

// Initialize content on page load
function initializeAppContent() {
  const sections = ['learning', 'comm', 'exec'];
  
  sections.forEach(section => {
    const contentDiv = document.getElementById(`${section}-content`);
    if (!contentDiv) return;
    
    const activeBtn = document.querySelector(`#${section}-list .advice-btn.active`);
    if (activeBtn) {
      displayAppContent(activeBtn.getAttribute('data-app'), contentDiv);
    }
  });
}

// Override selectAdvice
document.addEventListener("DOMContentLoaded", function() {
  const originalSelectAdvice = window.selectAdvice;
  
  window.selectAdvice = function(appId, button) {
    if (appId.includes('-')) {
      selectAdviceApp(appId, button);
    } else if (originalSelectAdvice) {
      originalSelectAdvice(appId, button);
    }
  };
  
  setTimeout(function() {
    initializeAppContent();
  }, 100);
});
