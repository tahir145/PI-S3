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
  // Boutons sans texte, comme la loupe : le texte va dans aria-label
  zone.querySelectorAll("[data-t-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.tLabel));
  });
}

/* Renvoie la langue choisie lors de la dernière visite */
function lireLangue() {
  try {
    const code = localStorage.getItem("langue");
    if (code === "fr" || code === "ar" || code === "en") return code;
  } catch (erreur) {
    // Certains navigateurs bloquent localStorage
  }
  return "fr";
}

/* Enregistre une fonction à exécuter à chaque changement de langue */
function surChangementLangue(action) {
  actionsLangue.push(action);
}

/* Change la langue : "fr", "ar" ou "en" */
function changerLangue(code) {
  langue = code;
  try {
    localStorage.setItem("langue", code);
  } catch (erreur) {
    // Le choix n'est pas gardé, mais la page change quand même
  }
  document.documentElement.lang = code;
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
  appliquerTextes();
  actionsLangue.forEach((action) => action());
}
