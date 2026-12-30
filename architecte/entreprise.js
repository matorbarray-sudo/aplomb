/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI.
   Remplacez les textes entre guillemets, enregistrez, rechargez la page. */
window.ENTREPRISE = {
  demo: true,            // passez à false quand tout est rempli : les demandes deviennent réelles
  nom: "Plein Sud",
  metier: "agence d'architecture",
  type: "ProfessionalService",      // catégorie lue par les moteurs de recherche (schema.org)
  ville: "",
  adresse: "12 rue des Exemples",
  telephone: "01 99 00 12 34",
  email: "",             // reçoit les demandes par e-mail
  whatsapp: "",          // format international, par exemple 33612345678 ; vide : pas de bouton
  description: "",       // une phrase pour les moteurs de recherche ; vide : écrite toute seule

  // Mentions légales
  siret: "", responsable: "", hebergeur: "",

  // [nom, détail, prix]
  presta: [
    ["Faisabilité","Règles d'urbanisme, orientation, budget réaliste. Trois semaines.","1 200 €"],
    ["Maison neuve","De l'esquisse à la remise des clés, chantier compris.","dès 11 %"],
    ["Extension","Agrandir sans perdre la lumière des pièces existantes.","dès 12 %"],
    ["Conseil","Deux heures sur place pour décider quoi garder.","280 €"]
  ],

  // Heures proposées, et jours fermés (0 dimanche, 1 lundi ... 6 samedi)
  heures: ["9 h 00","11 h 00","14 h 30","17 h 00"],
  fermes: [0,6],

  // [jours affichés, heures, numéros des jours]
  horaires: [
    ["Lundi au vendredi","9 h – 18 h 30",[1,2,3,4,5]],
    ["Samedi et dimanche","Fermé",[0,6]]
  ],

  // [question, réponse]
  faq: [
    ["Faut-il un architecte pour construire ?","En France, il est obligatoire pour un particulier au-delà de 150 m² de surface de plancher, avec des cas particuliers. Nous vérifions pour vous."],
    ["Combien de temps dure un projet ?","Comptez souvent un an d'études et d'autorisations, puis un an de chantier."],
    ["Que veut dire un pourcentage ?","Les honoraires sont calculés sur le montant des travaux hors taxes."]
  ]
};
