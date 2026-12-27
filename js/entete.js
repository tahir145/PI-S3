/* ==================================================
   Matricule : 24145
   Rôle      : en-tête, menu, pied de page, démarrage des pages
   ================================================== */

/* logo, menu, recherche, langues, dans #entete */
function afficherEntete() {
  const entete = document.querySelector("#entete");

  // innerHTML est permis ici : ce texte ne vient pas d'un visiteur
  entete.innerHTML = `
    <p class="bandeau" data-t="commun.bandeau"></p>
    <header class="entete conteneur">
      <a class="marque" href="index.html">SupNum</a>
      <nav id="menu" class="menu">
        <a href="formations.html" data-t="menu.formations"></a>
        <a href="admission.html" data-t="menu.admission"></a>
        <a href="espace-etudiant.html" data-t="menu.etudiant"></a>
        <a href="bibliotheque.html" data-t="menu.bibliotheque"></a>
        <a href="entreprises.html" data-t="menu.entreprises"></a>
        <a href="faq.html" data-t="menu.faq"></a>
        <a href="contact.html" data-t="menu.contact"></a>
      </nav>
      <div class="outils">
        <button type="button" id="ouvrir-recherche" data-t-label="commun.rechercher">⌕</button>
        <button type="button" data-langue="fr">FR</button>
        <button type="button" data-langue="ar">AR</button>
        <button type="button" data-langue="en">EN</button>
        <button type="button" id="bouton-menu" aria-expanded="false"
                aria-controls="menu" data-t-label="commun.menu">☰</button>
      </div>
    </header>`;

  // Marquer la page actuelle dans le menu
  const page = location.pathname.split("/").pop();
  entete.querySelectorAll(".menu a").forEach((lien) => {
    if (lien.getAttribute("href") === page) {
      lien.setAttribute("aria-current", "page");
    }
  });

  entete.querySelectorAll("[data-langue]").forEach((bouton) => {
    bouton.addEventListener("click", () => changerLangue(bouton.dataset.langue));
  });

  const boutonMenu = entete.querySelector("#bouton-menu");
  boutonMenu.addEventListener("click", ouvrirMenu);

  // Échap ferme le menu et ramène le clavier sur le bouton
  document.addEventListener("keydown", (evenement) => {
    const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
    if (evenement.key === "Escape" && ouvert) {
      ouvrirMenu();
      boutonMenu.focus();
    }
  });
}

/* adresse, téléphone, e-mail, dans #pied */
function afficherPied() {
  document.querySelector("#pied").innerHTML = `
    <footer class="pied">
      <div class="conteneur">
        <p data-t="commun.adresse"></p>
        <p><a href="tel:+22245244544" dir="ltr">+222 45 24 45 44</a></p>
        <p><a href="mailto:contact@supnum.mr">contact@supnum.mr</a></p>
      </div>
    </footer>`;
}

/* menu du téléphone : l'ouvre s'il est fermé, le ferme s'il est ouvert */
function ouvrirMenu() {
  const ouvert = document.querySelector("#menu").classList.toggle("ouvert");
  document.querySelector("#bouton-menu").setAttribute("aria-expanded", ouvert);
}

/* Appelée à la fin de chaque page */
function demarrer() {
  afficherEntete();
  afficherPied();
  // À faire quand lireLangue() sera dans main : changerLangue(lireLangue());
  appliquerTextes();
}
