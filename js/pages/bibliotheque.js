/* ==================================================
   Matricule : 24059
   Rôle      : fonctions de la page Bibliothèque
   ================================================== */

/* recherche, domaine, disponibilité */
function afficherLivres() {
  const zoneLivres = document.querySelector("#liste-livres");
  const zoneReservations = document.querySelector("#liste-reservations");
  const champRecherche = document.querySelector("#recherche-livre");
  const nombre = document.querySelector("#nombre-livres");
  const boutonActif = document.querySelector(
    "#domaines button[aria-pressed='true']"
  );

  const mot = champRecherche.value;
  const domaine = boutonActif ? boutonActif.dataset.valeur : "tous";

  // 1. Recherche dans le titre, sans tenir compte des accents.
  let resultats = filtrer(LIVRES, mot, ["titre"]);

  // 2. Filtre par domaine.
  if (domaine !== "tous") {
    resultats = resultats.filter((livre) => livre.domaine === domaine);
  }

  // 3. Affichage des livres trouvés.
  zoneLivres.replaceChildren();
  nombre.textContent = resultats.length > 0
    ? `Livres trouvés : ${resultats.length}`
    : "Aucun livre trouvé.";

  if (resultats.length === 0) {
    zoneLivres.append(
      creer("p", { class: "message-vide" }, "Aucun livre trouvé.")
    );
  }

  resultats.forEach((livre) => {
    const carte = creer("article", { class: "carte-livre" });
    const titre = creer("h3", {}, livre.titre);
    const etat = creer("p", { class: "etat-livre" });

    carte.append(titre);

    if (livre.reserve) {
      etat.textContent = "Réservé pour vous";
      const bouton = creer(
        "button",
        { type: "button", class: "annuler" },
        "Annuler"
      );
      bouton.addEventListener("click", () => reserverLivre(livre.id));
      carte.append(etat, bouton);
    } else if (livre.libre) {
      etat.textContent = "Disponible";
      const bouton = creer("button", { type: "button" }, "Réserver");
      bouton.addEventListener("click", () => reserverLivre(livre.id));
      carte.append(etat, bouton);
    } else {
      etat.textContent = "Déjà emprunté";
      carte.append(etat);
    }

    zoneLivres.append(carte);
  });

  // 4. Affichage de l'onglet Mes réservations.
  zoneReservations.replaceChildren();
  const reservations = LIVRES.filter((livre) => livre.reserve);

  if (reservations.length === 0) {
    zoneReservations.append(
      creer("p", { class: "message-vide" }, "Aucune réservation.")
    );
    return;
  }

  reservations.forEach((livre) => {
    const carte = creer("article", { class: "carte-livre" });
    const titre = creer("h3", {}, livre.titre);
    const etat = creer(
      "p",
      { class: "etat-livre" },
      "Réservé pour vous"
    );
    const bouton = creer(
      "button",
      { type: "button", class: "annuler" },
      "Annuler"
    );

    bouton.addEventListener("click", () => reserverLivre(livre.id));
    carte.append(titre, etat, bouton);
    zoneReservations.append(carte);
  });
}

/* Réserve un livre disponible ou annule sa réservation. */
function reserverLivre(id) {
  const livre = LIVRES.find((element) => element.id === id);

  if (!livre) return;

  if (livre.reserve) {
    livre.reserve = false;
  } else if (livre.libre) {
    livre.reserve = true;
  }

  afficherLivres();
}

/* Initialisation de la page. */
const champRecherche = document.querySelector("#recherche-livre");
const zoneDomaines = document.querySelector("#domaines");
const zoneOnglets = document.querySelector("#onglets");

champRecherche.addEventListener("input", afficherLivres);
activerPuces(zoneDomaines, afficherLivres);
activerOnglets(zoneOnglets);
afficherLivres();

/* En-tête et pied de page communs du projet. */
demarrer();
