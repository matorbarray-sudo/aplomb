/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI.
   Remplacez les textes entre guillemets, enregistrez, rechargez la page. */
window.ENTREPRISE = {
  demo: true,            // passez à false quand tout est rempli : les demandes deviennent réelles
  nom: "Quatre Heures",
  metier: "boulangerie",
  type: "Bakery",      // catégorie lue par les moteurs de recherche (schema.org)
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
    ["La miche","Un kilo, levain naturel, croûte épaisse. Se garde cinq jours.","6,80 €"],
    ["La baguette","Fermentée une nuit entière, farine de meule.","1,40 €"],
    ["Le petit déjeuner","Une baguette, quatre croissants, un pot de confiture.","11 €"],
    ["Le pain signé","Vos entailles, reproduites à la lame par le boulanger.","9 €"]
  ],

  // Heures proposées, et jours fermés (0 dimanche, 1 lundi ... 6 samedi)
  heures: ["7 h 00","8 h 30","12 h 00","17 h 30"],
  fermes: [1],

  // [jours affichés, heures, numéros des jours]
  horaires: [
    ["Lundi","Fermé",[1]],
    ["Mardi au samedi","7 h – 19 h 30",[2,3,4,5,6]],
    ["Dimanche","7 h – 13 h",[0]]
  ],

  // [question, réponse]
  faq: [
    ["Vos pains contiennent-ils du gluten ?","Oui, tous. Le fournil travaille le blé et le seigle, nous ne pouvons pas garantir un pain sans traces."],
    ["Comment garder une miche ?","Dans un torchon, côté coupé contre la planche. Jamais au réfrigérateur."],
    ["Peut-on voir le fournil ?","Il est derrière la vitre du comptoir. Avant sept heures, frappez doucement."]
  ]
};
