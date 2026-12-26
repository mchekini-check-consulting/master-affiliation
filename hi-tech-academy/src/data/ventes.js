// Copy des pages de vente, par formation (modèle « bénéfice + curiosité » du
// skill page-vente) : accroche, promesse, programme réécrit en clusters,
// cible, CTA (2 variantes) et arguments marketing. Le contenu officiel
// (programme réglementaire, sections Qualiopi) reste dans formations.jsx.
// Les preuves (photos, captures, témoignages, formateur) sont dans `preuves`.

export const ventes = {
  'kubernetes-fondamentaux': {
    // Couleur propre à la formation : fond sombre du héro, accent clair (sur-titres,
    // chiffres du programme), trait (filets sur le fond). Texte courant : blanc.
    accroche: 'Et si vous déployiez votre première application sur Kubernetes dès ce soir ?',
    promesse:
      "Aujourd'hui, Kubernetes vous semble réservé aux experts DevOps. Dans une journée, vous aurez déployé, exposé et configuré une application complète sur un vrai cluster Azure, et vous saurez expliquer chaque étape en entretien comme en réunion d'architecture.",
    clusters: [
      {
        titre: 'Prenez le contrôle du standard qui fait tourner le cloud',
        items: [
          "L'orchestration décodée : pourquoi les entreprises s'arrachent ceux qui maîtrisent Kubernetes",
          "L'architecture d'un cluster expliquée simplement : les pièces qui font tout fonctionner",
          'kubectl : les commandes qui vous rendent opérationnel dès la première heure',
        ],
      },
      {
        titre: 'Déployez comme en production',
        items: [
          'Votre premier Pod sur un vrai cluster Azure, pas un simulateur',
          "Deployments : l'arme anti-panne qui relance vos applications toute seule",
          'Rolling update : mettez à jour sans couper le service, comme les géants du web',
        ],
      },
      {
        titre: 'Exposez et configurez sans vous tromper',
        items: [
          'Services : rendez votre application joignable en trois lignes de YAML',
          'Ingress : le routage HTTP que tout DevOps doit savoir expliquer en entretien',
          "ConfigMaps et Secrets : l'erreur de configuration que vous ne commettrez JAMAIS",
        ],
      },
      {
        titre: 'Repartez opérationnel, pas spectateur',
        items: [
          'TP fil rouge : une application complète déployée de bout en bout, par vous',
          'Évaluation finale corrigée en direct : sachez exactement où vous en êtes',
        ],
      },
    ],
    cible: {
      pour: [
        'Vous êtes développeur et « ça tourne sur Kubernetes » reste une boîte noire.',
        'Vous administrez des serveurs et les conteneurs arrivent dans votre périmètre.',
        'Vous préparez un entretien ou une certification et il vous faut du concret, vite.',
        'Votre équipe migre sur Kubernetes et vous refusez de subir la migration.',
      ],
      pasPour: [
        { texte: "Vous n'avez jamais touché ni Linux ni Docker : contactez-nous d'abord pour valider votre point de départ." },
        { texte: "Vous cherchez du très avancé (opérateurs, service mesh, multi-cluster) : parlons plutôt d'un programme sur mesure." },
      ],
    },
    ctaUrgence: 'Sessions dès 1 participant, accès en 24 h : la prochaine date peut être la vôtre.',
    ctaProjection: 'Demain à 17 h, votre application tournera sur un cluster Kubernetes réel.',
    // Titre de la section programme (facultatif ; sinon « N étapes, du premier pas à l'autonomie »).
    programmeTitre: '4 étapes, de la première commande au déploiement complet',
    // Preuves affichées sur la page de vente. Rien d'inventé : une chaîne vide
    // masque l'élément (voir PREUVES_VIDES et getVenteById).
    preuves: {
      hero: {
        image: '/images/kubernetes-hero-vente.webp',
        alt: 'Conteneurs de fret portant le logo Kubernetes, empilés sous un ciel bleu',
        sousTitre: '',
        // Garde les conteneurs (bas de l'image) dans le cadre plutôt que le
        // ciel vide du haut, sur un héro bien plus large que la photo.
        position: 'center 75%',
      },
      // Captures produit : « voici ce que vous recevez ». // À FOURNIR
      captures: [
        { image: '', legende: 'Votre espace de noms sur le cluster Azure AKS (kubectl)' },
        { image: '', legende: 'Le support de cours et les fiches de commandes (PDF)' },
        { image: '', legende: "L'attestation de fin de formation remise en fin de session" },
      ],
      // Avis recueillis lors des sessions Kubernetes (satisfaction à chaud).
      temoignages: [
        {
          texte: "Une formation claire, concrète et très bien rythmée. Les travaux pratiques m'ont permis d'être rapidement opérationnel dans mon entreprise.",
          nom: 'Yanis K.',
          role: 'Développeur DevOps',
          entreprise: '',
          photo: '',
          note: 5, // sur 5 — À VÉRIFIER dans l'évaluation de satisfaction à chaud
        },
        {
          texte: "Le formateur est pédagogue et maîtrise parfaitement son sujet. J'ai beaucoup apprécié la partie pratique et les échanges.",
          nom: 'Sarah L.',
          role: 'Administratrice systèmes',
          entreprise: '',
          photo: '',
          note: 5, // sur 5 — À VÉRIFIER dans l'évaluation de satisfaction à chaud
        },
      ],
      formateur: null, // À FOURNIR : { nom, titre, bio, photo, preuves: [] }
    },
    argumentsMarketing: [
      'Travaux pratiques sur un cluster Azure (AKS) réel, avec un espace dédié par stagiaire',
      'Une seule journée : le format le plus efficace pour débloquer un sujet technique',
      'Support de cours, fiches de commandes, énoncés et corrigés fournis',
    ],
  },

  'facturation-electronique-pennylane': {
    accroche: 'Septembre 2026 : votre trésorerie tiendra-t-elle le choc de la facture électronique ?',
    promesse:
      "Aujourd'hui, la réforme de la facturation électronique est un brouillard d'acronymes et d'échéances. Dans deux jours, vous saurez exactement ce qu'elle impose à VOTRE entreprise, vous repartirez avec votre plan de mise en conformité, et Pennylane sera devenu votre allié du quotidien.",
    clusters: [
      {
        titre: 'La réforme décodée, avant qu’elle ne vous coûte cher',
        items: [
          'Facture PDF vs facture électronique : la différence qui peut bloquer votre trésorerie',
          'E-invoicing, e-reporting, Plateforme Agréée : le jargon enfin traduit en langage humain',
          'Le schéma en Y : comprenez où passent vos factures (et vos données)',
          "Le calendrier 2026-2027 appliqué à votre entreprise, et ce qui arrive si vous attendez",
          'Sanctions : les amendes jusqu’à 15 000 €/an... et les vrais coûts cachés',
        ],
      },
      {
        titre: 'Votre plan de conformité, pas celui du voisin',
        items: [
          'Choisir sa Plateforme Agréée : les critères que les vendeurs ne mettent pas en avant',
          'La checklist de mise en conformité complète : repartez avec la vôtre',
          'Cas pratiques par profil : artisan, commerçant, prestataire, e-commerçant. Lequel êtes-vous ?',
          'Atelier diagnostic : votre état des lieux personnalisé, corrigé en direct',
        ],
      },
      {
        titre: 'Pennylane : de zéro à autonome',
        items: [
          'Votre première facture conforme : devis → facture → envoi, en quelques clics',
          'Factures fournisseurs : la réception automatique qui vide votre boîte mail',
          'Rapprochement bancaire : la comptabilité qui se construit (presque) toute seule',
          'Trésorerie en temps réel et relances automatiques : retrouvez le sommeil',
          'Atelier fil rouge : un cycle complet de facturation, réalisé par VOUS',
        ],
      },
    ],
    cible: {
      pour: [
        'Vous dirigez une TPE/PME et vos factures partent encore en Word, Excel ou PDF.',
        'Vous êtes indépendant et la réforme vous semble être « un truc de comptables ».',
        "Vous gérez l'administratif d'une petite structure et voulez anticiper au lieu de subir.",
        'Votre cabinet vous propose Pennylane et vous voulez en tirer le maximum.',
      ],
      pasPour: [
        { texte: 'Vous pilotez la direction financière d’un grand groupe déjà outillé : cette formation vise les TPE/PME.' },
        { texte: "Vous cherchez surtout à exploiter l'IA dans votre quotidien professionnel", redirige: 'ia-pour-tous' },
      ],
    },
    ctaUrgence: "Septembre 2026 approche : chaque mois d'avance est un mois de sérénité gagné.",
    ctaProjection: 'Dans deux jours, votre plan de conformité sera prêt, et Pennylane n’aura plus de secrets.',
    // Preuves de la page de vente — À FOURNIR avant mise en ligne. Une chaîne
    // vide masque l'élément ; ne rien inventer (voir PREUVES_VIDES).
    preuves: {
      hero: {
        image: '/images/pennylane-hero.png',
        alt: 'Logo Pennylane sur fond vert sombre',
        sousTitre: '',
        position: 'center',
      },
      ambiance: { objectifs: '/images/pennylane-objectifs.jpg' },
      captures: [
        { image: '', legende: '' },
        { image: '', legende: '' },
        { image: '', legende: '' },
      ],
      temoignages: [],
      formateur: null,
    },
    argumentsMarketing: [
      'Formation non technique, pensée pour les dirigeants et leurs équipes, sans prérequis',
      'Un environnement de démonstration Pennylane par participant : vous manipulez, vous ne regardez pas',
      'Checklist de conformité et plan d’action 30 jours inclus, prêts à appliquer',
    ],
  },

  'ia-pour-tous': {
    accroche: "Ils gagnent 5 heures par semaine avec l'IA. Pourquoi pas vous ?",
    promesse:
      "Aujourd'hui, vous utilisez peut-être l'IA « de temps en temps », sans méthode. Après 80 heures 100 % pratiques, l'IA rédigera avec vous, analysera vos documents, créera vos visuels et automatisera vos tâches répétitives. Vous saurez exactement quand lui faire confiance, et quand vous méfier.",
    clusters: [
      {
        titre: "Comprenez enfin ce que l'IA sait (et ne sait pas) faire",
        items: [
          'Claude, Gemini, Mistral… : quelle IA est faite pour VOUS ?',
          'Le secret des utilisateurs efficaces : pourquoi ils combinent plusieurs IA',
          "Hallucinations : repérez les erreurs de l'IA avant qu'elles vous coûtent du temps",
          'Vie privée : les données à ne jamais partager avec une IA',
        ],
      },
      {
        titre: 'Des réponses dix fois meilleures, systématiquement',
        items: [
          'La méthode en 4 étapes qui transforme vos résultats dès le premier jour',
          'Les techniques des utilisateurs avancés, expliquées simplement',
          'Configurez une fois, gagnez du temps pour toujours : projets et assistants personnalisés',
          "Votre bibliothèque de prompts : l'actif qui prend de la valeur chaque semaine",
        ],
      },
      {
        titre: 'Gagnez des heures dès la première semaine',
        items: [
          'E-mails, courriers, CV : rédigez en 5 minutes ce qui prenait une heure',
          'Contrats et rapports : faites-les analyser avant de les lire en détail',
          "RAG : branchez l'IA sur VOS documents et obtenez des réponses fiables et sourcées",
          "Deep Research : un rapport documenté en 10 minutes au lieu d'une journée",
          'Langues, organisation, apprentissage : votre assistant personnel disponible 24 h/24',
        ],
      },
      {
        titre: 'Créez ce que vous pensiez réservé aux professionnels',
        items: [
          'Images de qualité : les bons outils et les bons prompts',
          'Vidéos sans caméra, voix et musique : ce qui est réellement possible aujourd’hui',
          'Votre site web et vos premières applications web et mobiles, sans code',
          'Présentations professionnelles en quelques minutes',
        ],
      },
      {
        titre: "Passez à la vitesse supérieure : l'IA qui AGIT",
        items: [
          "Vos premiers agents IA : quand l'IA arrête de répondre et commence à agir",
          'Connecteurs et MCP : reliez votre IA à Gmail, votre agenda, vos outils',
          'Automatisez vos tâches répétitives, sans écrire une ligne de code',
          "Deepfakes et arnaques : reconnaissez les contenus falsifiés avant d'en être victime",
          'Atelier final : repartez avec VOTRE boîte à outils IA personnalisée',
        ],
      },
    ],
    cible: {
      pour: [
        "Vous entendez parler d'IA partout et vous refusez de rester sur le quai.",
        'Vous utilisez déjà l\'IA « un peu », sans méthode ni résultats constants.',
        'Vous êtes entrepreneur, salarié ou indépendant et vos journées sont trop courtes.',
        "Vous voulez aussi protéger votre famille des arnaques et deepfakes qui explosent.",
      ],
      pasPour: [
        { texte: 'Vous êtes développeur et voulez construire des applications IA', redirige: 'ia-for-tech' },
        { texte: 'Vous voulez lancer un business entier opéré par des agents IA', redirige: 'ia-for-business' },
      ],
    },
    ctaUrgence: "Chaque semaine sans méthode, ce sont 5 heures que vous ne récupérerez pas.",
    ctaProjection: 'Dans quelques semaines, vos proches vous demanderont comment vous faites tout ça.',
    // Preuves de la page de vente — À FOURNIR avant mise en ligne. Une chaîne
    // vide masque l'élément ; ne rien inventer (voir PREUVES_VIDES).
    preuves: {
      hero: { image: '/images/ia-pour-tous-hero.jpg', alt: 'Personne utilisant l’IA au quotidien sur son ordinateur', sousTitre: '', position: 'center' },
      captures: [
        { image: '', legende: '' },
        { image: '', legende: '' },
        { image: '', legende: '' },
      ],
      temoignages: [],
      formateur: null,
    },
    argumentsMarketing: [
      'Aucun prérequis : pensée pour les non-techniciens, du premier clic aux agents IA',
      'Vous manipulez à chaque séance, sur VOS cas d’usage, pas des exemples théoriques',
      'Planning des séances défini avec vous : compatible avec une activité professionnelle',
    ],
  },

  'essentiel-ia': {
    accroche: "21 heures pour maîtriser l'IA et l'appliquer à votre métier. Pas une de plus.",
    promesse:
      "Aujourd'hui, l'IA vous intrigue mais votre agenda déborde. En 21 heures, vous repartez avec une méthode éprouvée, votre environnement configuré, et 2 à 3 workflows construits pour VOTRE poste, applicables dès le lendemain matin.",
    clusters: [
      {
        titre: "Comprenez l'IA en une matinée, sans une ligne de technique",
        items: [
          'Claude, Gemini, Mistral… : quelle IA pour VOTRE usage ?',
          "Hallucinations : repérez les réponses inventées avant qu'elles vous coûtent cher",
          "Vie privée : les données à ne JAMAIS confier à une IA",
        ],
      },
      {
        titre: 'Des réponses dix fois meilleures, dès le premier essai',
        items: [
          'La méthode en 4 étapes qui transforme vos résultats immédiatement',
          'Configurez une fois, gagnez du temps pour toujours : projets et instructions',
          "Votre bibliothèque de prompts : l'actif qui prend de la valeur chaque semaine",
          "L'IA relecteur : plus un e-mail sensible ne part sans filet",
        ],
      },
      {
        titre: 'Gagnez des heures sur votre semaine de travail',
        items: [
          'E-mails, courriers, comptes rendus : rédigez en 5 minutes ce qui prenait une heure',
          'Contrats et rapports : faites-les analyser avant de les lire en détail',
          "RAG : branchez l'IA sur VOS documents et obtenez des réponses fiables et sourcées",
          "Deep Research : un rapport documenté en 10 minutes au lieu d'une journée",
        ],
      },
      {
        titre: 'Créez comme un pro, sans compétence technique',
        items: [
          'Images et présentations : des visuels professionnels en quelques minutes',
          'Votre site web ou application, créé sans code et publié pendant la formation',
        ],
      },
      {
        titre: "Votre métier, passé au crible de l'IA",
        items: [
          'Commercial & marketing : prospection et rendez-vous préparés en 5 minutes',
          "RH & administratif : offres, tri de CV et comptes rendus en un clin d'œil",
          'Gestion & finance : devis, factures et relances analysés avant vous',
          'Support client : des réponses types dans votre ton, prêtes à partir',
          'Atelier par profil : repartez avec 2 à 3 workflows construits pour VOTRE poste',
        ],
      },
      {
        titre: "L'IA qui agit, en toute sécurité",
        items: [
          "Vos premiers agents IA : quand l'IA arrête de répondre et commence à agir",
          'Connecteurs et MCP : reliez votre IA à Gmail et votre agenda',
          "Deepfakes et arnaques : reconnaissez les contenus falsifiés avant d'en être victime",
          "Atelier final : VOTRE boîte à outils IA métier, prête à l'emploi",
        ],
      },
    ],
    cible: {
      pour: [
        "Vous voulez les bénéfices de l'IA sans pouvoir bloquer 80 heures dans votre agenda.",
        'Vous utilisez l\'IA « un peu », sans méthode ni résultats constants.',
        "Vous attendez des cas d'usage concrets pour VOTRE métier, pas des démos génériques.",
        'Vous êtes salarié, indépendant ou dirigeant et chaque heure compte.',
      ],
      pasPour: [
        { texte: "Vous voulez explorer l'IA en profondeur, création et vie personnelle comprises", redirige: 'ia-pour-tous' },
        { texte: 'Vous voulez lancer un business entier opéré par des agents IA', redirige: 'ia-for-business' },
        { texte: 'Vous êtes développeur et voulez construire des applications IA', redirige: 'ia-for-tech' },
      ],
    },
    ctaUrgence: 'Sessions dès 1 participant, accès sous 24 h : 21 heures suffisent pour rattraper le train.',
    ctaProjection: 'À la dernière séance, vos workflows IA tourneront déjà sur vos vrais dossiers.',
    // Preuves de la page de vente — À FOURNIR avant mise en ligne. Une chaîne
    // vide masque l'élément ; ne rien inventer (voir PREUVES_VIDES).
    preuves: {
      hero: { image: '/images/essentiel-ia.jpg', alt: 'Lettres AI en relief sur fond bleu, symbole de l’intelligence artificielle', sousTitre: '', position: 'center' },
      captures: [
        { image: '', legende: '' },
        { image: '', legende: '' },
        { image: '', legende: '' },
      ],
      temoignages: [],
      formateur: null,
    },
    argumentsMarketing: [
      "21 heures : l'essentiel de l'IA, sans sacrifier la pratique",
      'Un module entier dédié à VOTRE métier : commercial, RH, gestion, support client',
      'Planning des séances défini avec vous : compatible avec une activité professionnelle',
    ],
  },

  'essentiel-agents-ia': {
    accroche: 'Votre premier agent IA, conçu, sécurisé et monitoré. En une journée.',
    promesse:
      "Aujourd'hui, vous utilisez l'IA en mode question-réponse. En 7 heures, vous comprenez ce qui fait un agent "
      + '(prompt système, outils, MCP, coûts) et vous en construisez un de bout en bout : conçu, connecté, protégé '
      + 'contre les prompt injections, testé avec des evals et monitoré. Sans écrire une ligne de code.',
    clusters: [
      {
        titre: 'Comprenez enfin ce qui se cache derrière un agent IA',
        items: [
          'LLM, tokens, contexte : les bases expliquées simplement, sans jargon inutile',
          "Chatbot ou agent : la différence qui change tout (répondre, ou agir)",
          "Le prompt système : l'identité de votre agent, sa mission et ses limites",
          'Les rôles system / user / assistant : qui parle, qui décide, qui répond',
        ],
      },
      {
        titre: "L'architecture d'un agent, expliquée simplement",
        items: [
          "Outils et function calling : donnez des bras à votre agent",
          'MCP : le standard qui connecte votre agent à vos outils et vos données',
          'AI gateway : un point de contrôle unique sur les accès et les quotas',
          'Routeur de modèles : la bonne requête vers le bon modèle, au bon prix',
        ],
      },
      {
        titre: 'Sécurité, qualité, coûts : gardez la main',
        items: [
          'Prompt injection : l\'attaque n° 1 contre les agents, et comment la bloquer',
          'Garde-fous : ce que votre agent ne doit jamais faire, jamais dire',
          'Evals : mesurez la qualité des réponses avant et après chaque changement',
          'Monitoring : suivez qualité, coûts et dérives une fois l\'agent en service',
        ],
      },
      {
        titre: 'Atelier fil rouge : votre agent de bout en bout',
        items: [
          "Un cas d'usage complet : l'assistant interne de l'ESN Novalis",
          'Vous concevez, connectez, sécurisez, testez et monitorez, étape par étape',
          'Plateformes no-code : aucun environnement à installer, aucun code à écrire',
          'Vous repartez avec la méthode et la grille de contrôle, applicables à VOS agents',
        ],
      },
    ],
    cible: {
      pour: [
        "Vous utilisez déjà ChatGPT ou Claude et voulez passer du chat à l'action.",
        "On vous parle d'agents, de MCP ou d'evals en réunion et vous voulez comprendre, concrètement.",
        'Vous voulez créer un premier agent utile sans dépendre d\'un développeur.',
        "Vous n'avez qu'une journée à y consacrer.",
      ],
      pasPour: [
        { texte: "Vous voulez d'abord acquérir les bases de l'IA générative au quotidien", redirige: 'essentiel-ia' },
        { texte: 'Vous êtes développeur et voulez construire des agents en production, avec du code', redirige: 'ia-for-tech' },
        { texte: 'Vous voulez lancer un business entier opéré par des agents IA', redirige: 'ia-for-business' },
      ],
    },
    ctaUrgence: 'Sessions dès 1 participant, accès sous 24 h : une seule journée à bloquer dans votre agenda.',
    ctaProjection: 'À la fin de la journée, votre agent tournera déjà, garde-fous et suivi des coûts compris.',
    // Preuves de la page de vente — À FOURNIR avant mise en ligne. Une chaîne
    // vide masque l'élément ; ne rien inventer (voir PREUVES_VIDES).
    preuves: {
      hero: { image: '/images/essentiel-agents-ia.jpg', alt: "Illustration d'un agent IA connecté à ses outils", sousTitre: '', position: 'center' },
      captures: [
        { image: '', legende: '' },
        { image: '', legende: '' },
        { image: '', legende: '' },
      ],
      temoignages: [],
      formateur: null,
    },
    argumentsMarketing: [
      '7 heures, une journée : le format le plus court du catalogue pour entrer dans les agents IA',
      "Un fil rouge de bout en bout : un agent conçu, sécurisé, testé et monitoré pendant la session",
      'Aucun code : atelier sur plateformes no-code, accessible à tous les métiers',
    ],
  },

  'ia-for-business': {
    accroche: 'Et si des agents IA travaillaient pour votre business pendant que vous dormez ?',
    promesse:
      "Aujourd'hui, vous avez une idée (ou l'envie d'en trouver une) et pas d'équipe. En 100 heures, vous lancez un micro-business réel : idée validée par le marché, marque et site en ligne, premiers prospects contactés, et une équipe d'agents IA qui prospecte, publie, facture et répond à vos clients.",
    clusters: [
      {
        titre: "Les fondations d'un business AI-first",
        items: [
          "L'état d'esprit AI-first : penser processus avant outils, l'erreur que font 90 % des entrepreneurs",
          'Agent, chatbot, automatisation : investissez au bon endroit dès le départ',
          'Votre boîte à outils Claude + MCP + n8n : installée, configurée, opérationnelle',
        ],
      },
      {
        titre: "Trouvez l'idée qui rapporte, avant d'investir un euro",
        items: [
          'Agents de recherche : détectez tendances, niches et douleurs de marché',
          'Validez votre idée en quelques jours, pas en six mois',
          'Analyse concurrentielle automatisée : la veille qui tourne sans vous',
          'Testez votre pricing face à des clients simulés, avant de vous lancer',
          'Business plan et prévisionnel co-construits : prêts pour un banquier',
        ],
      },
      {
        titre: 'Construisez sans développeur',
        items: [
          'Marque, logo, ton de voix : votre identité créée avec l’IA',
          'Votre site et votre landing page en ligne, pendant la formation',
          'Services productisés : l’offre qui se vend comme un produit',
          'Votre CRM opérationnel sans compétences techniques',
        ],
      },
      {
        titre: 'Vendez pendant que vous faites autre chose',
        items: [
          'Agents de prospection : des prospects qualifiés qui vous attendent chaque matin',
          'Cold outreach personnalisé à grande échelle, dans les règles du RGPD',
          'Votre machine à contenu : des posts qui se rédigent et se publient',
          'Un agent commercial sur votre site, disponible 24 h/24',
          'SEO et publicité assistés : amplifiez ce qui marche déjà',
        ],
      },
      {
        titre: 'Opérez en pilote automatique',
        items: [
          'Support client RAG : un SAV branché sur votre base de connaissances',
          "Devis, factures, relances : l'administratif qui se gère (presque) seul",
          'Tableaux de bord : vos KPIs collectés et analysés chaque semaine',
          "L'agent d'amélioration continue : votre funnel optimisé en boucle",
        ],
      },
      {
        titre: 'Pilotez, puis lancez pour de vrai',
        items: [
          'Orchestrez vos agents comme une équipe qui travaille ensemble',
          "RGPD et AI Act : restez serein pendant que d'autres improvisent",
          'Le ROI de chaque automatisation : quoi automatiser, quoi garder humain',
          'Projet fil rouge : repartez avec VOTRE micro-business lancé, pas une maquette',
        ],
      },
    ],
    cible: {
      pour: [
        "Vous avez une idée de business qui dort depuis des mois faute de temps ou d'équipe.",
        'Vous êtes indépendant ou dirigeant de TPE et vous voulez faire plus, sans embaucher.',
        "Vous voyez passer les success stories « IA + solo business » et voulez la méthode, pas le mythe.",
        'Vous êtes porteur de projet et refusez de brûler votre épargne avant d’avoir validé le marché.',
      ],
      pasPour: [
        { texte: "Vous voulez d'abord maîtriser l'IA dans votre quotidien avant de penser business", redirige: 'ia-pour-tous' },
        { texte: 'Vous êtes développeur et voulez construire vous-même des applications IA', redirige: 'ia-for-tech' },
      ],
    },
    ctaUrgence: 'Pendant que vous hésitez, vos concurrents outillent leurs agents.',
    ctaProjection: 'À la dernière séance, vous ferez la démonstration de VOTRE business, en ligne, opérationnel.',
    // Preuves de la page de vente — À FOURNIR avant mise en ligne. Une chaîne
    // vide masque l'élément ; ne rien inventer (voir PREUVES_VIDES).
    preuves: {
      hero: { image: '/images/ia-for-business-hero.jpg', alt: 'Entrepreneur pilotant son business avec l’IA', sousTitre: '', position: 'center' },
      ambiance: { objectifs: '/images/ia-for-business-objectifs.jpg' },
      captures: [
        { image: '', legende: '' },
        { image: '', legende: '' },
        { image: '', legende: '' },
      ],
      temoignages: [],
      formateur: null,
    },
    argumentsMarketing: [
      'Projet fil rouge : vous lancez un vrai micro-business, jalonné et évalué à chaque module',
      'Aucun prérequis technique : les fondamentaux IA sont couverts au module 1',
      'Gabarits inclus : prompts business, landing page, séquences de prospection, grilles ROI',
    ],
  },

  'ia-for-tech': {
    accroche: "RAG, agents, MCP, evals : les compétences que les recruteurs s'arrachent.",
    promesse:
      "Vous savez coder, et les tutoriels IA vous laissent au stade du prototype. En 45 heures, vous concevez, sécurisez et déployez une application agentique complète (RAG, MCP, evals, guardrails) au niveau d'exigence de la production. Elle rejoint votre portfolio ; les compétences, votre CV.",
    clusters: [
      {
        titre: 'Les fondamentaux qui font la différence en entretien',
        items: [
          "L'architecture des LLM au juste niveau : ce qu'un tech lead doit savoir expliquer",
          'Tokens, contexte, inférence : les implications concrètes dans votre code',
          'Petit modèle ou frontier ? La grille de décision qui divise vos coûts',
          'Open-source en local avec Ollama : souveraineté et données sensibles',
          'Context engineering : la compétence qui a remplacé le prompt engineering',
        ],
      },
      {
        titre: 'Intégrez comme en production, pas comme en démo',
        items: [
          'Les APIs Anthropic, OpenAI, Gemini : les différences qui comptent vraiment',
          'Retries, rate limits, coûts : le wrapper que tout code de production devrait avoir',
          'Tool use : donnez des capacités d’action au modèle, en gardant le contrôle',
          'Sorties structurées : du JSON validé Pydantic/Zod, jamais de parsing hasardeux',
          'Multimodal : vision, documents et audio via API, en pratique',
        ],
      },
      {
        titre: 'Le RAG que les tutoriels ne vous montrent pas',
        items: [
          'Votre premier pipeline complet, en moins de 100 lignes',
          'Hybrid search et reranking : les gains que la plupart des équipes laissent sur la table',
          "Agentic RAG : quand l'agent décide quoi chercher, où et quand",
          'RAG, fine-tuning ou long contexte ? Le framework de décision',
        ],
      },
      {
        titre: 'Des agents qui tiennent en production',
        items: [
          'ReAct, planning, mémoire : les architectures agentiques décortiquées',
          'LangGraph : des workflows stateful avec validation humaine',
          'MCP : consommez des serveurs, puis construisez et publiez le VÔTRE',
          'Sandboxing : faites agir un agent sans mettre en danger votre système',
          'Multi-agents : orchestrateur et sous-agents qui coopèrent vraiment',
        ],
      },
      {
        titre: 'Livrez fiable, sûr et conforme',
        items: [
          'Evals et LLM-as-judge : la compétence la plus demandée du marché',
          'Prompt injection et OWASP LLM Top 10 : attaquez pour mieux défendre',
          'Caching, fallbacks, routing multi-modèles : des coûts divisés, des pannes invisibles',
          'RGPD et AI Act : ce que la réglementation change dans vos architectures',
        ],
      },
      {
        titre: 'Le développeur orchestrateur',
        items: [
          'Claude Code en profondeur : spec-driven development, agents parallèles, CI/CD',
          "Workflows d'équipe : revues IA, CLAUDE.md, contexte partagé",
          'Projet final : votre application agentique déployée, dans votre portfolio',
        ],
      },
    ],
    cible: {
      pour: [
        'Vous êtes développeur et vos POC IA ne passent jamais le cap de la production.',
        'Vous êtes data engineer ou architecte et le sujet « agents » arrive dans votre roadmap.',
        'Vous êtes tech lead et votre équipe attend de vous une vision claire du paysage IA.',
        'Vous préparez votre prochain poste et voulez des preuves, pas des badges en ligne.',
      ],
      pasPour: [
        { texte: 'Vous ne programmez pas : commencez par l’IA au quotidien', redirige: 'ia-pour-tous' },
        { texte: 'Vous voulez lancer un business opéré par des agents, sans coder', redirige: 'ia-for-business' },
      ],
    },
    ctaUrgence: "Les postes « AI engineer » se multiplient : ceux qui savent déployer passent devant.",
    ctaProjection: 'À la fin, vous montrerez une application agentique en production, pas un notebook.',
    // Preuves de la page de vente — À FOURNIR avant mise en ligne. Une chaîne
    // vide masque l'élément ; ne rien inventer (voir PREUVES_VIDES).
    preuves: {
      hero: { image: '/images/ia-for-tech-hero.jpg', alt: 'Développeur construisant des applications avec l’IA', sousTitre: '', position: 'center' },
      captures: [
        { image: '', legende: '' },
        { image: '', legende: '' },
        { image: '', legende: '' },
      ],
      temoignages: [],
      formateur: null,
    },
    argumentsMarketing: [
      'Environnements pré-configurés : vous codez dès la première heure, clés API et infra fournies',
      'Un projet final réel dans votre portfolio, construit brique par brique',
      'Le paysage 2026 sans dogmatisme : SDKs, frameworks et arbitrages justifiés',
    ],
  },
  'management-processus-ia': {
    // Titre du héro. L'intitulé officiel (formations.jsx) est trop long pour un
    // <h1> : il reste celui du programme, des documents et de l'onglet.
    titreCourt: "Manager avec l'IA",
    accroche: "Vos équipes utilisent déjà l'IA. La question est : avec ou sans vous ?",
    promesse:
      "Aujourd'hui, chacun bricole dans son coin : outils non validés, données sensibles exposées, contenus jamais vérifiés. Après 3 journées sur VOS processus, vous repartez avec une stratégie d'intégration conforme (AI Act, RGPD), un processus d'équipe réellement transformé, des assistants configurés et les indicateurs pour piloter la suite.",
    clusters: [
      {
        titre: 'Cadrez avant que ça déborde',
        items: [
          "AI Act, RGPD : ce qu'un manager doit savoir, sans jargon juridique",
          'La charte d’usage IA de votre équipe, rédigée pendant la formation',
          'Données sensibles : ce qui ne doit JAMAIS partir dans un outil public',
          "Hallucinations et biais : repérez les erreurs avant qu'elles coûtent cher",
        ],
      },
      {
        titre: 'Transformez vos processus, pas vos organigrammes',
        items: [
          'La matrice valeur/faisabilité : quelles tâches confier à l’IA en priorité',
          'Répartition humain/IA : l’IA produit, votre équipe décide',
          'Conduite du changement : embarquer l’équipe sans créer de fracture',
          'Un plan de reconfiguration concret pour votre processus fil rouge',
        ],
      },
      {
        titre: 'Outillez votre quotidien de manager',
        items: [
          'Prompting avancé : la structure RCTF qui change la qualité des réponses',
          'Assistants personnalisés : configurez une fois, toute l’équipe en profite',
          'RAG : des réponses fiables appuyées sur VOS documents internes',
          'Réunions augmentées : relevé de décisions en 5 minutes au lieu de 30',
        ],
      },
      {
        titre: 'Produisez des contenus fiables',
        items: [
          'Comptes rendus, annonces, e-mails délicats : premier jet immédiat, relecture maîtrisée',
          'Tableaux de bord : l’IA analyse et commente, vos chiffres restent les vôtres',
          'Images, audio, vidéo : la création utile, accessible et sécurisée',
          'La check-list de vérification avant toute diffusion',
        ],
      },
      {
        titre: 'Installez la démarche qui dure',
        items: [
          'Indicateurs avant/après : prouvez le gain, ajustez ce qui déçoit',
          'Veille réglementaire et technologique en 30 minutes par mois',
          'Atelier fil rouge : un processus de votre équipe transformé de bout en bout',
          'Votre plan d’action à 2 semaines et à 3 mois',
        ],
      },
    ],
    cible: {
      pour: [
        "Vous managez une équipe et l'IA s'invite dans vos processus, avec ou sans cadre.",
        'Vous dirigez une petite structure et cherchez des gains concrets sans embaucher.',
        'Vous voulez des livrables réutilisables dès le lendemain, pas un tour d’horizon théorique.',
        'Vous devez répondre aux exigences de conformité (RGPD, AI Act) sans juriste dédié.',
      ],
      pasPour: [
        { texte: "Vous découvrez l'IA à titre personnel, sans équipe à manager", redirige: 'ia-pour-tous' },
        { texte: 'Vous voulez construire un business entier opéré par des agents IA', redirige: 'ia-for-business' },
      ],
    },
    ctaUrgence: "Chaque semaine sans cadre, ce sont des données exposées et des heures perdues par toute l'équipe.",
    ctaProjection: 'Dans un mois, votre équipe suit un processus transformé, mesuré et conforme.',
    preuves: {
      hero: { image: '/images/management-processus-ia.jpg', alt: 'Équipe en réunion de travail autour de deux ordinateurs portables', sousTitre: '', position: 'center' },
      captures: [
        { image: '', legende: '' },
        { image: '', legende: '' },
        { image: '', legende: '' },
      ],
      temoignages: [],
      formateur: null,
    },
    argumentsMarketing: [
      'Ateliers menés sur les processus réels de VOTRE équipe : charte, cartographie et assistants livrés',
      'Format manager : 3 journées à distance, session ouverte à partir de 1 participant',
      'Conformité intégrée à chaque étape : AI Act, RGPD, sécurité des données, sobriété numérique',
    ],
  },
};

// Gabarit vide des preuves : garantit la forme du bloc pour les composants,
// qui n'ont ainsi jamais à tester l'existence des clés.
const PREUVES_VIDES = {
  hero: { image: '', alt: '', sousTitre: '', position: 'center' },
  captures: [],
  temoignages: [],
  formateur: null,
};

// Photos d'AMBIANCE de la page de vente (fond du héro, colonnes photo des
// sections). Ce sont des visuels génériques du site, pas des preuves : ils
// rendent la page vivante sans rien affirmer. Chaque formation peut les
// remplacer via `preuves.ambiance`.
const AMBIANCE_PAR_DEFAUT = {
  hero: '/images/ee46959d2_course-04.webp',        // éditeur de code, sombre
  objectifs: '/images/ce6db5335_generated_76fdd024.png', // atelier à deux, sombre
  programme: '/images/3ec49cd4c_course-09.webp',   // laptop, code
  methode: '/images/0002848c7_istock-2177184303.jpg', // développeur, écrans
  tarif: '/images/profil-professionnels.jpg',      // équipe en réunion (B2B)
};

export function getVenteById(id) {
  const vente = ventes[id];
  if (!vente) return undefined;
  const preuves = vente.preuves ?? {};
  return {
    ...vente,
    // Une seule palette pour toutes les pages formation : l'aplat marine de
    // la charte (celle de Kubernetes). Plus de couleur propre à chaque formation.
    couleur: { fond: '#002d74', accent: '#9cbdff', trait: '#002d74' },
    preuves: {
      ...PREUVES_VIDES,
      ...preuves,
      hero: { ...PREUVES_VIDES.hero, ...(preuves.hero ?? {}) },
      ambiance: { ...AMBIANCE_PAR_DEFAUT, ...(preuves.ambiance ?? {}) },
      // Une capture sans image n'est pas affichable : on ne garde que les autres.
      captures: (preuves.captures ?? []).filter((c) => c.image),
    },
  };
}

/** Tous les avis réels du catalogue, avec la formation d'origine (accueil). */
export function getTousLesTemoignages() {
  return Object.entries(ventes).flatMap(([formationId, v]) =>
    (v.preuves?.temoignages ?? []).map((t) => ({ ...t, formationId })));
}
