// TODO à valider par Maître Badirou : délais 48 h / 7 jours / 1 mois (non modifiés).
// Textes issus de OQTF_DELAIS / OQTF_STEPS de components/Nationalite.jsx, non retouchés.
export const OQTF_DELAIS = [
  {
    id: "48h",
    value: 48,
    unit: "H",
    label: "48 heures",
    titre: "Placement en rétention",
    procedure: "Recours devant le tribunal administratif dans les 48 heures en cas de placement en centre de rétention.",
    juridiction: "Tribunal administratif compétent",
  },
  {
    id: "7j",
    value: 7,
    unit: "JOURS",
    label: "7 jours",
    titre: "Assignation ou détention",
    procedure: "Recours devant le tribunal administratif dans les 7 jours ; le juge unique statue dans un délai de 15 jours.",
    juridiction: "Tribunal administratif · Juge unique",
  },
  {
    id: "1m",
    value: 1,
    unit: "MOIS",
    label: "1 mois",
    titre: "Cas général",
    procedure: "Recours dans le mois suivant la notification dans le cas général ; jugement en formation collégiale sous 6 mois.",
    juridiction: "Tribunal administratif · Formation collégiale",
  },
];

export const OQTF_REFLEXES = [
  "Photographiez l’arrêté complet (recto/verso et mention d’heure de remise).",
  "Repérez le délai de recours indiqué en bas de la décision.",
  "Appelez le cabinet sans attendre pour engager la défense.",
];

export const OQTF_GLOSSAIRE = [
  { t: "Recours", d: "vous demandez au juge administratif d’annuler la décision." },
  {
    t: "Effet suspensif",
    // À valider par Maître Badirou : formulation prudente (exceptions possibles).
    d: "en principe, pendant le délai de recours puis jusqu’au jugement, vous ne pouvez pas être éloigné. Il existe des exceptions\u00A0: le cabinet vérifie votre cas.",
  },
];

// À valider par Maître Badirou avant toute mise en production (DESIGN.md 12.1).
// Le marquage visible est volontairement absent du site : mention en commentaire uniquement
// (arbitrage orchestrateur). Passer à false une fois la formulation validée.
export const OQTF_EFFET_SUSPENSIF_A_VALIDER = true;
