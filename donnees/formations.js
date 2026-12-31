/* ==================================================
   Matricule : 24145
   Rôle      : les 7 formations
   ================================================== */

// Source : les 7 pages de formation de supnum.mr, résumées. Relevé du 30 décembre 2026.
// effectif : année 2025-2026
// programme : une ligne par année ou semestre, [période, matières]
const FORMATIONS = [
  {
    id: "dsi",
    sigle: "DSI",
    nom: "Développement des systèmes informatiques",
    type: "licence",
    objectif: "Concevoir, développer et sécuriser les applications et les systèmes d’information.",
    duree: "3 ans, 180 crédits",
    ouverture: "2021-2022",
    effectif: "291 étudiants, dont 44 % d’étudiantes",
    responsables: "Dr Meya Haroune",
    competences: [
      "Développer des applications web et mobiles (Python, Java/JEE)",
      "Modéliser et administrer des bases de données relationnelles et NoSQL",
      "Appliquer le génie logiciel, DevOps et la gestion de projet agile",
      "Déployer des services virtualisés et dans le cloud",
      "Protéger les applications et les données"
    ],
    programme: [
      ["L1", "Algorithmique, C++ et Python, technologies web, bases de données, systèmes d’exploitation, réseaux, mathématiques, certification Pix, projet"],
      ["L2", "Java, structures de données, génie logiciel, Oracle, web avec Python, DevOps, apprentissage automatique, recherche opérationnelle, JEE, mobile, NoSQL, sécurité, droit du numérique"],
      ["L3", "Services web et SOA, big data, virtualisation et cloud, JEE avancé, projets agiles, entrepreneuriat, certifications Oracle et Python, projet de fin de cursus"]
    ],
    stages: "Projets à partir du deuxième semestre, stage de 2 mois en L2, puis stage de fin d’études de 4 mois en L3.",
    certifications: "Pix, Oracle, Python",
    debouches: [
      "Développeur web, mobile ou full-stack",
      "Analyste-programmeur, concepteur de systèmes d’information",
      "Administrateur de bases de données",
      "Ingénieur DevOps junior",
      "Créateur d’entreprise numérique"
    ],
    poursuite: "Masters de SupNum, dont DEML et Cybersécurité, ou établissements partenaires.",
    admission: "Bac C, D ou T, ou bac scientifique étranger. 80 places en 2026-2027.",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-dsi.pdf",
    page: "https://supnum.mr/formations/licence-developpement-systemes-informatiques/"
  },
  {
    id: "rss",
    sigle: "RSS",
    nom: "Réseaux, systèmes et sécurité",
    type: "licence",
    objectif: "Installer, administrer et sécuriser les infrastructures informatiques.",
    duree: "3 ans, 180 crédits",
    ouverture: "2021-2022",
    effectif: "132 étudiants, dont 47 % d’étudiantes",
    responsables: "Dr Mamadou Tourad Diallo",
    competences: [
      "Installer et administrer des réseaux locaux et étendus, fixes et mobiles",
      "Administrer des systèmes Linux et Windows",
      "Sécuriser les réseaux et les serveurs",
      "Mettre en place la téléphonie sur IP, la virtualisation et le cloud",
      "Superviser une infrastructure et gérer les incidents"
    ],
    programme: [
      ["L1", "Algorithmique, bases de l’informatique, réseaux, systèmes logiques, systèmes d’exploitation, services réseaux, mathématiques, certification Pix, projet"],
      ["L2", "Réseaux mobiles, administration systèmes et réseaux, sécurité, bases de données, Java, apprentissage automatique, téléphonie sur IP, mobile, droit du numérique"],
      ["L3", "Réseaux fixes, services web, big data, virtualisation et cloud, projets agiles, entrepreneuriat, certifications Cisco CCNA et Python, projet de fin de cursus"]
    ],
    stages: "Projets à partir du deuxième semestre, stage de 2 mois en L2, puis stage de fin d’études de 4 mois en L3.",
    certifications: "Pix, Cisco CCNA, Python",
    debouches: [
      "Administrateur systèmes et réseaux",
      "Technicien ou ingénieur réseaux et télécommunications",
      "Analyste sécurité (SOC) junior",
      "Technicien cloud et virtualisation",
      "Intégrateur de solutions réseaux"
    ],
    poursuite: "Masters de SupNum, dont DEML et Cybersécurité, ou établissements partenaires.",
    admission: "Bac C, D ou T, ou bac scientifique étranger. 30 places en 2026-2027.",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-rss.pdf",
    page: "https://supnum.mr/formations/licence-reseaux-systemes-securite/"
  },
  {
    id: "dwm",
    sigle: "DWM",
    nom: "Développement web et multimédia",
    type: "licence",
    objectif: "Créer des sites, des interfaces et des contenus graphiques et audiovisuels.",
    duree: "3 ans, 180 crédits",
    ouverture: "2021-2022",
    effectif: "78 étudiants, dont 50 % d’étudiantes",
    responsables: "Dr Cheikhane Seyed",
    competences: [
      "Développer des sites et des applications web et mobiles",
      "Concevoir des interfaces UX/UI et des chartes graphiques",
      "Produire des contenus graphiques, animés (2D/3D) et audiovisuels",
      "Utiliser des CMS et des outils de PAO",
      "Améliorer le référencement et la sécurité des sites"
    ],
    programme: [
      ["L1", "Algorithmique, technologies et langages web, bases de données, CMS et PAO, mathématiques, certification Pix, projet"],
      ["L2", "Codage numérique, multimédia avancé, systèmes d’information, Java, IA, JEE, mobile, infographie, animation 2D/3D, réseaux et sécurité, droit du numérique"],
      ["L3", "Référencement web, services web, big data, cloud, projets agiles, entrepreneuriat, certifications UX design et Python, projet de fin de cursus"]
    ],
    stages: "Projets à partir du deuxième semestre, stage de 2 mois en L2, puis stage de fin d’études de 4 mois en L3.",
    certifications: "Pix, UX design, Python",
    debouches: [
      "Développeur web et mobile",
      "Designer UX/UI, webdesigner",
      "Infographiste, motion designer",
      "Chargé de communication numérique, community manager",
      "Spécialiste du référencement"
    ],
    poursuite: "Masters de SupNum, dont DEML et Cybersécurité, ou établissements partenaires.",
    admission: "Bac C, D ou T, ou bac scientifique étranger. 30 places en 2026-2027.",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-dwm.pdf",
    page: "https://supnum.mr/formations/licence-developpement-web-multimedia/"
  },
  {
    id: "ids",
    sigle: "IDS",
    nom: "Ingénierie des données et statistiques",
    type: "licence",
    objectif: "Collecter, analyser et présenter les données, surtout en économie, en finance et en banque.",
    duree: "3 ans, 180 crédits",
    ouverture: "Rentrée 2025 (L1 et L2 ouvertes en 2026-2027)",
    effectif: "30 étudiants en L1, dont 43 % d’étudiantes",
    responsables: "Dr Meya Haroune",
    competences: [
      "Collecter, nettoyer et interroger des données (SQL, NoSQL)",
      "Analyser avec la statistique et l’économétrie",
      "Construire des tableaux de bord",
      "Traiter le big data (Hadoop, Spark, Airflow)",
      "Entraîner et évaluer des modèles d’apprentissage automatique"
    ],
    programme: [
      ["L1", "Algèbre, analyse, probabilités, statistique descriptive, économie, algorithmique, Python, SQL, technologies web, Linux, certification Pix, projet"],
      ["L2", "Analyse avec R, NoSQL, tableaux de bord, statistique inférentielle, économétrie, apprentissage automatique, deep learning, big data, ETL, séries temporelles, finance"],
      ["L3", "Data mining, text mining, scoring, données en économie et finance, SIG, cloud, certifications Agile/Scrum et Spark, entrepreneuriat, projet"]
    ],
    stages: "Un projet chaque année, puis stage de fin d’études de 4 à 6 mois en L3.",
    certifications: "Pix, Agile/Scrum, Spark",
    debouches: [
      "Analyste de données",
      "Technicien ou ingénieur data junior",
      "Chargé d’études statistiques",
      "Analyste en banque, assurance ou finance",
      "Développeur de tableaux de bord (BI)"
    ],
    poursuite: "Master, en particulier le master DEML de SupNum.",
    admission: "Bac C ou T, ou bac scientifique étranger. 30 places en 2026-2027.",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-ids.pdf",
    page: "https://supnum.mr/formations/licence-ingenierie-donnees-statistiques/"
  },
  {
    id: "isca",
    sigle: "ISCA",
    nom: "Ingénierie des systèmes connectés et autonomes",
    type: "licence",
    objectif: "Concevoir et déployer des objets connectés, des robots et des drones.",
    duree: "3 ans, 180 crédits",
    ouverture: "Rentrée 2025 (L1 et L2 ouvertes en 2026-2027)",
    effectif: "33 étudiants en L1, dont 45 % d’étudiantes",
    responsables: "Dr Tourad Diallo, Dr Mohamed Ould-Elhassen Aoueileyine, Dr Yahjeb Bouha",
    competences: [
      "Concevoir des circuits et des systèmes électroniques embarqués",
      "Programmer des cibles embarquées sous Linux",
      "Déployer des architectures et des protocoles IoT sécurisés",
      "Intégrer l’IA dans des systèmes embarqués",
      "Fabriquer des prototypes de robots, de drones et d’objets connectés"
    ],
    programme: [
      ["L1", "Mathématiques, bases de l’informatique et des réseaux, algorithmique, Python, bases de données, web, systèmes logiques, composants électroniques, certification Pix, atelier"],
      ["L2", "Java, structures de données, cibles embarquées, apprentissage automatique, robotique 4.0, Linux embarqué, IA pour l’embarqué, JEE, mobile, protocoles et sécurité IoT"],
      ["L3", "Services web, big data, cloud, plateformes IoT, fabrication d’objets, drones, circuits imprimés, systèmes satellitaires et industriels, projets agiles, entrepreneuriat"]
    ],
    stages: "Projets à partir du deuxième semestre, stage de 2 mois en L2, puis stage de fin d’études de 4 mois en L3.",
    certifications: "Pix",
    debouches: [
      "Développeur de systèmes embarqués et IoT",
      "Technicien ou ingénieur junior en robotique",
      "Intégrateur de solutions connectées",
      "Opérateur et développeur de drones",
      "Créateur d’entreprise technologique"
    ],
    poursuite: "Master en cybersécurité ou en données et IA, à SupNum ou chez ses partenaires.",
    admission: "Bac C, D ou T. 30 places en 2026-2027.",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-isca.pdf",
    page: "https://supnum.mr/formations/licence-systemes-connectes-autonomes/"
  },
  {
    id: "deml",
    sigle: "DEML",
    nom: "Data Engineering et Machine Learning",
    type: "master",
    objectif: "Maîtriser l’ingénierie des données et l’IA, jusqu’à la mise en production des modèles.",
    duree: "2 ans, 120 crédits",
    ouverture: "",
    effectif: "40 étudiants, dont 50 % d’étudiantes",
    responsables: "Dr Meya Haroune, Dr Mohamed Lemine Ahmed Sidi",
    competences: [
      "Construire des pipelines de données et des systèmes big data",
      "Entraîner des modèles de machine learning et de deep learning",
      "Mettre des modèles en production (MLOps)",
      "Utiliser l’IA générative et les grands modèles de langage",
      "Respecter l’éthique et la gouvernance des données"
    ],
    programme: [
      ["S1", "Mathématiques pour le ML, algorithmique avancée, systèmes distribués, ETL et pipelines, machine learning, Data Challenge, gestion de projet data, anglais"],
      ["S2", "Deep learning, traitement du langage naturel, séries temporelles, big data et streaming, MLOps I, IA responsable, sécurité des systèmes de ML, projet"],
      ["S3", "Apprentissage par transfert, IA générative, IoT et maintenance prédictive, ML pour la cybersécurité, MLOps II, projet de recherche, projet capstone"],
      ["S4", "Stage en entreprise, ou stage de recherche et mémoire"]
    ],
    stages: "Stage de 4 à 6 mois en entreprise (parcours professionnel) ou en recherche (parcours recherche).",
    certifications: "",
    debouches: [
      "Data engineer, data scientist",
      "Ingénieur machine learning ou MLOps",
      "Ingénieur R&D en intelligence artificielle",
      "Chercheur ou enseignant-chercheur après un doctorat",
      "Responsable données"
    ],
    poursuite: "Doctorat, après le parcours recherche.",
    admission: "Licence en informatique, en données ou dans un domaine proche. 25 places.",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-master-deml.pdf",
    page: "https://supnum.mr/formations/master-data-engineering-machine-learning/"
  },
  {
    id: "cyber",
    sigle: "Cybersécurité",
    nom: "Cybersécurité",
    type: "master",
    objectif: "Protéger les systèmes d’information, anticiper les risques et gérer les incidents.",
    duree: "2 ans, 120 crédits",
    ouverture: "Rentrée 2025",
    effectif: "20 étudiants en M1, dont 55 % d’étudiantes",
    responsables: "Dr Tourad Diallo, Dr Sidi Biha",
    competences: [
      "Réaliser des tests d’intrusion et sécuriser des applications web",
      "Utiliser la cryptographie",
      "Analyser des malwares",
      "Détecter les attaques et répondre aux incidents",
      "Gérer les risques et la conformité"
    ],
    programme: [
      ["S1", "Mathématiques pour la sécurité, cryptographie, réseaux avancés, programmation système, tests d’intrusion, sécurité web, laboratoire I, droit et éthique, machine learning, anglais"],
      ["S2", "Renseignement sur la menace, Rust, sécurité des données, analyse de malwares, cryptographie appliquée, détection d’intrusion, gestion des accès, laboratoire II"],
      ["S3", "Tronc commun, puis une option. SOAT : sécurité offensive et analyse technique. GDCR : gouvernance, détection et cyber-résilience"],
      ["S4", "Stage en entreprise, ou stage de recherche et mémoire"]
    ],
    stages: "Stage de 4 à 6 mois, en entreprise ou en recherche.",
    certifications: "",
    debouches: [
      "Pentesteur, analyste SOC",
      "Analyste en réponse à incident",
      "Ingénieur sécurité des systèmes et du cloud",
      "Responsable sécurité, auditeur, consultant",
      "Chercheur en sécurité après un doctorat"
    ],
    poursuite: "Doctorat.",
    admission: "Licence en informatique, réseaux ou télécommunications. 25 places.",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-master-cybersecurite.pdf",
    page: "https://supnum.mr/formations/master-cybersecurite/"
  }
];
