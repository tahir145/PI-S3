/* ==================================================
   Matricule : 24145
   Rôle      : fonctions de la page Espace étudiant
   ================================================== */

const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
const HEURES = [1, 2, 3];

const choixFiliere = document.querySelector("#filiere");
const choixNiveau = document.querySelector("#niveau");
const champsNotes = document.querySelectorAll("#tableau-notes input");

/* crée la case d'un cours, ou un tiret s'il n'y a pas cours */
function creerCase(cours) {
  if (!cours) return creer("td", {}, "–");
  return creer("td", {}, cours.nom, creer("span", { class: "salle" }, `Salle ${cours.salle}`));
}

/* tableau de 5 jours et 3 séances */
function afficherEmploi(filiere, niveau) {
  const tableau = document.querySelector("#tableau-emploi");
  const coursChoisis = COURS.filter((cours) => cours.filiere === filiere && cours.niveau === niveau);
  const vide = coursChoisis.length === 0;

  tableau.hidden = vide;
  document.querySelector("#emploi-vide").hidden = !vide;
  document.querySelector("#imprimer").disabled = vide;
  document.querySelector("#titre-emploi").textContent = `${filiere.toUpperCase()}, ${niveau}`;

  const lignes = JOURS.map((nomJour, position) => {
    const cases = HEURES.map((heure) =>
      // position commence à 0, mais lundi porte le numéro 1
      creerCase(coursChoisis.find((cours) => cours.jour === position + 1 && cours.heure === heure))
    );
    return creer("tr", {}, creer("th", { scope: "row" }, nomJour), ...cases);
  });
  tableau.querySelector("tbody").replaceChildren(...lignes);
}

/* somme de (note × crédits) / somme des crédits */
function calculerMoyenne(notes) {
  let total = 0;
  let credits = 0;

  notes.forEach((element) => {
    total += element.note * element.credits;
    credits += element.credits;
  });
  return total / credits;
}

/* lit les notes, puis affiche la moyenne ou une erreur */
function afficherMoyenne() {
  const resultat = document.querySelector("#resultat");
  const notes = [];
  let erreur = false;

  champsNotes.forEach((champ) => {
    const texte = champ.value.trim().replace(",", "."); // "9,5" devient "9.5"
    const note = Number(texte);
    const correcte = note >= 0 && note <= 20; // faux aussi si ce n'est pas un nombre

    champ.setAttribute("aria-invalid", !correcte);
    if (!correcte) erreur = true;
    if (texte !== "") notes.push({ note: note, credits: Number(champ.dataset.credits) });
  });

  resultat.classList.toggle("erreur", erreur);
  if (erreur) {
    resultat.textContent = "Une note doit être un nombre entre 0 et 20.";
  } else if (notes.length === 0) {
    resultat.textContent = "";
  } else {
    const moyenne = calculerMoyenne(notes).toFixed(2).replace(".", ",");
    resultat.textContent = `Moyenne : ${moyenne} / 20`;
  }
}

/* imprime seulement l’emploi du temps */
function imprimerEmploi() {
  window.print();
}

function changerEmploi() {
  afficherEmploi(choixFiliere.value, choixNiveau.value);
}

choixFiliere.addEventListener("change", changerEmploi);
choixNiveau.addEventListener("change", changerEmploi);
document.querySelector("#imprimer").addEventListener("click", imprimerEmploi);
champsNotes.forEach((champ) => champ.addEventListener("input", afficherMoyenne));

changerEmploi();
activerOnglets(document.querySelector("#onglets"));

/* Toujours en dernière ligne */
demarrer();
