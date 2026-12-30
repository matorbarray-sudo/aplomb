/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI.
   Remplacez les textes entre guillemets, enregistrez, rechargez la page. */
window.ENTREPRISE = {
  demo: true,            // passez à false quand tout est rempli : les demandes deviennent réelles
  nom: "Contre-jour",
  metier: "photographe",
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
    ["Portrait","Une heure en studio ou chez vous, dix images retouchées.","190 €"],
    ["Famille","Dehors, une heure trente, trente images.","260 €"],
    ["Mariage","Des préparatifs à la première danse, quatre cents images.","1 850 €"],
    ["Entreprise","Équipe, lieux et gestes, en demi-journée.","620 €"]
  ],

  // Heures proposées, et jours fermés (0 dimanche, 1 lundi ... 6 samedi)
  heures: ["10 h 00","14 h 00","Fin de journée"],
  fermes: [0,1],

  // [jours affichés, heures, numéros des jours]
  horaires: [
    ["Lundi","Fermé",[1]],
    ["Mardi au vendredi","10 h – 19 h",[2,3,4,5]],
    ["Samedi","Sur rendez-vous",[6]],
    ["Dimanche","Fermé",[0]]
  ],

  // [question, réponse]
  faq: [
    ["Je ne suis pas photogénique.","Presque tout le monde le dit. Les vingt premières photos servent à l'oublier, on ne les garde pas."],
    ["Comment s'habiller ?","Comme un jour où vous vous sentez bien. Évitez les rayures très fines, qui vibrent à l'image."],
    ["Publiez-vous les photos ?","Jamais sans votre accord écrit, donné image par image."]
  ]
};
