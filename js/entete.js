/* ==================================================
   Matricule : 24145
   Rôle      : en-tête, menu, pied de page, démarrage des pages
   ================================================== */

/* logo, menu, recherche, dans #entete */
function afficherEntete() {
  const entete = document.querySelector("#entete");

  // innerHTML est permis ici : ce texte ne vient pas d'un visiteur
  entete.innerHTML = `
    <p class="bandeau">Maquette réalisée par des étudiants, ce n’est pas le site officiel.</p>
    <header class="entete conteneur">
      <a class="marque" href="index.html">SupNum</a>
      <nav id="menu" class="menu">
        <a href="formations.html">Formations</a>
        <a href="admission.html">Admission</a>
        <a href="espace-etudiant.html">Espace étudiant</a>
        <a href="bibliotheque.html">Bibliothèque</a>
        <a href="entreprises.html">Entreprises</a>
        <a href="faq.html">FAQ</a>
        <a href="contact.html">Contact</a>
      </nav>
      <button type="button" id="ouvrir-recherche" aria-label="Rechercher">⌕</button>
    </header>`;

  // Marquer la page actuelle dans le menu
  const page = location.pathname.split("/").pop();
  entete.querySelectorAll(".menu a").forEach((lien) => {
    if (lien.getAttribute("href") === page) {
      lien.setAttribute("aria-current", "page");
    }
  });
}

/* adresse, téléphone, e-mail, dans #pied */
function afficherPied() {
  document.querySelector("#pied").innerHTML = `
    <footer class="pied">
      <div class="conteneur">
        <p>Campus universitaire, Nouakchott</p>
        <p><a href="tel:+22245244544">+222 45 24 45 44</a></p>
        <p><a href="mailto:contact@supnum.mr">contact@supnum.mr</a></p>
      </div>
    </footer>`;
}

/* Appelée à la fin de chaque page */
function demarrer() {
  afficherEntete();
  afficherPied();
}
