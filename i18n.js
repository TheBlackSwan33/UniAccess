/* ════════════════════════════════════════════════
   INTERNATIONALIZATION (i18n)
════════════════════════════════════════════════ */

const translations = {
  fr: {
    // Navigation
    home: "Accueil & actu",
    pedagogy: "Pédagogie inclusive",
    pedagogy_ppt: "PowerPoint",
    pedagogy_rules: "Règles du cours",
    pedagogy_content: "Contenu du cours",
    pedagogy_moodle: "Moodle",
    engagement: "Engager vos étudiants",
    engagement_gamification: "Gamification",
    engagement_quiz: "Quiz",
    digital_apps: "Applications numériques",
    ia: "Intelligence artificielle",
    
    // Languages
    lang_fr: "Français",
    lang_en: "English",
    lang_es: "Español",
    
    // Home page
    home_title: "Bienvenue sur UniAccess",
    home_description: "Construire une université inclusive pour tous",
    home_text: "UniAccess propose des ressources et des pratiques pédagogiques inclusives pour permettre la réussite de tous les étudiants, en particulier ceux avec un trouble du neurodéveloppement. Explorez nos différentes sections pour découvrir comment créer un environnement d'apprentissage accueillant et accessible.",
    
    // CIF Section
    cif_title: "Classification Internationale du Fonctionnement (CIF)",
    cif_subtitle: "Comprendre l'inclusion par le fonctionnement plutôt que le diagnostic",
    cif_intro: "La CIF est un modèle biopsychosocial qui va au-delà du diagnostic médical. Elle considère l'interaction entre l'état de santé, le fonctionnement corporel, les activités, la participation et l'environnement. Cette approche holiste place les accommodations et l'accessibilité au cœur de l'inclusion.",
    cif_example_title: "Exemple: Étudiant TSA à l'Université",
    cif_example_desc: "Voici comment le modèle CIF s'applique pour optimiser la réussite d'un étudiant avec Trouble du Spectre de l'Autisme.",
    cif_health: "Troubles sensoriels\n(hypersensibilité aux bruits)",
    cif_functions: "Fonctions organiques",
    cif_activities: "Activités académiques",
    cif_participation: "Participation",
    cif_deficiencies: "Déficiences\n(Sensibilité auditive accrue)",
    cif_activity_limits: "Limitations d'activité\n(Difficultés en amphithéâtre bruyant)",
    cif_participation_limits: "Limitations de participation\n(Absence de cours, isolement social)",
    cif_environmental: "Facteurs environnementaux",
    cif_environmental_content: "Accommodations: casque de protection, salles de cours alternatives, possibilité de suivre en ligne",
    cif_personal: "Facteurs personnels",
    cif_personal_content: "Forces: intérêts spécifiques profonds, pensée analytique, intelligence académique",
    cif_outcome: "✓ Réussite académique\n✓ Meilleure participation\n✓ Qualité de vie améliorée",
    cif_select_profile: "Sélectionnez un profil pour voir comment le modèle s'adapte :",
    cif_profile_tsa: "TSA (Autisme)",
    cif_profile_tdah: "TDAH",
    cif_profile_dyslexia: "Dyslexie",
    cif_profile_dyscalculia: "Dyscalculie",
    
    // UDL Section (Conception Universelle pour l'Apprentissage)
    udl_title: "Conception Universelle pour l'Apprentissage (CUA)",
    udl_subtitle: "Accessibilité dès la conception, pas en addition",
    udl_intro: "La Conception Universelle pour l'Apprentissage (CUA/UDL en anglais) est une approche proactive qui conçoit les cours d'emblée pour être accessibles à toutes les personnes. Plutôt que d'ajouter des accommodations, la CUA offre plusieurs moyens de représenter l'information, de s'engager et de démontrer la compréhension.",
    udl_representation: "Représentation",
    udl_repr_subtitle: "(Quoi)",
    udl_repr_key: "Diverses façons de présenter l'information",
    udl_repr_item1: "✓ Textes + images + vidéos",
    udl_repr_item2: "✓ Transcriptions et sous-titres",
    udl_repr_item3: "✓ Structure claire et organisée",
    udl_repr_item4: "✓ Vocabulaire accessible",
    udl_repr_item5: "✓ Concepts clés en évidence",
    udl_repr_item6: "✓ Multilingues ou traductibles",
    udl_repr_benefits: "Bénéfices pour chacun :",
    udl_engagement: "Engagement",
    udl_engage_subtitle: "(Pourquoi)",
    udl_engage_key: "Choix et motivation variés",
    udl_engage_item1: "✓ Choix de sujets et formats",
    udl_engage_item2: "✓ Relevance au contexte réel",
    udl_engage_item3: "✓ Autonomie et contrôle",
    udl_engage_item4: "✓ Collaboration et communauté",
    udl_engage_item5: "✓ Rétroaction encourageante",
    udl_engage_item6: "✓ Défi adapté au niveau",
    udl_engage_benefits: "Bénéfices pour chacun :",
    udl_expression: "Expression",
    udl_expr_subtitle: "(Comment)",
    udl_expr_key: "Multiples façons de montrer la compréhension",
    udl_expr_item1: "✓ Examens : écrit, oral, pratique",
    udl_expr_item2: "✓ Portfolios et projets",
    udl_expr_item3: "✓ Présentations variées",
    udl_expr_item4: "✓ Technologie d'assistance",
    udl_expr_item5: "✓ Temps & délais flexibles",
    udl_expr_item6: "✓ Scaffolding et accompagnement",
    udl_expr_benefits: "Bénéfices pour chacun :",
    udl_result: "RÉSULTAT : Accès égal, Apprentissage significatif, Participation pleine",
    udl_explanation: "La CUA en pratique : Au lieu de concevoir pour le \"case moyen\" puis d'ajouter des accommodations, on conçoit d'emblée pour la diversité. Par exemple : offrir un cours en format texte ET vidéo ET audio, permettre les réponses écrites, orales et graphiques, donner du choix dans les sujets et les délais. Cela bénéficie à TOUS les étudiants, pas seulement ceux en situation de handicap.",
    
    // Pedagogy page
    pedagogy_desc: "Découvrez les pratiques pédagogiques pour une inclusivité maximale",
    pedagogy_ppt_desc: "Créer des présentations PowerPoint accessibles",
    pedagogy_rules_desc: "Établir des règles inclusives et transparentes",
    pedagogy_content_desc: "Structurer le contenu de manière inclusive",
    pedagogy_moodle_desc: "Optimiser l'utilisation de Moodle pour l'inclusion",

    
    // Gamification elements
    gamification_definition_title: "Qu'est-ce que la gamification ?",
    gamification_definition: "La gamification est l'application de mécaniques et fondamentaux du jeu dans des contextes non ludiques, notamment l'éducation. Elle transmet un sentiment de progression, de récompense et de communauté qui augmente l'engagement et la motivation de l'apprenant.",
    gamification_benefits: "Pour les étudiants neurodivergents, la gamification offre des avantages considérables : retours immédiats et explicites, structures claires, autonomie progressive, et reconnaissance des accomplissements. Elle transforme les défis académiques en expériences motivantes et accessibles.",
    gamification_points_name: "Points",
    gamification_points_title: "Points - Récompense quantifiée",
    gamification_points_text: "Les points récompensent chaque action ou réussite. Ils offrent une gratification immédiate et une mesure tangible de la progression. Les étudiants neurodivergents bénéficient particulièrement du retour chiffré qui rend les progrès visibles et concrets.",
    gamification_badges_name: "Badges",
    gamification_badges_title: "Badges - Symboles d'accomplissement",
    gamification_badges_text: "Les badges sont des symboles visuels qui célèbrent les accomplissements spécifiques. Ils créent un sentiment d'identité et de fierté. Les étudiants peuvent les collectionner et les afficher, ce qui renforce l'estime de soi et la motivation.",
    gamification_leaderboard_name: "Classements",
    gamification_leaderboard_title: "Classements - Visualiser la compétition",
    gamification_leaderboard_text: "Les classements montrent le rang des étudiants par rapport aux autres. Cela crée une saine compétition et une motivation supplémentaire. À utiliser avec prudence pour les étudiants anxieux : proposer aussi des alternatives coopératives.",
    gamification_levels_name: "Niveaux",
    gamification_levels_title: "Niveaux - Progression visible",
    gamification_levels_text: "Les niveaux marquent une progression tangible et gratifiante. Chaque nouveau niveau est une victoire claire. Les étudiants autistes et TDAH apprécient particulièrement cette mesure concrète du progrès.",
    gamification_quests_name: "Défis/Quêtes",
    gamification_quests_title: "Défis/Quêtes - Structurer l'apprentissage",
    gamification_quests_text: "Les défis ou quêtes offrent des objectifs clairs et des étapes bien définies. Ils transforment les tâches complexes en petites missions gérables. C'est particulièrement utile pour les étudiants TDAH qui ont besoin de structure et de clarté.",
    gamification_progress_name: "Progression",
    gamification_progress_title: "Progression - Mesure visuelle du chemin",
    gamification_progress_text: "Afficher le progrès de manière visuelle (barres, pourcentages) aide les étudiants à comprendre où ils en sont et ce qui reste à faire. C'est crucial pour les neurodivergents qui bénéficient des représentations visuelles.",
    gamification_narrative_name: "Narration",
    gamification_narrative_title: "Narration - Donner du sens",
    gamification_narrative_text: "Une histoire ou un contexte narratif donne une signification plus profonde aux activités. Les étudiants ne font pas seulement des exercices, ils progressent dans une quête ou une aventure. Cela améliore l'engagement intrinsèque.",
    gamification_rewards_name: "Récompenses",
    gamification_rewards_title: "Récompenses - Célébrer les succès",
    gamification_rewards_text: "Les récompenses tangibles (bonus, contenus débloqués, privilèges) créent une source de motivation extrinsèque puissante. Elles marquent et célèbrent les succès, renforçant la motivation à continuer progresser.",
    gamification_feedback_name: "Feedback",
    gamification_feedback_title: "Feedback - Retours immédiats",
    gamification_feedback_text: "Les retours immédiats et explicites montrent à l'étudiant exactement où il en est. C'est crucial pour les neurodivergents qui ont besoin de clarté et de structure. Les sons, animations ou messages affirmatifs renforcent les comportements positifs.",
    gamification_collections_name: "Collections",
    gamification_collections_title: "Collections - Motiver par la complétion",
    gamification_collections_text: "Les collections regroupent des éléments à rassembler (badges, objets, items). Le plaisir de compléter une collection est une source de motivation puissante et engendra la persévérance. C'est un mécanisme d'engagement qui fonctionne bien pour tous les neurotypes.",
    
    // New Gamification Elements (6 additional)
    gamification_avatars_name: "Avatars",
    gamification_avatars_title: "Avatars - Identité personnalisée",
    gamification_avatars_text: "Les avatars permettent aux étudiants de créer une représentation personnalisée. Cela renforce l'engagement personnel et le sentiment d'appartenance à la communauté. Les avatars augmentent l'autonomie et le 'ownership'.",
    gamification_boosts_name: "Boosts",
    gamification_boosts_title: "Boosts - Pouvoirs temporaires",
    gamification_boosts_text: "Les boosts sont des pouvoirs temporaires qui amplifient les points ou accélèrent la progression. Ils créent des pics de satisfaction émotionnelle et des moments de victoire impactants.",
    gamification_challenges_name: "Défis",
    gamification_challenges_title: "Défis - Objectifs structurés",
    gamification_challenges_text: "Les défis offrent des objectifs de différentes difficultés. Ils structurent l'apprentissage et permettent de choisir son niveau de challenge. Cette progression crée l'état de 'flow'.",
    gamification_streaks_name: "Séries",
    gamification_streaks_title: "Séries - Continuité récompensée",
    gamification_streaks_text: "Les séries récompensent la continuité. Chaque jour prolonge la série et crée une habitude positive. Augmente les retours réguliers sur la plateforme.",
    gamification_trophies_name: "Trophées",
    gamification_trophies_title: "Trophées - Prestige et honneur",
    gamification_trophies_text: "Les trophées célèbrent les grands accomplissements. Plus prestigieux que les badges. Créent un sentiment d'honneur et visible status social.",
    gamification_unlockables_name: "Déverrouillables",
    gamification_unlockables_title: "Déverrouillables - Découvertes progressives",
    gamification_unlockables_text: "Les contenus déverrouillables sont révélés progressivement. Crée de l'anticipation et maintient l'engagement à long terme. Encourage l'exploration naturelle.",
    
    // Common UI texts for sources
    sources_button: "📚 Sources",
    sources_copy: "Copier",
    sources_copied: "✓ Copié!",
    
    // Engagement page
    engage_desc: "Stratégies pour favoriser l'engagement et la motivation",
    engagement_gamification_desc: "Utiliser les éléments de jeu pour engager les étudiants",
    engagement_quiz_desc: "Créer des quiz efficaces pour l'apprentissage",
    
    // Quiz Applications Section
    quiz_apps_title: "Applications de quiz gamifiées",
    quiz_apps_desc: "Découvrez les meilleures plateformes pour créer des quiz engageants",
    
    quiz_kahoot_name: "Kahoot!",
    quiz_kahoot_title: "Kahoot! - Quiz en direct",
    quiz_kahoot_text: "Plateforme de quiz en direct à base de jeu. Les étudiants répondent sur leurs appareils tandis que les réponses s'affichent en temps réel à l'écran. Fonction idéale pour l'engagement immédiat.",
    
    quiz_quizlet_live_name: "Quizlet Live",
    quiz_quizlet_live_title: "Quizlet Live - Quiz collaboratif",
    quiz_quizlet_live_text: "Mode collaboratif basé sur les équipes. Les étudiants travaillent ensemble pour répondre à des questions flashcard. Combine la compétition et la collaboration.",
    
    quiz_gimkit_name: "Gimkit",
    quiz_gimkit_title: "Gimkit - Quiz avec économie",
    quiz_gimkit_text: "Quiz gamifié avec système d'économie virtuelle. Les bons réponses gagnent une devise, créant une motivation financière dans le jeu.",
    
    quiz_blooket_name: "Blooket",
    quiz_blooket_title: "Blooket - Quiz en jeu",
    quiz_blooket_text: "Fusion entre quiz et jeux de combat au tour par tour. Les réponses correctes permettent aux personnages d'attaquer. Très engageant visuellement.",
    
    quiz_quizizz_name: "Quizizz",
    quiz_quizizz_title: "Quizizz - Quiz asynchrone",
    quiz_quizizz_text: "Quiz que les étudiants peuvent faire à leur rythme en dehors du cours. Offre des rapports détaillés et des retours individualisés.",
    
    quiz_sporcle_name: "Sporcle",
    quiz_sporcle_title: "Sporcle - Quiz de connaissances",
    quiz_sporcle_text: "Quiz basés sur la saisie et la cartographie. Les utilisateurs remplissent les réponses sous pression du temps, créant une dynamique de compétition.",
    
    quiz_duolingo_name: "Duolingo",
    quiz_duolingo_title: "Duolingo - Apprentissage ludique",
    quiz_duolingo_text: "Leçons courtes avec mini-quiz gamifiés. Utilise des streaks, des XP, et des niveaux pour maintenir la motivation quotidienne.",
    
    quiz_classcraft_name: "Classcraft",
    quiz_classcraft_title: "Classcraft - RPG éducatif",
    quiz_classcraft_text: "Plateforme RPG pour toute la classe. Les quizzes et les tâches permettent aux étudiants de progresser en tant qu'aventuriers dans un monde fantastique.",
    
    // Quiz Game Elements Section
    quiz_elements_title: "Éléments de jeu dans les quiz",
    quiz_elements_desc: "Composants clés qui rendent les quiz engageants",
    
    quiz_immediate_feedback_name: "Retours immédiats",
    quiz_immediate_feedback_title: "Retours immédiats - Correction instantanée",
    quiz_immediate_feedback_text: "L'étudiant sait immédiatement s'il a raison ou tort. Les retours instantanés renforce l'apprentissage et maintiennent l'engagement.",
    
    quiz_time_pressure_name: "Pression temporelle",
    quiz_time_pressure_title: "Pression temporelle - Limites de temps",
    quiz_time_pressure_text: "Avoir un minuteur crée une urgence et une tension positive. Augmente la concentration et prévient le relâchement.",
    
    quiz_leaderboards_quiz_name: "Classements",
    quiz_leaderboards_quiz_title: "Classements - Visibilité des performances",
    quiz_leaderboards_quiz_text: "Afficher les classements montre les meilleurs performeurs. Crée une externalisation de la motivation, mais demande prudence pour les anxieux.",
    
    quiz_progress_bars_name: "Barres de progression",
    quiz_progress_bars_title: "Barres de progression - Mesure du chemin",
    quiz_progress_bars_text: "Visualiser le nombre de réponses restantes aide les étudiants neurodivergents à gérer leur charge cognitive.",
    
    quiz_animations_name: "Animations visuelles",
    quiz_animations_title: "Animations visuelles - Engagement émotionnel",
    quiz_animations_text: "Les animations lors des réponses (explosion, célébration) crée une satisfaction émotionnelle et renforce les souvenirs positifs.",
    
    quiz_power_ups_name: "Power-ups",
    quiz_power_ups_title: "Power-ups - Bonus temporaires",
    quiz_power_ups_text: "Items spéciaux qui donnent des avantages temporaires (aide, temps extra). Ajoutent un élément stratégique au quiz.",
    
    quiz_streaks_quiz_name: "Séries de réussite",
    quiz_streaks_quiz_title: "Séries de réussite - Chaînes de victoires",
    quiz_streaks_quiz_text: "Chaque bonne réponse prolonge une série. Crée une habitude de participer et récompense la consistance.",
    
    quiz_sound_effects_name: "Effets sonores",
    quiz_sound_effects_title: "Effets sonores - Retours auditifs",
    quiz_sound_effects_text: "Sons pour les bonnes/mauvaises réponses. Aide les utilisateurs malvoyants et crée une expérience multisensorielle.",
    
    quiz_achievements_name: "Réalisations",
    quiz_achievements_title: "Réalisations - Jalons spéciaux",
    quiz_achievements_text: "Badges pour diverses réalisations (parfait 100%, répondu rapide, etc.). Crée des objectifs secondaires.",
    
    // IA page
    ia_desc: "Découvrez les applications de l'IA dans l'éducation inclusive",
    
    // Accessibility sidebar
    accessibility: "Accessibilité",
    font_size: "Taille police",
    font_family: "Police",
    font_default: "Défaut",
    font_dyslexia: "Dyslexie-friendly",
    font_sans: "Sans-serif",
    font_serif: "Serif",
    dark_mode: "Mode nuit",
    falc: "FALC (Facile À Lire et Comprendre)",
    reading_ruler: "Règle de lecture",
    line_spacing: "Espacement des lignes",
    reset: "Réinitialiser",
    
    // Comparison modal
    comparison_title: "Comparer deux applications",
    comparison_select_apps: "Sélectionnez deux applications à comparer",
    comparison_first_app: "Première application",
    comparison_second_app: "Deuxième application",
    comparison_analyze: "Analyser et comparer",
    comparison_results: "Résultats de la comparaison",
    comparison_summary: "Résumé",
    comparison_winner: "Gagnant",
    vs: "VS",
    
    // Accessibility evaluation criteria (Technology Acceptance Model)
    comparison_criterion_academicAccessibility: "Améliore significativement mon accessibilité académique",
    comparison_criterion_fullParticipation: "M'aide à participer pleinement aux activités",
    comparison_criterion_easeOfUse: "Est facile à utiliser pour moi",
    comparison_criterion_adaptableInterface: "Interface adaptable à mes besoins",
    comparison_criterion_assistanceTechnology: "Fonctionne avec technologies d'assistance",
    comparison_criterion_documentation: "Documentation d'accessibilité claire",
    comparison_criterion_positiveAttitude: "J'aime utiliser cet outil",
    comparison_criterion_dataSecurity: "J'ai confiance en la sécurité des données",
    comparison_criterion_continuedUse: "Je continuerai probablement à l'utiliser",
    comparison_criterion_recommendation: "Je le recommanderais à d'autres",
    
    // Footer
    legal: "Mentions légales",
    footer_legal: "Lire les mentions légales",
    legal_text: "À remplir selon vos besoins légaux",
    contact: "Contact",
    footer_contact: "Nous contacter",
    contact_text: "Formulaire de contact à remplir",
    social: "Réseaux sociaux",
    
    // Breadcrumb
    breadcrumb_home: "Accueil",
    engagement: "Engagement",
    
    // PowerPoint Advice
    ppt_advice_pagenum: "1. Insérer le numéro de page",
    ppt_advice_breadcrumb: "2. Insérer un fil d'Ariane",
    ppt_advice_image: "3. Insérer une seule image par slide",
    ppt_pagenum_title: "Numéro de page",
    ppt_pagenum_text: "Insérer un numéro de page à chaque slide aide les étudiants à savoir où ils en sont dans la présentation. Cela est particulièrement utile pour les personnes ayant des troubles de l'attention ou de la mémoire de travail.",
    ppt_breadcrumb_title: "Fil d'Ariane",
    ppt_breadcrumb_text: "Un fil d'Ariane (ex: 'Section 3 > Sous-section 2') permet de toujours savoir où on est dans la structure de la présentation. Cela réduit la charge cognitive et aide à la navigation.",
    ppt_image_title: "Une image par slide",
    ppt_image_text: "Limiter le nombre d'images à une par slide évite la surcharge visuelle et améliore la compréhension. Les images doivent être pertinentes et avoir une description textuelle.",
    
    // Rules Advice
    rules_advice_leave: "1. Sortir de cours sans le demander",
    rules_advice_headphones: "2. Porter un casque audio de protection",
    rules_advice_vouvoiement: "3. Préciser vouvoiement/tutoiement",
    rules_leave_title: "Liberté de mouvement",
    rules_leave_text: "Permettre aux étudiants de sortir sans demander réduit l'anxiété et facilite la gestion de besoins sensoriels ou médicaux. C'est une accommodation importante pour les personnes avec troubles de l'attention ou autisme.",
    rules_headphones_title: "Casque de protection auditive",
    rules_headphones_text: "Autoriser l'usage d'un casque audio ou de bouchons auditifs aide les personnes sensibles aux bruits à mieux se concentrer. C'est une stratégie d'adaptation sensorielle essentielle pour les neurodivergents.",
    rules_vouvoiement_title: "Clarifier le ton",
    rules_vouvoiement_text: "Clarifier dès le début si on vouvoie ou on tutoie réduit l'ambiguïté sociale. Cette clarification est bénéfique pour les personnes ayant des difficultés avec les codes sociaux implicites.",
    
    // Digital Applications Page
    digital_apps: "Applications numériques",
    app_learning_title: "Outils numériques pour l'apprentissage",
    app_learning_desc: "Découvrez les meilleures applications pour optimiser votre prise de notes, vos devoirs et votre étude.",
    app_communication_title: "Outils numériques pour la communication et les interactions",
    app_communication_desc: "Applications facilitant la connexion avec vos pairs et améliorer vos interactions sociales et académiques.",
    app_executive_title: "Outils numériques pour les capacités et fonctions exécutives",
    app_executive_desc: "Applications aidant à la gestion du temps, à la concentration et à l'organisation des tâches pour améliorer votre productivité.",
    
    // Learning Tools
    app_myhomework_name: "myHomework",
    app_myhomework_title: "myHomework: Gestion des devoirs",
    app_myhomework_desc: "Application intuitive pour suivre et organiser vos devoirs, projets et échéances. Permet de recevoir des reminders et de synchroniser vos devoirs sur tous vos appareils.",
    
    app_penultimate_name: "Penultimate",
    app_penultimate_title: "Penultimate: Notes manuscrites",
    app_penultimate_desc: "Application pour iPad permettant de prendre des notes manuscrites naturelles, idéale pour les cours et annotations. Offre une expérience d'écriture au stylet fluide avec conversion en texte.",
    
    app_evernote_name: "Evernote",
    app_evernote_title: "Evernote: Organisation des notes",
    app_evernote_desc: "Plateforme complète de prise de notes avec synchronisation cloud. Organize vos notes dans des carnets, les rechercher facilement, et ajouter des images, des enregistrements et des documents.",
    
    app_onenote_name: "OneNote",
    app_onenote_title: "OneNote: Notes collaboratives",
    app_onenote_desc: "Application Microsoft complète pour organiser vos notes, esquisses et captures. Permet la collaboration en temps réel avec vos collègues et l'intégration avec d'autres outils Microsoft.",
    
    app_anki_name: "Anki",
    app_anki_title: "Anki: Cartes de mémorisation",
    app_anki_desc: "Outil puissant de révision par répétition espacée. Créez des cartes de révision personnalisées pour mémoriser efficacement des concepts, du vocabulaire ou des données complexes.",
    
    app_quizlet_name: "Quizlet",
    app_quizlet_title: "Quizlet: Quiz et flashcards",
    app_quizlet_desc: "Plateforme collaborative pour créer et étudier avec des flashcards. Permet de tester vos connaissances avec des quiz, des jeux d'apprentissage et d'accéder à des sets créés par d'autres utilisateurs.",
    
    app_notion_name: "Notion",
    app_notion_title: "Notion: Espace personnel",
    app_notion_desc: "Outil tout-en-un pour organiser votre vie académique. Créez des bases de données, des wikis, des calendriers et des tableaux de bord pour centraliser vos notes, projets et planning.",
    
    app_zotero_name: "Zotero",
    app_zotero_title: "Zotero: Références bibliographiques",
    app_zotero_desc: "Gestionnaire de références gratuit et open-source. Collectez, organisez et citez vos sources académiques. Fonctionne bien avec Word et Google Docs pour insérer des citations directement.",
    
    app_mendeley_name: "Mendeley",
    app_mendeley_title: "Mendeley: Recherche académique",
    app_mendeley_desc: "Plateforme complète pour gérer vos articles de recherche et vos références. Permet de découvrir des publications pertinentes, collaborer et générer automatiquement des bibliographies.",
    
    app_feynman_name: "Feynman",
    app_feynman_title: "Feynman: Apprentissage par explication",
    app_feynman_desc: "Application utilisant la méthode Feynman pour apprendre. Vous expliquez les concepts avec vos propres mots, ce qui renforce votre compréhension et identifie les lacunes dans vos connaissances.",
    
    // Communication Tools
    app_sitwithus_name: "Sit with Us",
    app_sitwithus_title: "Sit with Us: Connexions sociales",
    app_sitwithus_desc: "Application facilitant les rencontres entre étudiants. Permet de trouver une table à la cafétéria, se faire de nouveaux amis et créer un sentiment d'appartenance au campus.",
    
    app_circleof6_name: "Circle of 6",
    app_circleof6_title: "Circle of 6: Réseau de soutien",
    app_circleof6_desc: "Application pour maintenir un réseau de soutien personnel. Permet de partager rapidement où vous allez avec vos amis de confiance et demander de l'aide si besoin.",
    
    app_slack_name: "Slack",
    app_slack_title: "Slack: Communication d'équipe",
    app_slack_desc: "Plateforme de communication professionnelle pour les groupes de projet. Organisez vos conversations par canaux, partagez des fichiers et intégrez d'autres outils.",
    
    app_discord_name: "Discord",
    app_discord_title: "Discord: Communication de groupe",
    app_discord_desc: "Plateforme de communication gratuite avec texte, voix et vidéo. Excellente pour les groupes d'étude, créer des serveurs pour vos cours et maintenir des conversations engageantes.",
    
    app_teams_name: "Microsoft Teams",
    app_teams_title: "Microsoft Teams: Collaboration",
    app_teams_desc: "Suite complète Microsoft pour la collaboration. Vidéoconférence, messagerie instantanée, partage de fichiers avec intégration totale avec Office 365.",
    
    app_zoom_name: "Zoom",
    app_zoom_title: "Zoom: Vidéoconférence",
    app_zoom_desc: "Plateforme de vidéoconférence populaire et fiable. Parfait pour les cours en ligne, les réunions de groupe et les présentations avec mise en écran partagé.",
    
    app_googlemeet_name: "Google Meet",
    app_googlemeet_title: "Google Meet: Réunion vidéo",
    app_googlemeet_desc: "Service de vidéoconférence Google intégré à votre environnement universitaire. Facile d'accès directement depuis Google Classroom ou Calendar.",
    
    app_canva_name: "Canva",
    app_canva_title: "Canva: Création collaborative",
    app_canva_desc: "Outil de design graphique simplifié pour créer des présentations, affiches et documents. Travailez en équipe sur des designs communs sans besoin de logiciels complexes.",
    
    app_padlet_name: "Padlet",
    app_padlet_title: "Padlet: Mur collaboratif",
    app_padlet_desc: "Espace numérique collaboratif où tous peuvent partager les idées. Parfait pour les brainstorms, les retours de groupe et la création collaborative de contenu.",
    
    app_miro_name: "Miro",
    app_miro_title: "Miro: Tableau blanc infini",
    app_miro_desc: "Espace numérique illimité pour la collaboration visuelle. Créez des diagrammes, des mind maps et des workflows collaboratifs en équipe, idéal pour le brainstorming et la planification.",
    
    // Executive Function Tools
    app_habitica_name: "Habitica",
    app_habitica_title: "Habitica: Gamification des tâches",
    app_habitica_desc: "Transformez votre vie en jeu RPG. Créez des quêtes pour vos tâches, gagnez de l'expérience en accomplissant vos devoirs et objectifs. Motivant et ludique pour rester productif.",
    
    app_befocused_name: "Be Focused",
    app_befocused_title: "Be Focused: Technique Pomodoro",
    app_befocused_desc: "Minuteur Pomodoro simple et efficace. Travaillez par intervalles de 25 minutes avec des pauses. Aide à maintenir la concentration et à éviter la procrastination.",
    
    app_forest_name: "Forest",
    app_forest_title: "Forest: Focus avec arbres virtuels",
    app_forest_desc: "Application engageante où vous plantez un arbre virtuel quand vous travaillez. Si vous quittez l'app, l'arbre meurt. Accumuleez une forêt et contribuez à la plantation d'arbres réels.",
    
    app_rescuetime_name: "RescueTime",
    app_rescuetime_title: "RescueTime: Suivi de productivité",
    app_rescuetime_desc: "Outil qui suivi automatiquement votre temps sur différents appareils. Analysez vos habitudes de travail avec des rapports détaillés et identifiez comment améliorer votre productivité.",
    
    app_todoist_name: "Todoist",
    app_todoist_title: "Todoist: Gestion de tâches",
    app_todoist_desc: "Application puissante pour organiser vos tâches avec priorités, dates d'échéance et sous-projets. Synchronise entre tous vos appareils et aide à prioriser votre travail.",
    
    app_toggl_name: "Toggl",
    app_toggl_title: "Toggl: Suivi de temps",
    app_toggl_desc: "Outil simple pour suivre le temps consacré à chaque tâche. Crée des rapports détaillés pour comprendre comment vous dépensez votre temps et où améliorer votre efficacité.",
    
    app_brainfocus_name: "Brain Focus",
    app_brainfocus_title: "Brain Focus: Pomodoro avancé",
    app_brainfocus_desc: "Minuteur Pomodoro avec intervalles personnalisables et blocage de distractions. Comprend des sons de fond, des notifications et statistiques pour suivre votre progrès.",
    
    app_mystudylife_name: "My Study Life",
    app_mystudylife_title: "My Study Life: Planner étudiant",
    app_mystudylife_desc: "Application complète de planification pour les étudiants. Organisez vos cours, devoirs, tâches et examens dans une interface calendrier conviviale.",
    
    app_clockify_name: "Clockify",
    app_clockify_title: "Clockify: Minuteur multifonctions",
    app_clockify_desc: "Outil gratuit pour suivre le temps avec interface simple. Crée des rapports sur comment vous dépensez votre temps académique et professionnel.",
    
    app_coldturkey_name: "Cold Turkey",
    app_coldturkey_title: "Cold Turkey: Blocage de distractions",
    app_coldturkey_desc: "Outil puissant pour bloquer les sites et applications distrayants pendant vos sessions d'étude. Force la concentration en rendant impossible l'accès aux distractions.",
    
    // IA SECTION
    ia_practices_title: "Bonnes pratiques d'enseignement et d'apprentissage avec l'IA",
    ia_practices_desc: "Explorez les meilleures façons d'intégrer l'IA générative pour améliorer votre enseignement et l'apprentissage étudiant.",
    
    ia_practice_content_name: "Génération de contenu",
    ia_practice_content_title: "Générer du contenu pédagogique avec l'IA",
    ia_practice_content_desc: "Utilisez l'IA pour créer rapidement des supports de cours, des exemples et des explications adaptées à votre domaine. Gagnez du temps sur la création de contenu tout en enrichissant vos ressources.",
    
    ia_practice_feedback_name: "Rétroaction personnalisée",
    ia_practice_feedback_title: "Fournir une rétroaction personnalisée à l'échelle",
    ia_practice_feedback_desc: "L'IA peut analyser les travaux étudiants et fournir des commentaires personnalisés et détaillés instantanément, même pour les grandes classes.",
    
    ia_practice_adaptive_name: "Apprentissage adaptatif",
    ia_practice_adaptive_title: "Créer des parcours d'apprentissage adaptatifs",
    ia_practice_adaptive_desc: "Utilisez l'IA pour adapter le contenu au rythme et au style d'apprentissage de chaque étudiant. Chacun peut progresser à son propre rythme.",
    
    ia_practice_quiz_name: "Création de quiz",
    ia_practice_quiz_title: "Générer automatiquement des quiz et des évaluations",
    ia_practice_quiz_desc: "L'IA peut générer des questions de quiz, des exercices pratiques et des cas d'étude basés sur votre contenu pédagogique.",
    
    ia_practice_accessibility_name: "Support d'accessibilité",
    ia_practice_accessibility_title: "Améliorer l'accessibilité avec l'IA",
    ia_practice_accessibility_desc: "L'IA peut générer des transcriptions, des résumés en FALC, des descriptions d'images et des alternatives textuelles pour inclure tous les étudiants.",
    
    ia_practice_differentiation_name: "Différenciation",
    ia_practice_differentiation_title: "Différencier l'enseignement facilement",
    ia_practice_differentiation_desc: "Créez facilement plusieurs versions de vos supports adaptés à différents niveaux et styles d'apprentissage avec l'aide de l'IA.",
    
    ia_practice_summarization_name: "Résumés automatiques",
    ia_practice_summarization_title: "Générer automatiquement des résumés de cours",
    ia_practice_summarization_desc: "Transformez vos cours longs en résumés concis que les étudiants peuvent utiliser pour l'étude et la révision.",
    
    ia_practice_examples_name: "Exemples et cas d'étude",
    ia_practice_examples_title: "Générer des exemples et cas d'étude pertinents",
    ia_practice_examples_desc: "L'IA peut créer des exemples concrets et des cas d'étude basés sur le contexte réel pour illustrer vos concepts.",
    
    ia_practice_study_planning_name: "Planification d'étude",
    ia_practice_study_planning_title: "Créer des plans d'étude personnalisés",
    ia_practice_study_planning_desc: "Générez des plans d'étude adaptés aux objectifs et au niveau de chaque étudiant.",
    
    ia_practice_detection_name: "Détection des difficultés",
    ia_practice_detection_title: "Détecter les difficultés d'apprentissage rapidement",
    ia_practice_detection_desc: "L'IA peut analyser les modèles de performance pour identifier les étudiants qui pourraient avoir besoin de soutien supplémentaire.",
    
    ia_tools_title: "10 IA pour réussir académiquement",
    ia_tools_desc: "Découvrez les meilleures IA pour améliorer votre rédaction, votre compréhension, votre productivité et votre réussite académique.",
    
    ia_chatgpt_name: "ChatGPT",
    ia_chatgpt_title: "ChatGPT: Assistant IA Général",
    ia_chatgpt_desc: "Assistant IA polyvalent pour rédiger des essais, expliquer des concepts, brainstormer des idées et réviser votre travail. Parfait pour la plupart des tâches académiques.",
    
    ia_claude_name: "Claude",
    ia_claude_title: "Claude: Analyse Approfondie",
    ia_claude_desc: "Assistant IA capable de traiter des textes longs et réaliser des analyses nuancées. Excellent pour les travaux de recherche complexes et les analyses critiques.",
    
    ia_perplexity_name: "Perplexity AI",
    ia_perplexity_title: "Perplexity: Recherche Académique",
    ia_perplexity_desc: "Moteur de recherche alimenté par l'IA qui trouve les sources académiques récentes et fournit des réponses citées avec références.",
    
    ia_grammarly_name: "Grammarly",
    ia_grammarly_title: "Grammarly: Vérifications Linguistiques",
    ia_grammarly_desc: "Correcteur grammatical et stylistique avancé. Améliore la clarté de vos textes, vérifie le plagiat et fournit des suggestions de rédaction.",
    
    ia_quillbot_name: "Quillbot",
    ia_quillbot_title: "Quillbot: Réécriture et Paraphrase",
    ia_quillbot_desc: "Outil pour reformuler vos phrases et améliorer votre style d'écriture. Aide à clarifier les idées complexes et à varier le vocabulaire.",
    
    ia_copilot_name: "Copilot",
    ia_copilot_title: "Copilot: Assistant Microsoft",
    ia_copilot_desc: "Assistant IA de Microsoft intégré à Windows et Office. Utile pour rédiger avec Word, créer des présentations avec PowerPoint et analyser des données.",
    
    ia_gamma_name: "Gamma",
    ia_gamma_title: "Gamma: Créateur de Présentations",
    ia_gamma_desc: "Créez rapidement des présentations professionnelles via l'IA. Idéal pour transformer vos notes en slideshows polies en quelques secondes.",
    
    ia_midjourney_name: "Midjourney",
    ia_midjourney_title: "Midjourney: Génération d'Images",
    ia_midjourney_desc: "Générez des images personnalisées à partir de descriptions textuelles. Parfait pour les présentations, les projets visuels et les illustrations.",
    
    ia_tutoring_name: "Tutoring AI",
    ia_tutoring_title: "Tutoring AI: Enseignement Personnalisé",
    ia_tutoring_desc: "Tuteur IA qui explique les concepts, pose des questions pour vérifier la compréhension et s'adapte à votre rythme d'apprentissage.",
    
    ia_consensus_name: "Consensus",
    ia_consensus_title: "Consensus: Recherche Scientifique",
    ia_consensus_desc: "Moteur de recherche scientifique alimenté par l'IA. Trouvez des articles de recherche évalués par les pairs et obtenez des synthèses basées sur la preuve.",
  },
  
  en: {
    // Navigation
    home: "Home & News",
    pedagogy: "Inclusive Pedagogy",
    pedagogy_ppt: "PowerPoint",
    pedagogy_rules: "Course Rules",
    pedagogy_content: "Course Content",
    pedagogy_moodle: "Moodle",
    engage: "Engage Your Students",
    engage_gamification: "Gamification",
    engagement_gamification: "Gamification",
    engagement_gamification_desc: "Use game elements to engage students",
    engage_quiz: "Quiz",
    engagement: "Engagement",
    digital_apps: "Digital Applications",
    ia: "Artificial Intelligence",
    
    // Languages
    lang_fr: "Français",
    lang_en: "English",
    lang_es: "Español",
    
    // Home page
    home_title: "Welcome to UniAccess",
    home_description: "Building an inclusive university for all",
    home_text: "UniAccess provides resources and inclusive pedagogical practices to enable all students to succeed, particularly those with neurodevelopmental disorders. Explore our different sections to discover how to create a welcoming and accessible learning environment.",
    
    // CIF Section
    cif_title: "International Classification of Functioning (ICF)",
    cif_subtitle: "Understanding inclusion through functioning rather than diagnosis",
    cif_intro: "The ICF is a biopsychosocial model that goes beyond medical diagnosis. It considers the interaction between health condition, body functions, activities, participation and environment. This holistic approach places accommodations and accessibility at the heart of inclusion.",
    cif_example_title: "Example: ASU Student at University",
    cif_example_desc: "Here's how the ICF model applies to optimize the success of a student with Autism Spectrum Disorder.",
    cif_health: "Sensory Disorders\n(hypersensitivity to noise)",
    cif_functions: "Body Functions",
    cif_activities: "Academic Activities",
    cif_participation: "Participation",
    cif_deficiencies: "Deficiencies\n(Increased auditory sensitivity)",
    cif_activity_limits: "Activity Limitations\n(Difficulty in noisy lecture halls)",
    cif_participation_limits: "Participation Limitations\n(Class absence, social isolation)",
    cif_environmental: "Environmental Factors",
    cif_environmental_content: "Accommodations: hearing protectors, alternative classrooms, online attendance option",
    cif_personal: "Personal Factors",
    cif_personal_content: "Strengths: deep specific interests, analytical thinking, academic intelligence",
    cif_outcome: "✓ Academic Success\n✓ Better Participation\n✓ Improved Quality of Life",
    cif_select_profile: "Select a profile to see how the model adapts:",
    cif_profile_tsa: "ASU (Autism)",
    cif_profile_tdah: "ADHD",
    cif_profile_dyslexia: "Dyslexia",
    cif_profile_dyscalculia: "Dyscalculia",
    
    // UDL Section (Universal Design for Learning)
    udl_title: "Universal Design for Learning (UDL)",
    udl_subtitle: "Accessibility by design, not addition",
    udl_intro: "Universal Design for Learning (UDL) is a proactive approach that designs courses to be accessible to all people from the start. Rather than adding accommodations afterward, UDL provides multiple means of representing information, engaging, and demonstrating understanding.",
    udl_representation: "Representation",
    udl_repr_subtitle: "(What)",
    udl_repr_key: "Multiple ways to present information",
    udl_repr_item1: "✓ Text + images + videos",
    udl_repr_item2: "✓ Transcripts and captions",
    udl_repr_item3: "✓ Clear and organized structure",
    udl_repr_item4: "✓ Accessible vocabulary",
    udl_repr_item5: "✓ Key concepts highlighted",
    udl_repr_item6: "✓ Multilingual or translatable",
    udl_repr_benefits: "Benefits for all:",
    udl_engagement: "Engagement",
    udl_engage_subtitle: "(Why)",
    udl_engage_key: "Varied choice and motivation",
    udl_engage_item1: "✓ Choice of topics and formats",
    udl_engage_item2: "✓ Relevance to real context",
    udl_engage_item3: "✓ Autonomy and control",
    udl_engage_item4: "✓ Collaboration and community",
    udl_engage_item5: "✓ Encouraging feedback",
    udl_engage_item6: "✓ Challenge adapted to level",
    udl_engage_benefits: "Benefits for all:",
    udl_expression: "Expression",
    udl_expr_subtitle: "(How)",
    udl_expr_key: "Multiple ways to demonstrate understanding",
    udl_expr_item1: "✓ Exams: written, oral, practical",
    udl_expr_item2: "✓ Portfolios and projects",
    udl_expr_item3: "✓ Varied presentations",
    udl_expr_item4: "✓ Assistive technology",
    udl_expr_item5: "✓ Flexible time & deadlines",
    udl_expr_item6: "✓ Scaffolding and support",
    udl_expr_benefits: "Benefits for all:",
    udl_result: "OUTCOME: Equal access, Meaningful learning, Full participation",
    udl_explanation: "UDL in practice: Instead of designing for the \"average case\" then adding accommodations, we design for diversity from the start. For example: offer a course in text AND video AND audio format, allow written, oral and graphical responses, provide choice in topics and deadlines. This benefits ALL students, not just those with disabilities.",
    
    // Pedagogy page
    pedagogy_desc: "Discover pedagogical practices for maximum inclusivity",
    pedagogy_ppt_desc: "Create accessible PowerPoint presentations",
    pedagogy_rules_desc: "Establish inclusive and transparent course rules",
    pedagogy_content_desc: "Structure course content inclusively",
    pedagogy_moodle_desc: "Optimize Moodle usage for inclusion",

    
    // Gamification elements
    gamification_definition_title: "What is Gamification?",
    gamification_definition: "Gamification is the application of game mechanics and fundamentals in non-game contexts, particularly education. It conveys a sense of progression, reward, and community that increases learner engagement and motivation.",
    gamification_benefits: "For neurodivergent students, gamification offers considerable advantages: immediate and explicit feedback, clear structures, progressive autonomy, and recognition of accomplishments. It transforms academic challenges into motivating and accessible experiences.",
    gamification_points_name: "Points",
    gamification_points_title: "Points - Quantified Reward",
    gamification_points_text: "Points reward each action or success. They offer immediate gratification and a tangible measure of progress. Neurodivergent students benefit particularly from numerical feedback that makes progress visible and concrete.",
    gamification_badges_name: "Badges",
    gamification_badges_title: "Badges - Symbols of Achievement",
    gamification_badges_text: "Badges are visual symbols that celebrate specific accomplishments. They create a sense of identity and pride. Students can collect and display them, reinforcing self-esteem and motivation.",
    gamification_leaderboard_name: "Leaderboards",
    gamification_leaderboard_title: "Leaderboards - Visualize Competition",
    gamification_leaderboard_text: "Leaderboards show student rankings relative to others. This creates healthy competition and additional motivation. Use with caution for anxious students: also offer cooperative alternatives.",
    gamification_levels_name: "Levels",
    gamification_levels_title: "Levels - Visible Progression",
    gamification_levels_text: "Levels mark tangible and gratifying progression. Each new level is a clear victory. Autistic and ADHD students particularly appreciate this concrete measure of progress.",
    gamification_quests_name: "Quests/Challenges",
    gamification_quests_title: "Quests/Challenges - Structure Learning",
    gamification_quests_text: "Quests or challenges offer clear objectives and well-defined steps. They transform complex tasks into manageable missions. This is particularly useful for ADHD students who need structure and clarity.",
    gamification_progress_name: "Progress",
    gamification_progress_title: "Progress - Visual Measure of the Path",
    gamification_progress_text: "Displaying progress visually (bars, percentages) helps students understand where they are and what remains. This is crucial for neurodivergents who benefit from visual representations.",
    gamification_narrative_name: "Narrative",
    gamification_narrative_title: "Narrative - Give Meaning",
    gamification_narrative_text: "A story or narrative context gives deeper meaning to activities. Students don't just do exercises, they progress through a quest or adventure. This improves intrinsic engagement.",
    gamification_rewards_name: "Rewards",
    gamification_rewards_title: "Rewards - Celebrate Success",
    gamification_rewards_text: "Tangible rewards (bonuses, unlocked content, privileges) create a powerful source of extrinsic motivation. They mark and celebrate successes, reinforcing the motivation to continue progressing.",
    gamification_feedback_name: "Feedback",
    gamification_feedback_title: "Feedback - Immediate Returns",
    gamification_feedback_text: "Immediate and explicit feedback shows the student exactly where they stand. This is crucial for neurodivergents who need clarity and structure. Sounds, animations, or affirming messages reinforce positive behaviors.",
    gamification_collections_name: "Collections",
    gamification_collections_title: "Collections - Motivate by Completion",
    gamification_collections_text: "Collections group items to gather (badges, objects, items). The pleasure of completing a collection is a powerful motivation source and engenders perseverance. It's an engagement mechanism that works well for all neurotypes.",
    
    // New Gamification Elements (6 additional)
    gamification_avatars_name: "Avatars",
    gamification_avatars_title: "Avatars - Personalized Identity",
    gamification_avatars_text: "Avatars allow students to create a personalized representation. This strengthens personal engagement and sense of community belonging. Avatars increase autonomy and ownership.",
    gamification_boosts_name: "Boosts",
    gamification_boosts_title: "Boosts - Temporary Powers",
    gamification_boosts_text: "Boosts are temporary powers that amplify points or accelerate progression. They create peaks of emotional satisfaction and impactful victory moments.",
    gamification_challenges_name: "Challenges",
    gamification_challenges_title: "Challenges - Structured Objectives",
    gamification_challenges_text: "Challenges offer objectives of varying difficulties. They structure learning and allow choosing one's challenge level. This progression creates the state of 'flow'.",
    gamification_streaks_name: "Streaks",
    gamification_streaks_title: "Streaks - Rewarded Continuity",
    gamification_streaks_text: "Streaks reward continuity. Each day extends the streak and creates positive habits. Increases regular returns to the platform.",
    gamification_trophies_name: "Trophies",
    gamification_trophies_title: "Trophies - Prestige and Honor",
    gamification_trophies_text: "Trophies celebrate major accomplishments. More prestigious than badges. Create a sense of honor and visible social status.",
    gamification_unlockables_name: "Unlockables",
    gamification_unlockables_title: "Unlockables - Progressive Discoveries",
    gamification_unlockables_text: "Unlockable contents are revealed progressively. Creates anticipation and maintains long-term engagement. Encourages natural exploration.",
    
    // Common UI texts for sources
    sources_button: "📚 Sources",
    sources_copy: "Copy",
    sources_copied: "✓ Copied!",
    
    // Engagement page
    engage_desc: "Strategies to promote student engagement and motivation",
    engagement_gamification_desc: "Use game elements to engage students",
    engagement_quiz_desc: "Create effective quizzes for learning",
    
    // Quiz Applications Section
    quiz_apps_title: "Gamified quiz applications",
    quiz_apps_desc: "Discover the best platforms for creating engaging quizzes",
    
    quiz_kahoot_name: "Kahoot!",
    quiz_kahoot_title: "Kahoot! - Live quizzes",
    quiz_kahoot_text: "Game-based live quiz platform. Students answer on their devices while responses display in real-time on screen. Ideal for immediate engagement.",
    
    quiz_quizlet_live_name: "Quizlet Live",
    quiz_quizlet_live_title: "Quizlet Live - Collaborative quizzes",
    quiz_quizlet_live_text: "Team-based collaborative mode. Students work together to answer flashcard questions. Combines competition and collaboration.",
    
    quiz_gimkit_name: "Gimkit",
    quiz_gimkit_title: "Gimkit - Quiz with economy",
    quiz_gimkit_text: "Gamified quiz with virtual economy system. Correct answers earn virtual currency, creating financial motivation within the game.",
    
    quiz_blooket_name: "Blooket",
    quiz_blooket_title: "Blooket - Quiz in-game",
    quiz_blooket_text: "Fusion of quizzes and turn-based combat games. Correct answers allow characters to attack. Highly engaging visually.",
    
    quiz_quizizz_name: "Quizizz",
    quiz_quizizz_title: "Quizizz - Asynchronous quizzes",
    quiz_quizizz_text: "Quizzes students can take at their own pace outside of class. Offers detailed reports and individualized feedback.",
    
    quiz_sporcle_name: "Sporcle",
    quiz_sporcle_title: "Sporcle - Knowledge quizzes",
    quiz_sporcle_text: "Quizzes based on typing and mapping. Users fill in answers under time pressure, creating competitive dynamics.",
    
    quiz_duolingo_name: "Duolingo",
    quiz_duolingo_title: "Duolingo - Playful learning",
    quiz_duolingo_text: "Short lessons with gamified mini-quizzes. Uses streaks, XP, and levels to maintain daily motivation.",
    
    quiz_classcraft_name: "Classcraft",
    quiz_classcraft_title: "Classcraft - Educational RPG",
    quiz_classcraft_text: "RPG platform for entire class. Quizzes and tasks allow students to progress as adventurers in a fantasy world.",
    
    // Quiz Game Elements Section
    quiz_elements_title: "Game elements in quizzes",
    quiz_elements_desc: "Key components that make quizzes engaging",
    
    quiz_immediate_feedback_name: "Immediate feedback",
    quiz_immediate_feedback_title: "Immediate feedback - Instant correction",
    quiz_immediate_feedback_text: "Student immediately knows if answer is correct or wrong. Instant feedback reinforces learning and maintains engagement.",
    
    quiz_time_pressure_name: "Time pressure",
    quiz_time_pressure_title: "Time pressure - Time limits",
    quiz_time_pressure_text: "Having a timer creates urgency and positive tension. Increases concentration and prevents disengagement.",
    
    quiz_leaderboards_quiz_name: "Leaderboards",
    quiz_leaderboards_quiz_title: "Leaderboards - Performance visibility",
    quiz_leaderboards_quiz_text: "Displaying rankings shows top performers. Creates extrinsic motivation but requires caution for anxious students.",
    
    quiz_progress_bars_name: "Progress bars",
    quiz_progress_bars_title: "Progress bars - Path measurement",
    quiz_progress_bars_text: "Visualizing remaining answers helps neurodivergent students manage cognitive load.",
    
    quiz_animations_name: "Visual animations",
    quiz_animations_title: "Visual animations - Emotional engagement",
    quiz_animations_text: "Animations on answers (explosions, celebrations) create emotional satisfaction and reinforce positive memories.",
    
    quiz_power_ups_name: "Power-ups",
    quiz_power_ups_title: "Power-ups - Temporary bonuses",
    quiz_power_ups_text: "Special items that provide temporary advantages (help, extra time). Add strategic elements to quizzes.",
    
    quiz_streaks_quiz_name: "Win streaks",
    quiz_streaks_quiz_title: "Win streaks - Chains of victories",
    quiz_streaks_quiz_text: "Each correct answer extends a streak. Creates habit of participation and rewards consistency.",
    
    quiz_sound_effects_name: "Sound effects",
    quiz_sound_effects_title: "Sound effects - Audio feedback",
    quiz_sound_effects_text: "Sounds for correct/incorrect answers. Helps visually impaired users and creates multisensory experience.",
    
    quiz_achievements_name: "Achievements",
    quiz_achievements_title: "Achievements - Special milestones",
    quiz_achievements_text: "Badges for various accomplishments (perfect 100%, quick responder, etc.). Creates secondary objectives.",
    
    // IA page
    ia_desc: "Discover applications of AI in inclusive education",
    
    // Accessibility sidebar
    accessibility: "Accessibility",
    font_size: "Font Size",
    font_family: "Font",
    font_default: "Default",
    font_dyslexia: "Dyslexia-friendly",
    font_sans: "Sans-serif",
    font_serif: "Serif",
    dark_mode: "Dark Mode",
    falc: "FALC (Easy to Read and Understand)",
    reading_ruler: "Reading Ruler",
    line_spacing: "Line Spacing",
    reset: "Reset",
    
    // Footer
    legal: "Legal Notice",
    footer_legal: "Read the legal notice",
    legal_text: "To be filled in according to your legal requirements",
    contact: "Contact",
    footer_contact: "Contact us",
    contact_text: "Contact form to be filled in",
    social: "Social Networks",
    
    // Breadcrumb
    breadcrumb_home: "Home",
    engagement: "Engagement",
    
    // PowerPoint Advice
    ppt_advice_pagenum: "1. Insert page number",
    ppt_advice_breadcrumb: "2. Insert a breadcrumb trail",
    ppt_advice_image: "3. Insert only one image per slide",
    ppt_pagenum_title: "Page Number",
    ppt_pagenum_text: "Inserting a page number on each slide helps students know where they are in the presentation. This is particularly useful for people with attention disorders or working memory issues.",
    ppt_breadcrumb_title: "Breadcrumb Trail",
    ppt_breadcrumb_text: "A breadcrumb trail (e.g., 'Section 3 > Subsection 2') helps always know where you are in the presentation structure. This reduces cognitive load and aids navigation.",
    ppt_image_title: "One Image Per Slide",
    ppt_image_text: "Limiting the number of images to one per slide prevents visual overload and improves comprehension. Images should be relevant and have text descriptions.",
    
    // Rules Advice
    rules_advice_leave: "1. Leave class without asking",
    rules_advice_headphones: "2. Wear protective headphones",
    rules_advice_vouvoiement: "3. Clarify formal/casual address",
    rules_leave_title: "Freedom of Movement",
    rules_leave_text: "Allowing students to leave without asking reduces anxiety and facilitates managing sensory or medical needs. This is an important accommodation for people with ADHD or autism.",
    rules_headphones_title: "Hearing Protection Headphones",
    rules_headphones_text: "Allowing the use of headphones or earplugs helps people sensitive to noise concentrate better. This is an essential sensory adaptation strategy for neurodivergent individuals.",
    rules_vouvoiement_title: "Clarify Tone",
    rules_vouvoiement_text: "Clarifying from the start whether to use formal or casual address reduces social ambiguity. This clarification benefits people with difficulties understanding implicit social codes.",
    
    // Digital Applications Page
    app_learning_title: "Digital Tools for Learning",
    app_learning_desc: "Discover the best applications to optimize your note-taking, homework, and studying.",
    app_communication_title: "Digital Tools for Communication and Interaction",
    app_communication_desc: "Applications facilitating connection with your peers and improving your social and academic interactions.",
    app_executive_title: "Digital Tools for Executive Capacity and Function",
    app_executive_desc: "Applications helping with time management, concentration, and task organization to improve your productivity.",
    
    // Learning Tools
    app_myhomework_name: "myHomework",
    app_myhomework_title: "myHomework: Homework Management",
    app_myhomework_desc: "Intuitive application to track and organize your homework, projects and deadlines. Allows you to receive reminders and sync your assignments across all your devices.",
    
    app_penultimate_name: "Penultimate",
    app_penultimate_title: "Penultimate: Handwritten Notes",
    app_penultimate_desc: "iPad application for taking natural handwritten notes, ideal for lectures and annotations. Offers a smooth stylus writing experience with text conversion.",
    
    app_evernote_name: "Evernote",
    app_evernote_title: "Evernote: Note Organization",
    app_evernote_desc: "Complete note-taking platform with cloud synchronization. Organize your notes in notebooks, search easily, and add images, recordings, and documents.",
    
    app_onenote_name: "OneNote",
    app_onenote_title: "OneNote: Collaborative Notes",
    app_onenote_desc: "Complete Microsoft application to organize your notes, sketches and captures. Allows real-time collaboration with colleagues and integration with other Microsoft tools.",
    
    app_anki_name: "Anki",
    app_anki_title: "Anki: Memorization Cards",
    app_anki_desc: "Powerful spaced repetition review tool. Create personalized review cards to effectively memorize concepts, vocabulary or complex data.",
    
    app_quizlet_name: "Quizlet",
    app_quizlet_title: "Quizlet: Quizzes and Flashcards",
    app_quizlet_desc: "Collaborative platform for creating and studying with flashcards. Test your knowledge with quizzes, learning games, and access sets created by other users.",
    
    app_notion_name: "Notion",
    app_notion_title: "Notion: Personal Space",
    app_notion_desc: "All-in-one tool to organize your academic life. Create databases, wikis, calendars, and dashboards to centralize your notes, projects, and planning.",
    
    app_zotero_name: "Zotero",
    app_zotero_title: "Zotero: Bibliographic References",
    app_zotero_desc: "Free and open-source reference manager. Collect, organize and cite your academic sources. Works well with Word and Google Docs to insert citations directly.",
    
    app_mendeley_name: "Mendeley",
    app_mendeley_title: "Mendeley: Academic Research",
    app_mendeley_desc: "Complete platform for managing your research papers and references. Discover relevant publications, collaborate and automatically generate bibliographies.",
    
    app_feynman_name: "Feynman",
    app_feynman_title: "Feynman: Learning Through Explanation",
    app_feynman_desc: "Application using the Feynman Method to learn. Explain concepts in your own words, which strengthens your understanding and identifies gaps in your knowledge.",
    
    // Communication Tools
    app_sitwithus_name: "Sit with Us",
    app_sitwithus_title: "Sit with Us: Social Connection",
    app_sitwithus_desc: "Application facilitating meetings between students. Find a table in the cafeteria, make new friends and create a sense of belonging on campus.",
    
    app_circleof6_name: "Circle of 6",
    app_circleof6_title: "Circle of 6: Support Network",
    app_circleof6_desc: "Application to maintain a personal support network. Quickly share where you're going with trusted friends and ask for help if needed.",
    
    app_slack_name: "Slack",
    app_slack_title: "Slack: Team Communication",
    app_slack_desc: "Professional communication platform for project groups. Organize conversations by channels, share files and integrate other tools.",
    
    app_discord_name: "Discord",
    app_discord_title: "Discord: Group Communication",
    app_discord_desc: "Free communication platform with text, voice and video. Excellent for study groups, create servers for your courses and maintain engaging conversations.",
    
    app_teams_name: "Microsoft Teams",
    app_teams_title: "Microsoft Teams: Collaboration",
    app_teams_desc: "Complete Microsoft suite for collaboration. Video conferencing, instant messaging, file sharing with full integration with Office 365.",
    
    app_zoom_name: "Zoom",
    app_zoom_title: "Zoom: Video Conferencing",
    app_zoom_desc: "Popular and reliable video conferencing platform. Perfect for online classes, group meetings and presentations with screen sharing.",
    
    app_googlemeet_name: "Google Meet",
    app_googlemeet_title: "Google Meet: Video Meeting",
    app_googlemeet_desc: "Google video conferencing service integrated with your university environment. Easy to access directly from Google Classroom or Calendar.",
    
    app_canva_name: "Canva",
    app_canva_title: "Canva: Collaborative Designs",
    app_canva_desc: "Simplified graphic design tool for creating presentations, posters and documents. Work together on common designs without needing complex software.",
    
    app_padlet_name: "Padlet",
    app_padlet_title: "Padlet: Collaborative Wall",
    app_padlet_desc: "Collaborative digital space where everyone can share ideas. Perfect for brainstorms, group feedback and collaborative content creation.",
    
    app_miro_name: "Miro",
    app_miro_title: "Miro: Infinite Whiteboard",
    app_miro_desc: "Unlimited digital space for visual collaboration. Create diagrams, mind maps and collaborative workflows as a team, ideal for brainstorming and planning.",
    
    // Executive Function Tools
    app_habitica_name: "Habitica",
    app_habitica_title: "Habitica: Task Gamification",
    app_habitica_desc: "Transform your life into an RPG game. Create quests for your tasks, gain experience by completing homework and goals. Motivating and fun to stay productive.",
    
    app_befocused_name: "Be Focused",
    app_befocused_title: "Be Focused: Pomodoro Technique",
    app_befocused_desc: "Simple and effective Pomodoro timer. Work in 25-minute intervals with breaks. Helps maintain concentration and avoid procrastination.",
    
    app_forest_name: "Forest",
    app_forest_title: "Forest: Focus with Virtual Trees",
    app_forest_desc: "Engaging application where you plant a virtual tree when you work. If you leave the app, the tree dies. Build a forest and contribute to real tree planting.",
    
    app_rescuetime_name: "RescueTime",
    app_rescuetime_title: "RescueTime: Productivity Tracking",
    app_rescuetime_desc: "Tool that automatically tracks your time across devices. Analyze your work habits with detailed reports and identify how to improve your productivity.",
    
    app_todoist_name: "Todoist",
    app_todoist_title: "Todoist: Task Management",
    app_todoist_desc: "Powerful application to organize your tasks with priorities, due dates and sub-projects. Syncs across all your devices and helps prioritize your work.",
    
    app_toggl_name: "Toggl",
    app_toggl_title: "Toggl: Time Tracking",
    app_toggl_desc: "Simple tool to track time spent on each task. Creates detailed reports to understand how you spend your time and where to improve efficiency.",
    
    app_brainfocus_name: "Brain Focus",
    app_brainfocus_title: "Brain Focus: Advanced Pomodoro",
    app_brainfocus_desc: "Pomodoro timer with customizable intervals and distraction blocking. Includes background sounds, notifications and statistics to track your progress.",
    
    app_mystudylife_name: "My Study Life",
    app_mystudylife_title: "My Study Life: Student Planner",
    app_mystudylife_desc: "Complete planning application for students. Organize your classes, homework, tasks and exams in a user-friendly calendar interface.",
    
    app_clockify_name: "Clockify",
    app_clockify_title: "Clockify: Multi-function Timer",
    app_clockify_desc: "Free tool to track time with simple interface. Creates reports on how you spend your academic and professional time.",
    
    app_coldturkey_name: "Cold Turkey",
    app_coldturkey_title: "Cold Turkey: Distraction Blocker",
    app_coldturkey_desc: "Powerful tool to block distracting websites and applications during your study sessions. Forces concentration by making access to distractions impossible.",
    
    // IA SECTION
    ia_practices_title: "Teaching and Learning Best Practices with AI",
    ia_practices_desc: "Explore the best ways to integrate generative AI to enhance your teaching and student learning.",
    
    ia_practice_content_name: "Content Generation",
    ia_practice_content_title: "Generate Educational Content with AI",
    ia_practice_content_desc: "Use AI to quickly create course materials, examples and explanations tailored to your field. Save time on content creation while enriching your resources.",
    
    ia_practice_feedback_name: "Personalized Feedback",
    ia_practice_feedback_title: "Provide Personalized Feedback at Scale",
    ia_practice_feedback_desc: "AI can analyze student work and provide instant, detailed personalized feedback, even for large classes.",
    
    ia_practice_adaptive_name: "Adaptive Learning",
    ia_practice_adaptive_title: "Create Adaptive Learning Pathways",
    ia_practice_adaptive_desc: "Use AI to adapt content to each student's pace and learning style. Everyone can progress at their own speed.",
    
    ia_practice_quiz_name: "Quiz Creation",
    ia_practice_quiz_title: "Automatically Generate Quizzes and Assessments",
    ia_practice_quiz_desc: "AI can generate quiz questions, practice exercises and case studies based on your educational content.",
    
    ia_practice_accessibility_name: "Accessibility Support",
    ia_practice_accessibility_title: "Improve Accessibility with AI",
    ia_practice_accessibility_desc: "AI can generate transcripts, summaries in Plain Language, image descriptions and text alternatives to include all students.",
    
    ia_practice_differentiation_name: "Differentiation",
    ia_practice_differentiation_title: "Differentiate Teaching Easily",
    ia_practice_differentiation_desc: "Easily create multiple versions of your materials adapted to different levels and learning styles with AI assistance.",
    
    ia_practice_summarization_name: "Automatic Summaries",
    ia_practice_summarization_title: "Automatically Generate Course Summaries",
    ia_practice_summarization_desc: "Transform your long lectures into concise summaries that students can use for studying and revision.",
    
    ia_practice_examples_name: "Examples and Cases",
    ia_practice_examples_title: "Generate Relevant Examples and Case Studies",
    ia_practice_examples_desc: "AI can create concrete examples and case studies based on real-world context to illustrate your concepts.",
    
    ia_practice_study_planning_name: "Study Planning",
    ia_practice_study_planning_title: "Create Personalized Study Plans",
    ia_practice_study_planning_desc: "Generate study plans adapted to each student's goals and level.",
    
    ia_practice_detection_name: "Difficulty Detection",
    ia_practice_detection_title: "Detect Learning Difficulties Quickly",
    ia_practice_detection_desc: "AI can analyze performance patterns to identify students who might need additional support.",
    
    ia_tools_title: "10 AI Tools for Academic Success",
    ia_tools_desc: "Discover the best AI tools to improve your writing, understanding, productivity and academic success.",
    
    ia_chatgpt_name: "ChatGPT",
    ia_chatgpt_title: "ChatGPT: General AI Assistant",
    ia_chatgpt_desc: "Versatile AI assistant for writing essays, explaining concepts, brainstorming ideas and revising your work. Perfect for most academic tasks.",
    
    ia_claude_name: "Claude",
    ia_claude_title: "Claude: In-Depth Analysis",
    ia_claude_desc: "AI assistant capable of processing long texts and performing nuanced analysis. Excellent for complex research papers and critical analysis.",
    
    ia_perplexity_name: "Perplexity AI",
    ia_perplexity_title: "Perplexity: Academic Research",
    ia_perplexity_desc: "AI-powered search engine that finds recent academic sources and provides cited answers with references.",
    
    ia_grammarly_name: "Grammarly",
    ia_grammarly_title: "Grammarly: Language Checks",
    ia_grammarly_desc: "Advanced grammar and style checker. Improves clarity of your texts, checks for plagiarism and provides writing suggestions.",
    
    ia_quillbot_name: "Quillbot",
    ia_quillbot_title: "Quillbot: Rewriting and Paraphrasing",
    ia_quillbot_desc: "Tool to rephrase your sentences and improve your writing style. Helps clarify complex ideas and vary vocabulary.",
    
    ia_copilot_name: "Copilot",
    ia_copilot_title: "Copilot: Microsoft Assistant",
    ia_copilot_desc: "Microsoft's AI assistant integrated into Windows and Office. Useful for writing with Word, creating PowerPoint presentations and analyzing data.",
    
    ia_gamma_name: "Gamma",
    ia_gamma_title: "Gamma: Presentation Creator",
    ia_gamma_desc: "Quickly create professional presentations with AI. Ideal for transforming your notes into polished slideshows in seconds.",
    
    ia_midjourney_name: "Midjourney",
    ia_midjourney_title: "Midjourney: Image Generation",
    ia_midjourney_desc: "Generate custom images from text descriptions. Perfect for presentations, visual projects and illustrations.",
    
    ia_tutoring_name: "Tutoring AI",
    ia_tutoring_title: "Tutoring AI: Personalized Teaching",
    ia_tutoring_desc: "AI tutor that explains concepts, asks questions to check understanding and adapts to your learning pace.",
    
    ia_consensus_name: "Consensus",
    ia_consensus_title: "Consensus: Scientific Research",
    ia_consensus_desc: "AI-powered scientific search engine. Find peer-reviewed research articles and get evidence-based syntheses.",
    
    // Comparison modal
    comparison_title: "Compare two applications",
    comparison_select_apps: "Select two applications to compare",
    comparison_first_app: "First application",
    comparison_second_app: "Second application",
    comparison_analyze: "Analyze and compare",
    comparison_results: "Comparison results",
    comparison_summary: "Summary",
    comparison_winner: "Winner",
    vs: "VS",
    
    // Accessibility evaluation criteria (Technology Acceptance Model)
    comparison_criterion_academicAccessibility: "Significantly improves my academic accessibility",
    comparison_criterion_fullParticipation: "Helps me participate fully in learning activities",
    comparison_criterion_easeOfUse: "Is easy to use for me",
    comparison_criterion_adaptableInterface: "Interface adaptable to my needs",
    comparison_criterion_assistanceTechnology: "Works well with assistive technologies",
    comparison_criterion_documentation: "Clear accessibility documentation",
    comparison_criterion_positiveAttitude: "I enjoy using this tool",
    comparison_criterion_dataSecurity: "I trust the tool with my data",
    comparison_criterion_continuedUse: "I will likely continue using it",
    comparison_criterion_recommendation: "I would recommend it to others",
  },
  
  es: {
    // Navigation
    home: "Inicio & Noticias",
    pedagogy: "Pedagogía Inclusiva",
    pedagogy_ppt: "PowerPoint",
    pedagogy_rules: "Reglas del Curso",
    pedagogy_content: "Contenido del Curso",
    pedagogy_moodle: "Moodle",
    engagement: "Involucrar a tus Estudiantes",
    engagement_gamification: "Gamificación",
    engagement_quiz: "Cuestionario",
    digital_apps: "Aplicaciones Digitales",
    ia: "Inteligencia Artificial",
    
    // Languages
    lang_fr: "Français",
    lang_en: "English",
    lang_es: "Español",
    
    // Home page
    home_title: "Bienvenido a UniAccess",
    home_description: "Construir una universidad inclusiva para todos",
    home_text: "UniAccess proporciona recursos y prácticas pedagógicas inclusivas para permitir que todos los estudiantes tengan éxito, especialmente aquellos con trastornos del neurodesarrollo. Explore nuestras diferentes secciones para descubrir cómo crear un entorno de aprendizaje accesible e inclusivo.",
    
    // CIF Section
    cif_title: "Clasificación Internacional del Funcionamiento (CIF)",
    cif_subtitle: "Entender la inclusión a través del funcionamiento en lugar del diagnóstico",
    cif_intro: "La CIF es un modelo biopsicosocial que va más allá del diagnóstico médico. Considera la interacción entre condición de salud, funciones del cuerpo, actividades, participación y entorno. Este enfoque holístico coloca los apoyos y la accesibilidad en el corazón de la inclusión.",
    cif_example_title: "Ejemplo: Estudiante con TEA en la Universidad",
    cif_example_desc: "Aquí se explica cómo el modelo CIF se aplica para optimizar el éxito de un estudiante con Trastorno del Espectro del Autismo.",
    cif_health: "Trastornos sensoriales\n(hipersensibilidad al ruido)",
    cif_functions: "Funciones corporales",
    cif_activities: "Actividades académicas",
    cif_participation: "Participación",
    cif_deficiencies: "Deficiencias\n(Mayor sensibilidad auditiva)",
    cif_activity_limits: "Limitaciones de actividad\n(Dificultad en aulas ruidosas)",
    cif_participation_limits: "Limitaciones de participación\n(Ausencia de clase, aislamiento social)",
    cif_environmental: "Factores ambientales",
    cif_environmental_content: "Apoyos: protectores auditivos, aulas alternativas, opción de asistencia en línea",
    cif_personal: "Factores personales",
    cif_personal_content: "Fortalezas: intereses específicos profundos, pensamiento analítico, inteligencia académica",
    cif_outcome: "✓ Éxito académico\n✓ Mejor participación\n✓ Calidad de vida mejorada",
    cif_select_profile: "Selecciona un perfil para ver cómo se adapta el modelo:",
    cif_profile_tsa: "TEA (Autismo)",
    cif_profile_tdah: "TDAH",
    cif_profile_dyslexia: "Dislexia",
    cif_profile_dyscalculia: "Discalculia",
    
    // UDL Section (Diseño Universal para el Aprendizaje)
    udl_title: "Diseño Universal para el Aprendizaje (DUA)",
    udl_subtitle: "Accesibilidad por diseño, no por adición",
    udl_intro: "El Diseño Universal para el Aprendizaje (DUA) es un enfoque proactivo que diseña cursos para ser accesibles a todos desde el inicio. En lugar de agregar adaptaciones después, el DUA proporciona múltiples formas de representar la información, participar y demostrar comprensión.",
    udl_representation: "Representación",
    udl_repr_subtitle: "(Qué)",
    udl_repr_key: "Múltiples formas de presentar información",
    udl_repr_item1: "✓ Texto + imágenes + videos",
    udl_repr_item2: "✓ Transcripciones y subtítulos",
    udl_repr_item3: "✓ Estructura clara y organizada",
    udl_repr_item4: "✓ Vocabulario accesible",
    udl_repr_item5: "✓ Conceptos clave destacados",
    udl_repr_item6: "✓ Multilingüe o traducible",
    udl_repr_benefits: "Beneficios para todos:",
    udl_engagement: "Participación",
    udl_engage_subtitle: "(Por qué)",
    udl_engage_key: "Variedad de opción y motivación",
    udl_engage_item1: "✓ Opción de temas y formatos",
    udl_engage_item2: "✓ Relevancia al contexto real",
    udl_engage_item3: "✓ Autonomía y control",
    udl_engage_item4: "✓ Colaboración y comunidad",
    udl_engage_item5: "✓ Retroalimentación alentadora",
    udl_engage_item6: "✓ Desafío adaptado al nivel",
    udl_engage_benefits: "Beneficios para todos:",
    udl_expression: "Expresión",
    udl_expr_subtitle: "(Cómo)",
    udl_expr_key: "Múltiples formas de demostrar comprensión",
    udl_expr_item1: "✓ Exámenes: escrito, oral, práctico",
    udl_expr_item2: "✓ Portafolios y proyectos",
    udl_expr_item3: "✓ Presentaciones variadas",
    udl_expr_item4: "✓ Tecnología asistiva",
    udl_expr_item5: "✓ Tiempo y plazos flexibles",
    udl_expr_item6: "✓ Andamiaje y apoyo",
    udl_expr_benefits: "Beneficios para todos:",
    udl_result: "RESULTADO: Acceso equitativo, Aprendizaje significativo, Participación plena",
    udl_explanation: "DUA en la práctica: En lugar de diseñar para el \"caso promedio\" y luego agregar adaptaciones, diseñamos para la diversidad desde el inicio. Por ejemplo: ofrecer un curso en formato texto Y video Y audio, permitir respuestas escritas, orales y gráficas, dar opción en temas y plazos. Esto beneficia a TODOS los estudiantes, no solo a aquellos con discapacidades.",
    
    // Pedagogy page
    pedagogy_desc: "Descubra prácticas pedagógicas para máxima inclusividad",
    pedagogy_ppt_desc: "Crear presentaciones accesibles en PowerPoint",
    pedagogy_rules_desc: "Establecer reglas inclusivas y transparentes",
    pedagogy_content_desc: "Estructurar el contenido de forma inclusiva",
    pedagogy_moodle_desc: "Optimizar el uso de Moodle para la inclusión",

    
    // Gamification elements
    gamification_definition_title: "¿Qué es la Gamificación?",
    gamification_definition: "La gamificación es la aplicación de mecánicas y fundamentos del juego en contextos no lúdicos, particularmente en la educación. Transmite un sentido de progresión, recompensa y comunidad que aumenta el compromiso y la motivación del aprendiz.",
    gamification_benefits: "Para los estudiantes neurodivergentes, la gamificación ofrece ventajas considerables: retroalimentación inmediata y explícita, estructuras claras, autonomía progresiva y reconocimiento de logros. Transforma los desafíos académicos en experiencias motivadoras y accesibles.",
    gamification_points_name: "Puntos",
    gamification_points_title: "Puntos - Recompensa Cuantificada",
    gamification_points_text: "Los puntos recompensan cada acción o logro. Ofrecen gratificación inmediata y una medida tangible del progreso. Los estudiantes neurodivergentes se benefician particularmente de la retroalimentación numérica que hace visible el progreso.",
    gamification_badges_name: "Insignias",
    gamification_badges_title: "Insignias - Símbolos de Logro",
    gamification_badges_text: "Las insignias son símbolos visuales que celebran logros específicos. Crean un sentido de identidad y orgullo. Los estudiantes pueden coleccionarlas y exhibirlas, reforzando la autoestima y la motivación.",
    gamification_leaderboard_name: "Clasificaciones",
    gamification_leaderboard_title: "Clasificaciones - Visualizar la Competencia",
    gamification_leaderboard_text: "Las clasificaciones muestran el rango de los estudiantes en relación con otros. Esto crea competencia saludable y motivación adicional. Úsalo con cuidado para estudiantes ansiosos: también ofrece alternativas cooperativas.",
    gamification_levels_name: "Niveles",
    gamification_levels_title: "Niveles - Progresión Visible",
    gamification_levels_text: "Los niveles marcan una progresión tangible y gratificante. Cada nuevo nivel es una victoria clara. Los estudiantes autistas y con TDAH aprecian particularmente esta medida concreta del progreso.",
    gamification_quests_name: "Misiones/Desafíos",
    gamification_quests_title: "Misiones/Desafíos - Estructurar el Aprendizaje",
    gamification_quests_text: "Las misiones o desafíos ofrecen objetivos claros y pasos bien definidos. Transforman tareas complejas en misiones manejables. Esto es particularmente útil para estudiantes con TDAH que necesitan estructura y claridad.",
    gamification_progress_name: "Progreso",
    gamification_progress_title: "Progreso - Medida Visual del Camino",
    gamification_progress_text: "Mostrar el progreso visualmente (barras, porcentajes) ayuda a los estudiantes a entender dónde están y qué falta. Esto es crucial para neurodivergentes que se benefician de representaciones visuales.",
    gamification_narrative_name: "Narrativa",
    gamification_narrative_title: "Narrativa - Dar Significado",
    gamification_narrative_text: "Una historia o contexto narrativo da un significado más profundo a las actividades. Los estudiantes no solo hacen ejercicios, avanzan en una misión o aventura. Esto mejora el compromiso intrínseco.",
    gamification_rewards_name: "Recompensas",
    gamification_rewards_title: "Recompensas - Celebrar Éxitos",
    gamification_rewards_text: "Las recompensas tangibles (bonificaciones, contenido desbloqueado, privilegios) crean una poderosa fuente de motivación extrínseca. Marcan y celebran éxitos, reforzando la motivación para seguir progresando.",
    gamification_feedback_name: "Retroalimentación",
    gamification_feedback_title: "Retroalimentación - Retornos Inmediatos",
    gamification_feedback_text: "La retroalimentación inmediata y explícita muestra al estudiante exactamente dónde se encuentra. Esto es crucial para neurodivergentes que necesitan claridad y estructura. Los sonidos, animaciones o mensajes afirmativos refuerzan comportamientos positivos.",
    gamification_collections_name: "Colecciones",
    gamification_collections_title: "Colecciones - Motivar por Completación",
    gamification_collections_text: "Las colecciones agrupan elementos para reunir (insignias, objetos, items). El placer de completar una colección es una poderosa fuente de motivación y fomenta la perseverancia. Es un mecanismo de compromiso que funciona bien para todos los neurotipos.",
    
    // New Gamification Elements (6 additional)
    gamification_avatars_name: "Avatares",
    gamification_avatars_title: "Avatares - Identidad Personalizada",
    gamification_avatars_text: "Los avatares permiten a los estudiantes crear una representación personalizada. Esto fortalece el compromiso personal y el sentimiento de pertenencia a la comunidad. Los avatares aumentan la autonomía y el 'ownership'.",
    gamification_boosts_name: "Boosts",
    gamification_boosts_title: "Boosts - Poderes Temporales",
    gamification_boosts_text: "Los boosts son poderes temporales que amplifican puntos o aceleran la progresión. Crean picos de satisfacción emocional e momentos de victoria impactantes.",
    gamification_challenges_name: "Desafíos",
    gamification_challenges_title: "Desafíos - Objetivos Estructurados",
    gamification_challenges_text: "Los desafíos ofrecen objetivos de diferentes dificultades. Estructuran el aprendizaje y permiten elegir el nivel de desafío. Esta progresión crea el estado de 'flow'.",
    gamification_streaks_name: "Rachas",
    gamification_streaks_title: "Rachas - Continuidad Recompensada",
    gamification_streaks_text: "Las rachas recompensan la continuidad. Cada día extiende la racha y crea hábitos positivos. Aumenta los retornos regulares a la plataforma.",
    gamification_trophies_name: "Trofeos",
    gamification_trophies_title: "Trofeos - Prestigio y Honor",
    gamification_trophies_text: "Los trofeos celebran grandes logros. Más prestigiosos que las insignias. Crean un sentimiento de honor y estado social visible.",
    gamification_unlockables_name: "Desbloqueables",
    gamification_unlockables_title: "Desbloqueables - Descubrimientos Progresivos",
    gamification_unlockables_text: "Los contenidos desbloqueables se revelan progresivamente. Crea anticipación y mantiene el compromiso a largo plazo. Fomenta la exploración natural.",
    
    // Common UI texts for sources
    sources_button: "📚 Fuentes",
    sources_copy: "Copiar",
    sources_copied: "✓ ¡Copiado!",
    
    // Engagement page
    engage_desc: "Estrategias para promover el compromiso e la motivación del estudiante",
    engagement_gamification_desc: "Usar elementos de juego para involucrar a los estudiantes",
    engagement_quiz_desc: "Crear cuestionarios efectivos para el aprendizaje",
    
    // Quiz Applications Section
    quiz_apps_title: "Aplicaciones de cuestionarios gamificadas",
    quiz_apps_desc: "Descubre las mejores plataformas para crear cuestionarios interesantes",
    
    quiz_kahoot_name: "Kahoot!",
    quiz_kahoot_title: "Kahoot! - Cuestionarios en directo",
    quiz_kahoot_text: "Plataforma de cuestionarios en directo basada en juegos. Los estudiantes responden en sus dispositivos mientras las respuestas se muestran en tiempo real. Ideal para el engagement inmediato.",
    
    quiz_quizlet_live_name: "Quizlet Live",
    quiz_quizlet_live_title: "Quizlet Live - Cuestionarios colaborativos",
    quiz_quizlet_live_text: "Modo colaborativo basado en equipos. Los estudiantes trabajan juntos para responder preguntas de tarjetas. Combina competencia y colaboración.",
    
    quiz_gimkit_name: "Gimkit",
    quiz_gimkit_title: "Gimkit - Cuestionarios con economía",
    quiz_gimkit_text: "Cuestionario gamificado con sistema de economía virtual. Las respuestas correctas ganan moneda virtual, creando motivación financiera en el juego.",
    
    quiz_blooket_name: "Blooket",
    quiz_blooket_title: "Blooket - Cuestionarios en juego",
    quiz_blooket_text: "Fusión de cuestionarios y juegos de combate por turno. Las respuestas correctas permiten que los personajes ataquen. Muy atractivo visualmente.",
    
    quiz_quizizz_name: "Quizizz",
    quiz_quizizz_title: "Quizizz - Cuestionarios asincrónico",
    quiz_quizizz_text: "Cuestionarios que los estudiantes pueden hacer a su propio ritmo fuera de clase. Ofrece reportes detallados y retroalimentación personalizada.",
    
    quiz_sporcle_name: "Sporcle",
    quiz_sporcle_title: "Sporcle - Cuestionarios de conocimiento",
    quiz_sporcle_text: "Cuestionarios basados en tipeo y mapeo. Los usuarios rellenan respuestas bajo presión de tiempo, creando dinámicas competitivas.",
    
    quiz_duolingo_name: "Duolingo",
    quiz_duolingo_title: "Duolingo - Aprendizaje lúdico",
    quiz_duolingo_text: "Lecciones cortas con mini-cuestionarios gamificados. Utiliza rachas, XP y niveles para mantener la motivación diaria.",
    
    quiz_classcraft_name: "Classcraft",
    quiz_classcraft_title: "Classcraft - RPG educativo",
    quiz_classcraft_text: "Plataforma RPG para toda la clase. Los cuestionarios y tareas permiten a los estudiantes progresar como aventureros en un mundo fantástico.",
    
    // Quiz Game Elements Section
    quiz_elements_title: "Elementos de juego en cuestionarios",
    quiz_elements_desc: "Componentes clave que hacen que los cuestionarios sean interesantes",
    
    quiz_immediate_feedback_name: "Retroalimentación inmediata",
    quiz_immediate_feedback_title: "Retroalimentación inmediata - Corrección instantánea",
    quiz_immediate_feedback_text: "El estudiante sabe inmediatamente si es correcto o incorrecto. La retroalimentación instantánea refuerza el aprendizaje y mantiene el engagement.",
    
    quiz_time_pressure_name: "Presión temporal",
    quiz_time_pressure_title: "Presión temporal - Límites de tiempo",
    quiz_time_pressure_text: "Tener un cronómetro crea urgencia y tensión positiva. Aumenta la concentración y previene el desenganche.",
    
    quiz_leaderboards_quiz_name: "Clasificaciones",
    quiz_leaderboards_quiz_title: "Clasificaciones - Visibilidad del rendimiento",
    quiz_leaderboards_quiz_text: "Mostrar clasificaciones expone a los mejores rendimiento. Crea motivación extrínseca pero requiere cautela para estudiantes ansiosos.",
    
    quiz_progress_bars_name: "Barras de progreso",
    quiz_progress_bars_title: "Barras de progreso - Medición del camino",
    quiz_progress_bars_text: "Visualizar respuestas restantes ayuda a estudiantes neurodivergentes a gestionar carga cognitiva.",
    
    quiz_animations_name: "Animaciones visuales",
    quiz_animations_title: "Animaciones visuales - Engagement emocional",
    quiz_animations_text: "Las animaciones en respuestas (explosiones, celebraciones) crean satisfacción emocional y refuerzan recuerdos positivos.",
    
    quiz_power_ups_name: "Power-ups",
    quiz_power_ups_title: "Power-ups - Bonos temporales",
    quiz_power_ups_text: "Objetos especiales que proporcionan ventajas temporales (ayuda, tiempo extra). Añaden elementos estratégicos a cuestionarios.",
    
    quiz_streaks_quiz_name: "Rachas de victorias",
    quiz_streaks_quiz_title: "Rachas de victorias - Cadenas de éxito",
    quiz_streaks_quiz_text: "Cada respuesta correcta extiende una racha. Crea hábito de participación y recompensa la consistencia.",
    
    quiz_sound_effects_name: "Efectos de sonido",
    quiz_sound_effects_title: "Efectos de sonido - Retroalimentación de audio",
    quiz_sound_effects_text: "Sonidos para respuestas correctas e incorrectas. Ayuda a usuarios con deficiencias visuales y crea experiencia multisensorial.",
    
    quiz_achievements_name: "Logros",
    quiz_achievements_title: "Logros - Hitos especiales",
    quiz_achievements_text: "Insignias para varios logros (100% perfecto, respondedor rápido, etc.). Crea objetivos secundarios.",
    
    // IA page
    ia_desc: "Descubra aplicaciones de la IA en educación inclusiva",
    
    // Accessibility sidebar
    accessibility: "Accesibilidad",
    font_size: "Tamaño de Fuente",
    font_family: "Fuente",
    font_default: "Por defecto",
    font_dyslexia: "Amigable con la Dislexia",
    font_sans: "Sans-serif",
    font_serif: "Serif",
    dark_mode: "Modo Oscuro",
    falc: "FALC (Fácil de Leer y Comprender)",
    reading_ruler: "Regla de Lectura",
    line_spacing: "Espaciado de Líneas",
    reset: "Restablecer",
    
    // Footer
    legal: "Aviso Legal",
    footer_legal: "Leer el aviso legal",
    legal_text: "A rellenar según sus necesidades legales",
    contact: "Contacto",
    footer_contact: "Contáctenos",
    contact_text: "Formulario de contacto a rellenar",
    social: "Redes Sociales",
    
    // Breadcrumb
    breadcrumb_home: "Inicio",
    engagement: "Engagement",
    
    // PowerPoint Advice
    ppt_advice_pagenum: "1. Insertar número de página",
    ppt_advice_breadcrumb: "2. Insertar una ruta de navegación",
    ppt_advice_image: "3. Insertar solo una imagen por diapositiva",
    ppt_pagenum_title: "Número de página",
    ppt_pagenum_text: "Insertar un número de página en cada diapositiva ayuda a los estudiantes a saber dónde están en la presentación. Esto es particularmente útil para personas con trastornos de atención o problemas de memoria de trabajo.",
    ppt_breadcrumb_title: "Ruta de navegación",
    ppt_breadcrumb_text: "Una ruta de navegación (p. ej., 'Sección 3 > Subsección 2') ayuda a saber siempre dónde estás en la estructura de la presentación. Esto reduce la carga cognitiva y facilita la navegación.",
    ppt_image_title: "Una imagen por diapositiva",
    ppt_image_text: "Limitar el número de imágenes a una por diapositiva previene la sobrecarga visual y mejora la comprensión. Las imágenes deben ser relevantes y tener descripciones de texto.",
    
    // Rules Advice
    rules_advice_leave: "1. Salir de clase sin pedir permiso",
    rules_advice_headphones: "2. Usar auriculares de protección",
    rules_advice_vouvoiement: "3. Aclarar formalidad/informalidad",
    rules_leave_title: "Libertad de movimiento",
    rules_leave_text: "Permitir que los estudiantes salgan sin pedir reduce la ansiedad y facilita la gestión de necesidades sensoriales o médicas. Esta es una adaptación importante para personas con TDAH o autismo.",
    rules_headphones_title: "Auriculares de protección auditiva",
    rules_headphones_text: "Autorizar el uso de auriculares o tapones para los oídos ayuda a las personas sensibles al ruido a concentrarse mejor. Esta es una estrategia de adaptación sensorial esencial para neurodivergentes.",
    rules_vouvoiement_title: "Aclarar el tono",
    rules_vouvoiement_text: "Aclarar desde el principio si se debe usar lenguaje formal o informal reduce la ambigüedad social. Esta clarificación beneficia a personas con dificultades para entender códigos sociales implícitos.",
    
    // Digital Applications Page
    app_learning_title: "Herramientas Digitales para el Aprendizaje",
    app_learning_desc: "Descubre las mejores aplicaciones para optimizar tu toma de notas, deberes y estudio.",
    app_communication_title: "Herramientas Digitales para la Comunicación e Interacción",
    app_communication_desc: "Aplicaciones que facilitan la conexión con tus compañeros y mejoran tus interacciones sociales y académicas.",
    app_executive_title: "Herramientas Digitales para Funciones Ejecutivas",
    app_executive_desc: "Aplicaciones que ayudan con la gestión del tiempo, concentración y organización de tareas para mejorar tu productividad.",
    
    // Learning Tools
    app_myhomework_name: "myHomework",
    app_myhomework_title: "myHomework: Gestión de Deberes",
    app_myhomework_desc: "Aplicación intuitiva para seguir y organizar tus deberes, proyectos y fechas límite. Permite recibir recordatorios y sincronizar tus tareas en todos tus dispositivos.",
    
    app_penultimate_name: "Penultimate",
    app_penultimate_title: "Penultimate: Notas Manuscritas",
    app_penultimate_desc: "Aplicación para iPad para tomar notas manuscritas naturales, ideal para clases y anotaciones. Ofrece una experiencia de escritura fluida con lápiz óptico con conversión de texto.",
    
    app_evernote_name: "Evernote",
    app_evernote_title: "Evernote: Organización de Notas",
    app_evernote_desc: "Plataforma completa de toma de notas con sincronización en la nube. Organiza tus notas en cuadernos, búscalas fácilmente y añade imágenes, grabaciones y documentos.",
    
    app_onenote_name: "OneNote",
    app_onenote_title: "OneNote: Notas Colaborativas",
    app_onenote_desc: "Aplicación Microsoft completa para organizar tus notas, bocetos y capturas. Permite colaboración en tiempo real con colegas e integración con otras herramientas Microsoft.",
    
    app_anki_name: "Anki",
    app_anki_title: "Anki: Tarjetas de Memorización",
    app_anki_desc: "Herramienta poderosa de repaso por repetición espaciada. Crea tarjetas de revisión personalizadas para memorizar efectivamente conceptos, vocabulario o datos complejos.",
    
    app_quizlet_name: "Quizlet",
    app_quizlet_title: "Quizlet: Cuestionarios y Tarjetas",
    app_quizlet_desc: "Plataforma colaborativa para crear y estudiar con tarjetas. Prueba tus conocimientos con cuestionarios, juegos de aprendizaje y accede a conjuntos creados por otros usuarios.",
    
    app_notion_name: "Notion",
    app_notion_title: "Notion: Espacio Personal",
    app_notion_desc: "Herramienta todo en uno para organizar tu vida académica. Crea bases de datos, wikis, calendarios y paneles para centralizar tus notas, proyectos y planificación.",
    
    app_zotero_name: "Zotero",
    app_zotero_title: "Zotero: Referencias Bibliográficas",
    app_zotero_desc: "Gestor de referencias gratuito y de código abierto. Recopila, organiza y cita tus fuentes académicas. Funciona bien con Word y Google Docs para insertar citas directamente.",
    
    app_mendeley_name: "Mendeley",
    app_mendeley_title: "Mendeley: Investigación Académica",
    app_mendeley_desc: "Plataforma completa para gestionar tus artículos de investigación y referencias. Descubre publicaciones relevantes, colabora y genera bibliografías automáticamente.",
    
    app_feynman_name: "Feynman",
    app_feynman_title: "Feynman: Aprendizaje por Explicación",
    app_feynman_desc: "Aplicación usando el Método Feynman para aprender. Explica conceptos con tus propias palabras, lo que fortalece tu comprensión e identifica brechas en tu conocimiento.",
    
    // Communication Tools
    app_sitwithus_name: "Sit with Us",
    app_sitwithus_title: "Sit with Us: Conexión Social",
    app_sitwithus_desc: "Aplicación que facilita reuniones entre estudiantes. Encuentra una mesa en la cafetería, haz nuevos amigos y crea un sentido de pertenencia en el campus.",
    
    app_circleof6_name: "Circle of 6",
    app_circleof6_title: "Circle of 6: Red de Apoyo",
    app_circleof6_desc: "Aplicación para mantener una red de apoyo personal. Comparte rápidamente dónde vas con amigos de confianza y pide ayuda si la necesitas.",
    
    app_slack_name: "Slack",
    app_slack_title: "Slack: Comunicación de Equipo",
    app_slack_desc: "Plataforma de comunicación profesional para grupos de proyecto. Organiza conversaciones por canales, comparte archivos e integra otras herramientas.",
    
    app_discord_name: "Discord",
    app_discord_title: "Discord: Comunicación de Grupo",
    app_discord_desc: "Plataforma de comunicación gratuita con texto, voz y video. Excelente para grupos de estudio, crear servidores para tus cursos y mantener conversaciones atractivas.",
    
    app_teams_name: "Microsoft Teams",
    app_teams_title: "Microsoft Teams: Colaboración",
    app_teams_desc: "Suite Microsoft completa para colaboración. Videconferencia, mensajería instantánea, uso compartido de archivos con integración total con Office 365.",
    
    app_zoom_name: "Zoom",
    app_zoom_title: "Zoom: Videconferencia",
    app_zoom_desc: "Plataforma de videconferencia popular y confiable. Perfecto para clases en línea, reuniones de grupo y presentaciones con pantalla compartida.",
    
    app_googlemeet_name: "Google Meet",
    app_googlemeet_title: "Google Meet: Reunión de Vídeo",
    app_googlemeet_desc: "Servicio de videconferencia de Google integrado con tu entorno universitario. Fácil de acceder directamente desde Google Classroom o Calendario.",
    
    app_canva_name: "Canva",
    app_canva_title: "Canva: Diseños Colaborativos",
    app_canva_desc: "Herramienta de diseño gráfico simplificada para crear presentaciones, carteles y documentos. Trabaja en equipo en diseños comunes sin necesidad de software complejo.",
    
    app_padlet_name: "Padlet",
    app_padlet_title: "Padlet: Muro Colaborativo",
    app_padlet_desc: "Espacio digital colaborativo donde todos pueden compartir ideas. Perfecto para lluvia de ideas, retroalimentación grupal y creación de contenido colaborativo.",
    
    app_miro_name: "Miro",
    app_miro_title: "Miro: Pizarra Infinita",
    app_miro_desc: "Espacio digital ilimitado para colaboración visual. Crea diagramas, mapas mentales y flujos de trabajo colaborativos en equipo, ideal para lluvia de ideas y planificación.",
    
    // Executive Function Tools
    app_habitica_name: "Habitica",
    app_habitica_title: "Habitica: Gamificación de Tareas",
    app_habitica_desc: "Transforma tu vida en un juego RPG. Crea quests para tus tareas, gana experiencia realizando deberes y objetivos. Motivador y divertido para mantenerse productivo.",
    
    app_befocused_name: "Be Focused",
    app_befocused_title: "Be Focused: Técnica Pomodoro",
    app_befocused_desc: "Temporizador Pomodoro simple y efectivo. Trabaja en intervalos de 25 minutos con descansos. Ayuda a mantener la concentración y evitar la procrastinación.",
    
    app_forest_name: "Forest",
    app_forest_title: "Forest: Enfoque con Árboles Virtuales",
    app_forest_desc: "Aplicación atractiva donde plantas un árbol virtual cuando trabajas. Si sales de la aplicación, el árbol muere. Acumula un bosque y contribuye a la plantación de árboles reales.",
    
    app_rescuetime_name: "RescueTime",
    app_rescuetime_title: "RescueTime: Seguimiento de Productividad",
    app_rescuetime_desc: "Herramienta que rastrea automáticamente tu tiempo en diferentes dispositivos. Analiza tus hábitos de trabajo con informes detallados e identifica cómo mejorar tu productividad.",
    
    app_todoist_name: "Todoist",
    app_todoist_title: "Todoist: Gestión de Tareas",
    app_todoist_desc: "Aplicación poderosa para organizar tus tareas con prioridades, fechas límite y sub-proyectos. Se sincroniza en todos tus dispositivos y ayuda a priorizar tu trabajo.",
    
    app_toggl_name: "Toggl",
    app_toggl_title: "Toggl: Seguimiento de Tiempo",
    app_toggl_desc: "Herramienta simple para rastrear el tiempo dedicado a cada tarea. Crea informes detallados para entender cómo gastas tu tiempo y dónde mejorar la eficiencia.",
    
    app_brainfocus_name: "Brain Focus",
    app_brainfocus_title: "Brain Focus: Pomodoro Avanzado",
    app_brainfocus_desc: "Temporizador Pomodoro con intervalos personalizables y bloqueo de distracciones. Incluye sonidos de fondo, notificaciones y estadísticas para rastrear tu progreso.",
    
    app_mystudylife_name: "My Study Life",
    app_mystudylife_title: "My Study Life: Planificador de Estudiantes",
    app_mystudylife_desc: "Aplicación completa de planificación para estudiantes. Organiza tus clases, deberes, tareas y exámenes en una interfaz de calendario fácil de usar.",
    
    app_clockify_name: "Clockify",
    app_clockify_title: "Clockify: Temporizador Multifunción",
    app_clockify_desc: "Herramienta gratuita para rastrear el tiempo con interfaz simple. Crea informes sobre cómo gastas tu tiempo académico y profesional.",
    
    app_coldturkey_name: "Cold Turkey",
    app_coldturkey_title: "Cold Turkey: Bloqueador de Distracciones",
    app_coldturkey_desc: "Herramienta poderosa para bloquear sitios web y aplicaciones distractoras durante tus sesiones de estudio. Fuerza la concentración al hacer imposible el acceso a las distracciones.",
    
    // IA SECTION
    ia_practices_title: "Buenas Prácticas de Enseñanza y Aprendizaje con IA",
    ia_practices_desc: "Explora las mejores formas de integrar IA generativa para mejorar tu enseñanza y el aprendizaje estudiantil.",
    
    ia_practice_content_name: "Generación de Contenido",
    ia_practice_content_title: "Generar Contenido Educativo con IA",
    ia_practice_content_desc: "Usa IA para crear rápidamente materiales de curso, ejemplos y explicaciones adaptadas a tu campo. Ahorra tiempo en la creación de contenido mientras enriqueces tus recursos.",
    
    ia_practice_feedback_name: "Retroalimentación Personalizada",
    ia_practice_feedback_title: "Proporciona Retroalimentación Personalizada a Escala",
    ia_practice_feedback_desc: "La IA puede analizar el trabajo del estudiante y proporcionar retroalimentación personalizada detallada al instante, incluso para clases grandes.",
    
    ia_practice_adaptive_name: "Aprendizaje Adaptativo",
    ia_practice_adaptive_title: "Crea Rutas de Aprendizaje Adaptativas",
    ia_practice_adaptive_desc: "Usa IA para adaptar el contenido al ritmo y estilo de aprendizaje de cada estudiante. Todos pueden progresar a su propio ritmo.",
    
    ia_practice_quiz_name: "Creación de Cuestionarios",
    ia_practice_quiz_title: "Genera Automáticamente Cuestionarios y Evaluaciones",
    ia_practice_quiz_desc: "La IA puede generar preguntas de cuestionario, ejercicios prácticos y casos de estudio basados en tu contenido educativo.",
    
    ia_practice_accessibility_name: "Apoyo de Accesibilidad",
    ia_practice_accessibility_title: "Mejora la Accesibilidad con IA",
    ia_practice_accessibility_desc: "La IA puede generar transcripciones, resúmenes en lenguaje plano, descripciones de imágenes y alternativas de texto para incluir a todos los estudiantes.",
    
    ia_practice_differentiation_name: "Diferenciación",
    ia_practice_differentiation_title: "Diferencia la Enseñanza Fácilmente",
    ia_practice_differentiation_desc: "Crea fácilmente múltiples versiones de tus materiales adaptados a diferentes niveles y estilos de aprendizaje con la ayuda de IA.",
    
    ia_practice_summarization_name: "Resúmenes Automáticos",
    ia_practice_summarization_title: "Genera Automáticamente Resúmenes de Cursos",
    ia_practice_summarization_desc: "Transforma tus lecciones largas en resúmenes concisos que los estudiantes pueden usar para estudiar y revisar.",
    
    ia_practice_examples_name: "Ejemplos y Casos",
    ia_practice_examples_title: "Genera Ejemplos y Casos de Estudio Relevantes",
    ia_practice_examples_desc: "La IA puede crear ejemplos concretos y casos de estudio basados en contextos del mundo real para ilustrar tus conceptos.",
    
    ia_practice_study_planning_name: "Planificación de Estudio",
    ia_practice_study_planning_title: "Crea Planes de Estudio Personalizados",
    ia_practice_study_planning_desc: "Genera planes de estudio adaptados a los objetivos y nivel de cada estudiante.",
    
    ia_practice_detection_name: "Detección de Dificultades",
    ia_practice_detection_title: "Detecta Dificultades de Aprendizaje Rápidamente",
    ia_practice_detection_desc: "La IA puede analizar patrones de desempeño para identificar estudiantes que podrían necesitar apoyo adicional.",
    
    ia_tools_title: "10 IA para Triunfar Académicamente",
    ia_tools_desc: "Descubre las mejores herramientas de IA para mejorar tu redacción, comprensión, productividad y éxito académico.",
    
    ia_chatgpt_name: "ChatGPT",
    ia_chatgpt_title: "ChatGPT: Asistente de IA General",
    ia_chatgpt_desc: "Asistente de IA versátil para escribir ensayos, explicar conceptos, lluvia de ideas e revisar tu trabajo. Perfecto para la mayoría de tareas académicas.",
    
    ia_claude_name: "Claude",
    ia_claude_title: "Claude: Análisis Profundo",
    ia_claude_desc: "Asistente de IA capaz de procesar textos largos y realizar análisis matizados. Excelente para artículos de investigación complejos y análisis crítico.",
    
    ia_perplexity_name: "Perplexity AI",
    ia_perplexity_title: "Perplexity: Investigación Académica",
    ia_perplexity_desc: "Motor de búsqueda impulsado por IA que encuentra fuentes académicas recientes y proporciona respuestas citadas con referencias.",
    
    ia_grammarly_name: "Grammarly",
    ia_grammarly_title: "Grammarly: Verificaciones de Lenguaje",
    ia_grammarly_desc: "Corrector de gramática y estilo avanzado. Mejora la claridad de tus textos, verifica el plagio y proporciona sugerencias de escritura.",
    
    ia_quillbot_name: "Quillbot",
    ia_quillbot_title: "Quillbot: Reescritura y Paráfrasis",
    ia_quillbot_desc: "Herramienta para reformular tus oraciones y mejorar tu estilo de escritura. Ayuda a aclarar ideas complejas y variar vocabulario.",
    
    ia_copilot_name: "Copilot",
    ia_copilot_title: "Copilot: Asistente Microsoft",
    ia_copilot_desc: "Asistente de IA de Microsoft integrado en Windows y Office. Útil para escribir con Word, crear presentaciones con PowerPoint y analizar datos.",
    
    ia_gamma_name: "Gamma",
    ia_gamma_title: "Gamma: Creador de Presentaciones",
    ia_gamma_desc: "Crea rápidamente presentaciones profesionales con IA. Ideal para transformar tus notas en diapositivas pulidas en segundos.",
    
    ia_midjourney_name: "Midjourney",
    ia_midjourney_title: "Midjourney: Generación de Imágenes",
    ia_midjourney_desc: "Genera imágenes personalizadas a partir de descripciones de texto. Perfecto para presentaciones, proyectos visuales e ilustraciones.",
    
    ia_tutoring_name: "Tutoring AI",
    ia_tutoring_title: "Tutoring AI: Enseñanza Personalizada",
    ia_tutoring_desc: "Tutor de IA que explica conceptos, hace preguntas para verificar la comprensión y se adapta a tu ritmo de aprendizaje.",
    
    ia_consensus_name: "Consensus",
    ia_consensus_title: "Consensus: Investigación Científica",
    ia_consensus_desc: "Motor de búsqueda científica impulsado por IA. Encuentra artículos de investigación revisados por pares y obtén síntesis basadas en evidencia.",
    
    // Comparison modal
    comparison_title: "Comparar dos aplicaciones",
    comparison_select_apps: "Selecciona dos aplicaciones para comparar",
    comparison_first_app: "Primera aplicación",
    comparison_second_app: "Segunda aplicación",
    comparison_analyze: "Analizar y comparar",
    comparison_results: "Resultados de la comparación",
    comparison_summary: "Resumen",
    comparison_winner: "Ganador",
    vs: "VS",
    
    // Accessibility evaluation criteria (Technology Acceptance Model)
    comparison_criterion_academicAccessibility: "Mejora significativamente mi accesibilidad académica",
    comparison_criterion_fullParticipation: "Me ayuda a participar plenamente en las actividades",
    comparison_criterion_easeOfUse: "Es fácil de usar para mí",
    comparison_criterion_adaptableInterface: "Interfaz adaptable a mis necesidades",
    comparison_criterion_assistanceTechnology: "Funciona bien con tecnologías de asistencia",
    comparison_criterion_documentation: "Documentación clara de accesibilidad",
    comparison_criterion_positiveAttitude: "Me gusta usar esta herramienta",
    comparison_criterion_dataSecurity: "Confío en la seguridad de mis datos",
    comparison_criterion_continuedUse: "Probablemente seguiré usándola",
    comparison_criterion_recommendation: "Se la recomendaría a otros",
  },
};

let currentLanguage = localStorage.getItem("language") || "fr";

function changeLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("language", lang);
  
  // Update all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      if (element.tagName === "SELECT") {
        // For select options
        element.querySelectorAll("option").forEach(option => {
          const optKey = option.getAttribute("data-i18n");
          if (optKey && translations[lang][optKey]) {
            option.textContent = translations[lang][optKey];
          }
        });
      } else if (element.tagName === "OPTION") {
        element.textContent = translations[lang][key];
      } else {
        element.textContent = translations[lang][key];
      }
    }
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = lang;
}

// Initialize language on page load
function initializeLanguage() {
  // Update custom dropdown label
  const languageLabel = document.getElementById("languageLabel");
  if (languageLabel) {
    const langNames = { fr: "Français", en: "English", es: "Español" };
    languageLabel.textContent = langNames[currentLanguage] || "Français";
  }
  
  // Mark active option in dropdown
  const options = document.querySelectorAll("#languageDropdown .select-option");
  options.forEach((opt, idx) => {
    const optLang = ["fr", "en", "es"][idx];
    if (optLang === currentLanguage) {
      opt.classList.add("active");
    } else {
      opt.classList.remove("active");
    }
  });
  
  changeLanguage(currentLanguage);
}

// Toggle language dropdown
function toggleLanguageDropdown() {
  const dropdown = document.getElementById("languageDropdown");
  const toggle = dropdown?.closest(".custom-select").querySelector(".select-toggle");
  
  if (dropdown && toggle) {
    dropdown.classList.toggle("active");
    toggle.classList.toggle("active");
  }
}

// Select language from dropdown
function selectLanguage(lang, langLabel) {
  currentLanguage = lang;
  localStorage.setItem("language", lang);
  
  // Update label
  const languageLabel = document.getElementById("languageLabel");
  if (languageLabel) {
    languageLabel.textContent = langLabel;
  }
  
  // Update active state
  const options = document.querySelectorAll("#languageDropdown .select-option");
  options.forEach(opt => opt.classList.remove("active"));
  event.target.classList.add("active");
  
  // Close dropdown
  const dropdown = document.getElementById("languageDropdown");
  const toggle = dropdown?.closest(".custom-select").querySelector(".select-toggle");
  
  if (dropdown && toggle) {
    dropdown.classList.remove("active");
    toggle.classList.remove("active");
  }
  
  // Apply language changes
  changeLanguage(lang);
}

// Close language dropdown when clicking outside
document.addEventListener("click", function(event) {
  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect && !languageSelect.contains(event.target)) {
    const dropdown = document.getElementById("languageDropdown");
    const toggle = languageSelect.querySelector(".select-toggle");
    
    if (dropdown && toggle) {
      dropdown.classList.remove("active");
      toggle.classList.remove("active");
    }
  }
});

// Run on page load
document.addEventListener("DOMContentLoaded", initializeLanguage);
