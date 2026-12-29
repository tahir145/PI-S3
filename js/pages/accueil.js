/* ==================================================
   Matricule : 24145
   Rôle      : fonctions de la page Accueil
   ================================================== */

/* ajoute un motif au-dessus du nom de chaque formation */
function afficherMotifs() {
  document.querySelectorAll("[data-motif]").forEach((lien) => {
    lien.prepend(dessinerMotif(lien.dataset.motif));
  });
}

/* onglets des cinq laboratoires */
function afficherLabos() {
  activerOnglets(document.querySelector("#onglets-labos"));
}

afficherMotifs();
afficherLabos();

/* Toujours en dernière ligne */
demarrer();
