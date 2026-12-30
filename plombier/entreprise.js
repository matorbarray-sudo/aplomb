/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI.
   Remplacez les textes entre guillemets, enregistrez, rechargez la page. */
window.ENTREPRISE = {
  demo: true,            // passez à false quand tout est rempli : les demandes deviennent réelles
  nom: "Zéro Fuite",
  metier: "plomberie",
  type: "Plumber",      // catégorie lue par les moteurs de recherche (schema.org)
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
    ["Fuite","Recherche, réparation, remise en eau.","dès 95 €"],
    ["Débouchage","Lavabo, douche ou évier, au furet, sans produit chimique.","89 €"],
    ["Chauffe-eau","Entretien, groupe de sécurité ou remplacement.","dès 120 €"],
    ["Salle de bains","Visite, plan et devis détaillé avant travaux.","Devis gratuit"]
  ],

  // Heures proposées, et jours fermés (0 dimanche, 1 lundi ... 6 samedi)
  heures: ["8 h – 10 h","10 h – 12 h","14 h – 16 h","16 h – 18 h"],
  fermes: [0],

  // [jours affichés, heures, numéros des jours]
  horaires: [
    ["Lundi au vendredi","8 h – 19 h",[1,2,3,4,5]],
    ["Samedi","9 h – 17 h",[6]],
    ["Dimanche","Fermé",[0]]
  ],

  // [question, réponse]
  faq: [
    ["Où est mon arrivée d'eau ?","Souvent sous l'évier, dans les toilettes ou près du compteur. Tournez dans le sens des aiguilles d'une montre pour fermer."],
    ["L'eau coule près d'une prise, que faire ?","Ne touchez à rien de mouillé. Coupez le courant au tableau si vous pouvez l'atteindre au sec, puis l'eau."],
    ["Le déplacement est-il compté ?","Il est compris dans le prix annoncé."]
  ]
};
