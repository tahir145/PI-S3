/* ==================================================
   Matricule : 24059
   Rôle      : petites fonctions utilisées par toute l’équipe
   ================================================== */

/* Crée un élément HTML sans innerHTML.
   Exemple : creer("li", { class: "livre" }, "Mon texte") */
function creer(balise, attributs = {}, ...enfants) {
  // À faire : ajouter les attributs et les enfants
  return document.createElement(balise);
}

/* Retire les accents et les majuscules : "Réseaux" devient "reseaux" */
function simplifier(texte) {
  // À faire
  return texte;
}

/* Renvoie les éléments de la liste qui contiennent le mot.
   Exemple : filtrer(LIVRES, "java", ["titre"]) */
function filtrer(liste, mot, champs) {
  // À faire
  return liste;
}

/* Garde un seul bouton actif dans un groupe, puis appelle action(valeur) */
function activerPuces(zone, action) {
  // À faire
}
