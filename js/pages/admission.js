/* ==================================================
   Matricule : 24145
   Rôle      : fonctions de la page Admission
   ================================================== */

/* réponse selon la série : C, D et T sont acceptées, mais D ne permet pas d’entrer en IDS */
function verifierSerie(serie) {
  if (serie === "") return "";

  if (serie === "D") {
    return "Votre série est acceptée, sauf en licence IDS, qui demande un bac C ou T.";
  }
  if (["C", "T"].includes(serie)) {
    return "Votre série est acceptée. Formulez vos vœux sur la plateforme nationale.";
  }
  if (serie === "equivalent") {
    return "Un diplôme équivalent est accepté. Contactez l’Institut pour vérifier votre dossier.";
  }
  return "Cette série n’est pas citée dans les conditions d’admission.";
}

const choixSerie = document.querySelector("#serie");

choixSerie.addEventListener("change", () => {
  document.querySelector("#reponse").textContent = verifierSerie(choixSerie.value);
});

activerOnglets(document.querySelector("#onglets"));

/* Toujours en dernière ligne */
demarrer();
