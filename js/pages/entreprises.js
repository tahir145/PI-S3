/* Matricule : 25021 | Page : Entreprises */

const NOMS_TYPES = { stage: "Stage", emploi: "Emploi", projet: "Projet" };
let typeChoisi = "";

function afficherOffres() {
  const liste = document.querySelector("#liste-offres");
  liste.textContent = "";

  OFFRES.filter((offre) => typeChoisi === "" || offre.type === typeChoisi).forEach((offre) => {
    const li = document.createElement("li");
    const texte = document.createElement("div");
    const titre = document.createElement("strong");
    const details = document.createElement("span");
    const lien = document.createElement("a");

    titre.textContent = offre.titre;
    details.textContent = `${NOMS_TYPES[offre.type]}, ${offre.duree}. ${offre.entreprise}, ${offre.lieu}`;
    lien.textContent = "Se renseigner";
    lien.href = "contact.html";

    texte.append(titre, details);
    li.append(texte, lien);
    liste.append(li);
  });
}

/* ajoute l’offre en haut de la liste */
function publierOffre(offre) {
  OFFRES.unshift(offre);
  afficherOffres();
}

/* code de la forme SN-2026-0001 */
function verifierDiplome(code) {
  return DIPLOMES.find((diplome) => diplome.code === code.trim().toUpperCase());
}

/* Filtres */
document.querySelectorAll("#filtres-offres button").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    typeChoisi = bouton.dataset.type;
    afficherOffres();
  });
});

/* Onglets provisoires, à remplacer par activerOnglets */
const onglets = document.querySelectorAll(".onglets button");

function ouvrirOnglet(nom) {
  onglets.forEach((bouton) => {
    const actif = bouton.dataset.cible === nom;
    bouton.classList.toggle("actif", actif);
    document.querySelector("#" + bouton.dataset.cible).hidden = !actif;
  });
}

onglets.forEach((bouton) => bouton.addEventListener("click", () => ouvrirOnglet(bouton.dataset.cible)));

/* Publier une offre */
const formOffre = document.querySelector("#form-offre");

validerFormulaire(formOffre, () => {
  const offre = Object.fromEntries(new FormData(formOffre));
  publierOffre(offre);
  formOffre.reset();
  afficherMessage(document.querySelector("#reponse-offre"), "succes", "Offre ajoutée en haut de la liste (exemple, non enregistrée).");
});

/* Vérifier un diplôme */
const formDiplome = document.querySelector("#form-diplome");

validerFormulaire(formDiplome, () => {
  const diplome = verifierDiplome(document.querySelector("#code").value);
  const zone = document.querySelector("#reponse-diplome");

  if (diplome) {
    afficherMessage(zone, "succes", "Diplôme trouvé : " + diplome.nom);
  } else {
    afficherMessage(zone, "erreur", "Aucun diplôme avec ce code.");
  }
});

afficherOffres();
ouvrirOnglet("offres");

/* Toujours en dernière ligne */
demarrer();