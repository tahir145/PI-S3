/* ==================================================
   Matricule : 25021
   Rôle      : fonctions de la page Contact
   ================================================== */

/* utilise validerFormulaire */
const formContact = document.querySelector("#form-contact");
const reponse = document.querySelector("#reponse");
formContact.addEventListener("submit", () => afficherMessage(reponse, "succes", ""));
validerFormulaire(formContact, () => {
  formContact.reset();
  afficherMessage(reponse, "succes", "Le formulaire est correct. Dans cette maquette, le message n’est pas envoyé.");
});

demarrer();
