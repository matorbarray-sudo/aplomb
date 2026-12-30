/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI.
   Remplacez les textes entre guillemets, enregistrez, rechargez la page. */
window.ENTREPRISE = {
  demo: true,            // passez à false quand tout est rempli : les demandes deviennent réelles
  nom: "Contact",
  metier: "garage automobile",
  type: "AutoRepair",      // catégorie lue par les moteurs de recherche (schema.org)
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
    ["Vidange","Huile, filtre, niveaux et contrôle en vingt points.","89 €"],
    ["Freins","Plaquettes avant posées, disques mesurés devant vous.","145 €"],
    ["Pneus","Montage et équilibrage, par pneu, hors fourniture.","18 €"],
    ["Avant contrôle","On vérifie tout ce que le contrôle technique regarde.","49 €"]
  ],

  // Heures proposées, et jours fermés (0 dimanche, 1 lundi ... 6 samedi)
  heures: ["8 h 00","9 h 30","13 h 30","15 h 00"],
  fermes: [0,6],

  // [jours affichés, heures, numéros des jours]
  horaires: [
    ["Lundi au vendredi","8 h – 18 h 30",[1,2,3,4,5]],
    ["Samedi et dimanche","Fermé",[0,6]]
  ],

  // [question, réponse]
  faq: [
    ["Puis-je apporter mes pièces ?","Oui, si elles sont neuves et correspondent au modèle. La garantie porte alors sur la pose seulement."],
    ["Un voyant rouge s'allume, je roule ?","Non. Arrêtez-vous dès que c'est possible sans danger, coupez le moteur et appelez un dépanneur."],
    ["Vous prenez les électriques ?","Pour les freins, les pneus et les suspensions. Pas pour la batterie de traction."]
  ]
};
