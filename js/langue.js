/* ==================================================
   Matricule : 25013
   Rôle      : textes et changement de langue
   ================================================== */

const TEXTES = {};
const actionsLangue = [];
let langue = "fr";

/* Ajoute les textes d'une page au dictionnaire */
function ajouterTextes(nouveaux) {
  Object.assign(TEXTES, nouveaux);
}

/* Renvoie le texte dans la langue actuelle */
function t(cle) {
  const texte = TEXTES[cle];
  if (!texte) return "[" + cle + "]";   // clé absente
  return texte[langue] || texte.fr;     // sinon, français
}

/* Remplit tous les éléments qui ont l'attribut data-t */
function appliquerTextes(zone = document) {
  zone.querySelectorAll("[data-t]").forEach((element) => {
    element.textContent = t(element.dataset.t);
  });
}

/* Enregistre une fonction à exécuter à chaque changement de langue */
function surChangementLangue(action) {
  actionsLangue.push(action);
}

/* Change la langue : "fr", "ar" ou "en" */
function changerLangue(code) {
  // À faire :
  // 1. changer la valeur de langue
  // 2. enregistrer le choix dans localStorage (avec try/catch)
  // 3. changer lang et dir sur la balise html
  // 4. appeler appliquerTextes()
  // 5. exécuter les fonctions de actionsLangue
}
