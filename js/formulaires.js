/* ==================================================
   Matricule : 25021
   Rôle      : validation de tous les formulaires
   ================================================== */

/* Une règle par type de champ */
const REGLES = {
  nom: {
    test: (valeur) => (valeur.match(/\p{L}/gu) || []).length >= 3,
    message: "Écrivez au moins 3 lettres."
  },
  email: {
    test: (valeur) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur),
    message: "Écrivez une adresse complète, par exemple nom@exemple.mr."
  },
  telephone: {
    test: (valeur) => /^[234]\d{7}$/.test(valeur.replace(/\s/g, "")),
    message: "Écrivez 8 chiffres commençant par 2, 3 ou 4."
  },
  message: {
    test: (valeur) => valeur.length >= 20,
    message: "Écrivez au moins 20 caractères."
  },

   texte: {
    test: (v) => v.length >= 2,
    message: "Écrivez au moins 2 caractères."
  },
  code: {
    test: (v) => /^SN-\d{4}-\d{4}$/i.test(v),
    message: "Écrivez un code comme SN-2026-0001."
  },






};


/* type : "succes" ou "erreur". texte : message à afficher */
function afficherMessage(zone, type, texte) {
 zone.textContent = texte;
  zone.classList.remove("erreur", "succes");

  if (texte === "") {
    zone.hidden = true;
    return;
  }

  zone.classList.add(type);
  zone.hidden = false;
}



/* vérifie les champs, puis exécute succes si tout est correct */
function validerFormulaire(formulaire, succes)  {
formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();

    let premierChampIncorrect = null;

    formulaire.querySelectorAll("[data-regle]").forEach((champ) => {
      const zone = document.getElementById(`${champ.id}-erreur`);
      const valeur = champ.value.trim();
      let texte = "";

      if (champ.required && valeur === "") {
        texte = "Remplissez ce champ.";
      } else if (valeur !== "" && !REGLES[champ.dataset.regle].test(valeur)) {
        texte = REGLES[champ.dataset.regle].message;
      }

      afficherMessage(zone, "erreur", texte);
      champ.setAttribute("aria-invalid", texte ? "true" : "false");

      if (texte && premierChampIncorrect === null) {
        premierChampIncorrect = champ;
      }
    });

    if (premierChampIncorrect) {
      premierChampIncorrect.focus();
      return;
    }

    succes();
  });

  formulaire.querySelectorAll("[data-regle]").forEach((champ) => {
    champ.addEventListener("input", () => {
      if (champ.getAttribute("aria-invalid") !== "true") return;

      const zone = document.getElementById(`${champ.id}-erreur`);
      const valeur = champ.value.trim();
      let texte = "";

      if (champ.required && valeur === "") {
        texte = "Remplissez ce champ.";
      } else if (valeur !== "" && !REGLES[champ.dataset.regle].test(valeur)) {
        texte = REGLES[champ.dataset.regle].message;
      }

      afficherMessage(zone, "erreur", texte);
      champ.setAttribute("aria-invalid", texte ? "true" : "false");
    });
  });
}



