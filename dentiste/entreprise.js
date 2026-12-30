/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI.
   Remplacez les textes entre guillemets, enregistrez, rechargez la page. */
window.ENTREPRISE = {
  demo: true,            // passez à false quand tout est rempli : les demandes deviennent réelles
  nom: "Clac",
  metier: "cabinet dentaire",
  type: "Dentist",      // catégorie lue par les moteurs de recherche (schema.org)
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
    ["Contrôle","Examen complet et photos, on vous montre tout à l'écran.","30 €"],
    ["Détartrage","Vingt minutes, avec polissage. On fait des pauses.","45 €"],
    ["Première visite enfant","On compte les dents, on monte le fauteuil, et c'est tout.","25 €"],
    ["Urgence","Dent cassée ou douleur : un créneau est gardé chaque jour.","Selon soin"]
  ],

  // Heures proposées, et jours fermés (0 dimanche, 1 lundi ... 6 samedi)
  heures: ["8 h 30","10 h 00","13 h 00","17 h 30"],
  fermes: [0,6],

  // [jours affichés, heures, numéros des jours]
  horaires: [
    ["Lundi au jeudi","8 h 30 – 19 h",[1,2,3,4]],
    ["Vendredi","8 h 30 – 16 h",[5]],
    ["Samedi et dimanche","Fermé",[0,6]]
  ],

  // [question, réponse]
  faq: [
    ["Ça va faire mal ?","L'anesthésie locale rend la plupart des soins indolores. Vous levez la main, on s'arrête."],
    ["À quelle fréquence venir ?","Une fois par an en général, plus souvent si votre dentiste vous le conseille."],
    ["Une dent est tombée après un choc, que faire ?","Pour une dent d'adulte, tenez-la par la couronne, gardez-la dans du lait et appelez immédiatement."]
  ]
};
