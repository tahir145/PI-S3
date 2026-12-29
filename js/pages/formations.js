/* ==================================================
   Matricule : 24145
   Rôle      : fonctions de la page Formations
   ================================================== */

const champMot = document.querySelector("#mot");
let typeChoisi = "tous";

/* crée le bloc d'une formation */
function creerFormation(formation) {
  const competences = formation.competences.map((texte) => creer("li", {}, texte));
  const details = creer("details", {},
    creer("summary", {}, "Compétences et programme"),
    creer("ul", {}, ...competences)
  );

  // Les masters n'ont pas de certification
  if (formation.certifications !== "") {
    details.append(creer("p", {}, `Certifications : ${formation.certifications}`));
  }
  details.append(creer("a", { href: formation.pdf }, `Programme de la formation ${formation.sigle} (PDF)`));

  // L'id permet aux liens de l'accueil d'arriver ici : formations.html#dsi
  return creer("article", { class: "formation", id: formation.id },
    creer("p", { class: "type" }, formation.type === "master" ? "Master" : "Licence"),
    creer("h2", {}, formation.nom),
    creer("p", {}, formation.objectif),
    details
  );
}

/* liste avec filtrer et activerPuces */
function afficherFormations() {
  const champs = ["sigle", "nom", "objectif", "competences", "certifications"];
  const trouvees = filtrer(FORMATIONS, champMot.value, champs)
    .filter((formation) => typeChoisi === "tous" || formation.type === typeChoisi);

  document.querySelector("#liste-formations").replaceChildren(...trouvees.map(creerFormation));
  document.querySelector("#nombre").textContent = trouvees.length === 0
    ? "Aucune formation trouvée. Essayez un autre mot."
    : `Formations trouvées : ${trouvees.length}`;
}

champMot.addEventListener("input", afficherFormations);
activerPuces(document.querySelector("#types"), (valeur) => {
  typeChoisi = valeur;
  afficherFormations();
});
afficherFormations();

/* Toujours en dernière ligne */
demarrer();
