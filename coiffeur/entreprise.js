/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI.
   Remplacez les textes entre guillemets, enregistrez, rechargez la page. */
window.ENTREPRISE = {
  demo: true,            // passez à false quand tout est rempli : les demandes deviennent réelles
  nom: "Tif",
  metier: "salon de coiffure",
  type: "HairSalon",      // catégorie lue par les moteurs de recherche (schema.org)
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
    ["Coupe courte","Shampoing, coupe, coiffage. Trente minutes.","32 €"],
    ["Coupe longue","Diagnostic à sec, coupe, séchage. Une heure.","54 €"],
    ["Boucles","Coupe mèche par mèche, séchage au diffuseur.","68 €"],
    ["Couleur","Test d'allergie 48 heures avant, puis deux heures au bac.","dès 85 €"]
  ],

  // Heures proposées, et jours fermés (0 dimanche, 1 lundi ... 6 samedi)
  heures: ["10 h 00","11 h 30","14 h 00","16 h 30","18 h 00"],
  fermes: [0,1],

  // [jours affichés, heures, numéros des jours]
  horaires: [
    ["Lundi","Fermé",[1]],
    ["Mardi au vendredi","10 h – 20 h",[2,3,4,5]],
    ["Samedi","9 h – 18 h",[6]],
    ["Dimanche","Fermé",[0]]
  ],

  // [question, réponse]
  faq: [
    ["Faut-il venir les cheveux propres ?","Oui, et coiffés comme d'habitude : c'est ce qu'on a besoin de voir."],
    ["Pourquoi un test avant la couleur ?","Une allergie peut apparaître même après des années. On pose une touche derrière l'oreille, 48 heures avant."],
    ["Je peux annuler ?","Jusqu'à la veille, sans frais."]
  ]
};
