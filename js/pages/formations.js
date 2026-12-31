/* ==================================================
   Matricule : 24145
   Rôle      : fonctions de la page Formations
   ================================================== */

const champMot = document.querySelector("#mot");
let typeChoisi = "tous";

/* crée un titre suivi d'un texte ou d'une liste */
function creerPartie(titre, contenu) {
  const bloc = Array.isArray(contenu)
    ? creer("ul", {}, ...contenu.map((texte) => creer("li", {}, texte)))
    : creer("p", {}, contenu);
  return creer("div", {}, creer("h3", {}, titre), bloc);
}

/* crée les informations du haut de la fiche ; une valeur vide n'est pas affichée */
function creerInfos(formation) {
  const infos = [
    ["Durée", formation.duree],
    ["Ouverture", formation.ouverture],
    ["Effectif 2025-2026", formation.effectif],
    ["Responsable", formation.responsables],
    ["Certifications préparées", formation.certifications]
  ].filter(([, valeur]) => valeur !== "");

  return creer("dl", { class: "infos large" },
    ...infos.map(([nom, valeur]) => creer("div", {}, creer("dt", {}, nom), creer("dd", {}, valeur)))
  );
}

/* crée le tableau du programme, une ligne par année ou semestre */
function creerProgramme(programme) {
  const lignes = programme.map(([periode, matieres]) =>
    creer("tr", {}, creer("th", { scope: "row" }, periode), creer("td", {}, matieres))
  );
  return creer("div", { class: "large" },
    creer("h3", {}, "Programme"),
    creer("table", {}, creer("tbody", {}, ...lignes))
  );
}

/* crée le bloc d'une formation */
function creerFormation(formation) {
  const fiche = creer("div", { class: "fiche" },
    creerInfos(formation),
    creerPartie("Compétences", formation.competences),
    creerPartie("Métiers", formation.debouches),
    creerProgramme(formation.programme),
    creerPartie("Projets et stages", formation.stages),
    creerPartie("Après le diplôme", formation.poursuite),
    creerPartie("Admission", formation.admission),
    creer("p", { class: "liens large" },
      creer("a", { href: formation.pdf }, "Programme complet (PDF)"),
      creer("a", { href: formation.page }, "Page officielle sur supnum.mr")
    )
  );

  // L'id permet aux liens de l'accueil d'arriver ici : formations.html#dsi
  return creer("article", { class: "formation", id: formation.id },
    creer("p", { class: "type" }, formation.type === "master" ? "Master" : "Licence"),
    creer("h2", {}, formation.nom === formation.sigle ? formation.nom : `${formation.nom} (${formation.sigle})`),
    creer("p", {}, formation.objectif),
    creer("details", {}, creer("summary", {}, "Voir le détail de la formation"), fiche)
  );
}

/* liste avec filtrer et activerPuces */
function afficherFormations() {
  const champs = ["sigle", "nom", "objectif", "competences", "programme", "certifications", "debouches"];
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
