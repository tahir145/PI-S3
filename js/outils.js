/* ==================================================
   Matricule : 24059
   Rôle      : petites fonctions utilisées par toute l’équipe
   ================================================== */

/* Crée un élément HTML et lui ajoute ses attributs et ses enfants. */
function creer(balise, attributs = {}, ...enfants) {
  const element = document.createElement(balise);

  Object.entries(attributs).forEach(([nom, valeur]) => {
    element.setAttribute(nom, String(valeur));
  });

  element.append(...enfants);
  return element;
}

/* Retire les majuscules et les accents. */
function simplifier(texte) {
  return String(texte)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/* Garde les éléments dont au moins un champ contient le mot recherché. */
function filtrer(liste, mot, champs) {
  const recherche = simplifier(mot);

  if (recherche === "") {
    return liste;
  }

  return liste.filter((element) =>
    champs.some((champ) =>
      simplifier(String(element[champ] ?? "")).includes(recherche)
    )
  );
}

/* Garde une seule puce active et transmet sa valeur à action. */
function activerPuces(zone, action) {
  const boutons = zone.querySelectorAll("button[data-valeur]");

  boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      boutons.forEach((autre) => {
        autre.setAttribute("aria-pressed", "false");
      });

      bouton.setAttribute("aria-pressed", "true");
      action(bouton.dataset.valeur);
    });
  });
}

/* Affiche une seule partie à la fois ; le premier onglet est affiché au départ. */
function activerOnglets(zone) {
  const boutons = zone.querySelectorAll("button[data-onglet]");

  function afficher(boutonActif) {
    boutons.forEach((bouton) => {
      const actif = bouton === boutonActif;
      bouton.setAttribute("aria-pressed", actif ? "true" : "false");

      const partie = document.getElementById(bouton.dataset.onglet);
      if (partie) {
        partie.hidden = !actif;
      }
    });
  }

  boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => afficher(bouton));
  });

  if (boutons.length > 0) {
    afficher(boutons[0]);
  }
}