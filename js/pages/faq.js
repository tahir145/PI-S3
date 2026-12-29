/* ==================================================
   Matricule : 25013
   Rôle      : fonctions de la page Questions fréquentes
   ================================================== */

/* affiche les questions ; un clic ouvre la réponse */
function afficherQuestions() {
  const zone = document.querySelector("#liste-questions");

  QUESTIONS.forEach((element) => {
    // <details> s'ouvre et se ferme tout seul, au clic et au clavier
    const bloc = document.createElement("details");
    const titre = document.createElement("summary");
    const reponse = document.createElement("p");

    titre.textContent = element.question;
    reponse.textContent = element.reponse;
    bloc.append(titre, reponse);
    zone.append(bloc);
  });
}

afficherQuestions();

/* Toujours en dernière ligne */
demarrer();
