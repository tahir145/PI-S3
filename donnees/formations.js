/* ==================================================
   Matricule : 24145
   Rôle      : les 7 formations
   ================================================== */

// Source : pages « Formations » de supnum.mr
const FORMATIONS = [
  {
    id: "dsi",
    sigle: "DSI",
    nom: "Développement des systèmes informatiques",
    type: "licence",
    objectif: "Concevoir, développer et sécuriser les applications et les systèmes d’information.",
    competences: [
      "Applications web et mobiles (Python, Java)",
      "Bases de données relationnelles et NoSQL",
      "Génie logiciel, DevOps et gestion agile"
    ],
    certifications: "Pix, Oracle, Python",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-dsi.pdf"
  },
  {
    id: "rss",
    sigle: "RSS",
    nom: "Réseaux, systèmes et sécurité",
    type: "licence",
    objectif: "Installer, administrer et sécuriser les infrastructures informatiques.",
    competences: [
      "Réseaux locaux et étendus, fixes et mobiles",
      "Systèmes Linux et Windows",
      "Virtualisation, cloud et supervision"
    ],
    certifications: "Pix, Cisco CCNA, Python",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-rss.pdf"
  },
  {
    id: "dwm",
    sigle: "DWM",
    nom: "Développement web et multimédia",
    type: "licence",
    objectif: "Créer des sites, des interfaces et des contenus graphiques et audiovisuels.",
    competences: [
      "Sites et applications web et mobiles",
      "Interfaces UX/UI et chartes graphiques",
      "Animation 2D/3D et référencement"
    ],
    certifications: "Pix, UX design, Python",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-dwm.pdf"
  },
  {
    id: "ids",
    sigle: "IDS",
    nom: "Ingénierie des données et statistiques",
    type: "licence",
    objectif: "Collecter, analyser et présenter les données pour aider à décider.",
    competences: [
      "SQL, NoSQL et big data",
      "Statistique et économétrie",
      "Tableaux de bord et apprentissage automatique"
    ],
    certifications: "Pix, Agile/Scrum, Spark",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-ids.pdf"
  },
  {
    id: "isca",
    sigle: "ISCA",
    nom: "Ingénierie des systèmes connectés et autonomes",
    type: "licence",
    objectif: "Concevoir des objets connectés, des robots et des drones.",
    competences: [
      "Électronique et Linux embarqué",
      "Protocoles IoT sécurisés",
      "IA dans les systèmes embarqués"
    ],
    certifications: "Pix",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-licence-isca.pdf"
  },
  {
    id: "deml",
    sigle: "DEML",
    nom: "Data Engineering et Machine Learning",
    type: "master",
    objectif: "Maîtriser l’ingénierie des données et l’IA, jusqu’à la mise en production des modèles.",
    competences: [
      "Machine learning et deep learning",
      "Big data, pipelines et MLOps",
      "Parcours professionnel ou recherche"
    ],
    certifications: "",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-master-deml.pdf"
  },
  {
    id: "cyber",
    sigle: "Cybersécurité",
    nom: "Cybersécurité",
    type: "master",
    objectif: "Protéger les systèmes, anticiper les risques et gérer les incidents.",
    competences: [
      "Tests d’intrusion et sécurité web",
      "Cryptographie appliquée",
      "Détection et réponse aux incidents"
    ],
    certifications: "",
    pdf: "https://supnum.mr/wp-content/uploads/2026/10/maquette-master-cybersecurite.pdf"
  }
];
