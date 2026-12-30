/* TOUT CE QUI CHANGE D'UNE ENTREPRISE À L'AUTRE EST ICI. */
window.ENTREPRISE = {
  demo: true,               // false à la mise en ligne : la mention « entreprise imaginée » disparaît
  nom: "Aplomb",
  metier: "Constructeur de maisons",
  adresse: "12 rue des Exemples", ville: "44000 Nantes",
  telephone: "06 99 00 12 34", email: "contact@exemple.fr", whatsapp: "",
  siret: "", assureur: "", responsable: "", hebergeur: "",
  zone: "Nantes et 40 km autour",
  horaires: "Du lundi au vendredi, 8 h à 18 h",

  // Prix par m² affichés par le simulateur (fourchette basse, haute), hors terrain
  prix: {
    base: [1850, 2250],
    facades: [["Enduit", 0], ["Bois", 70], ["Brique", 95]],      // supplément par m² habitable
    toits: [["Tuile", 0], ["Ardoise", 55], ["Zinc", 80]]
  },

  metiers: [
    ["Maison neuve", "Plans, permis, chantier et clés. Un seul contrat, un seul interlocuteur."],
    ["Extension", "Une pièce de plus, raccordée au toit, aux sols et au chauffage existants."],
    ["Surélévation", "Un étage de plus quand le terrain manque, après étude de la structure."],
    ["Rénovation", "Isolation, toiture, façade, redistribution. On garde ce qui est sain."]
  ],
  projets: [
    ["1.jpg", "Maison en enduit et tuile", "125 m²"],
    ["2.jpg", "Maison en bois et zinc", "150 m²"],
    ["3.jpg", "Maison en brique et ardoise", "110 m²"]
  ],
  faq: [
    ["Combien de temps dure un chantier ?", "Comptez dix à douze mois pour une maison de 120 m², une fois le permis purgé de tout recours. La date de livraison est écrite au contrat, avec des pénalités en cas de retard."],
    ["Que se passe-t-il si le prix des matériaux augmente ?", "Le contrat dit si le prix est ferme ou révisable, et selon quel indice. Nous vous le montrons avant la signature."],
    ["Puis-je faire certains travaux moi-même ?", "Oui : peinture, sols ou jardin, par exemple. Ils sont listés et chiffrés au contrat, pour que personne ne les découvre à la fin."],
    ["Vous occupez-vous du permis de construire ?", "Oui. Nous préparons le dossier et suivons l'instruction avec la mairie."]
  ]
};
