// Contenu repris de components/FAQ.jsx (arbitrage : FAQ ajoutée en page 06 avant le pied de page).
// Typographie : \u00A0 = espace insécable (avant : ? ! ; et dans les « »). « 1er » est mis en exposant à l'affichage (ciel/lib/typo.jsx).
export const FAQ_ITEMS = [
  {
    value: "urgence-oqtf",
    question: "J’ai reçu une OQTF\u00A0: que faire maintenant\u00A0?",
    answer: "Photographiez l’arrêté complet (recto verso et mention d’heure de remise) et appelez le cabinet sans attendre.",
  },
  {
    value: "titre-expire",
    question: "Mon titre expire et la préfecture ne répond pas\u00A0: que faire\u00A0?",
    answer: "Prenez rendez-vous avant l’expiration. Le cabinet peut relancer la préfecture ou la mettre en demeure de répondre.",
  },
  {
    value: "delai-oqtf",
    question: "Quel délai pour contester une OQTF\u00A0?",
    // Délais à valider par Maître Badirou avant mise en production (non modifiés).
    answer:
      "Trois cas existent\u00A0: 48\u00A0heures en cas de placement en rétention\u00A0; 7\u00A0jours en cas d’assignation à résidence ou de détention (jugement en 15\u00A0jours, à juge unique)\u00A0; 1\u00A0mois dans le cas général (jugement en 6\u00A0mois, en formation collégiale). Ces délais sont très courts et dépendent de votre situation\u00A0: vérifiez la mention qui figure sur l’arrêté. Régime particulier pour les personnes déboutées de l’asile\u00A0: à vérifier au rendez-vous.",
  },
  {
    value: "effet-suspensif",
    question: "Que veut dire «\u00A0effet suspensif\u00A0»\u00A0?",
    // À valider par Maître Badirou (formulation prudente, voir OQTF_EFFET_SUSPENSIF_A_VALIDER dans oqtf.js).
    answer:
      "En principe, pendant le délai de recours puis jusqu’au jugement, vous ne pouvez pas être éloigné. Il existe des exceptions\u00A0: le cabinet vérifie votre cas.",
  },
  {
    value: "etudiant-contrat",
    question: "Je suis étudiant et j’ai un contrat\u00A0: quel titre\u00A0?",
    answer:
      "Le cabinet accompagne le passage du statut étudiant à salarié, la carte de séjour talent, l’autorisation de travail et le contrat. Une offre dédiée aux employeurs existe aussi (section Employeurs).",
  },
  {
    value: "carte-resident",
    question: "Comment accéder à la carte de résident 10\u00A0ans\u00A0?",
    answer:
      "Carte de résident 10\u00A0ans, ou «\u00A0résidence longue\u00A0»\u00A0: le cabinet vérifie vos conditions de séjour régulier et d’intégration pour y accéder. Une première carte exige notamment le niveau B1 de français et l’examen civique (dispense à partir de 65\u00A0ans).",
  },
  {
    value: "deja-francais",
    question: "Comment savoir si je suis déjà français\u00A0?",
    answer:
      "Par filiation (parent français)\u00A0: le cabinet vérifie vos actes d’état civil pour demander un certificat de nationalité française (CNF).",
  },
  {
    value: "niveau-2026",
    question: "Quel niveau de français faut-il en 2026\u00A0?",
    // TODO à valider par Maître Badirou : niveau B2 et périmètre des dispenses (non modifiés).
    answer:
      "Depuis le 1er janvier 2026\u00A0: niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales).",
  },
  {
    value: "examen-civique",
    question: "Qui doit passer l’examen civique\u00A0?",
    answer:
      "En matière de nationalité\u00A0: la naturalisation et la réintégration par décret. Les déclarations familiales (mariage, ascendant, frère ou sœur) en sont dispensées. Depuis le 1er janvier 2026, un examen civique est aussi exigé pour une première carte de séjour pluriannuelle ou une carte de résident.",
  },
  {
    value: "frere-soeur",
    question: "Mon frère ou ma sœur est français\u00A0: suis-je éligible\u00A0?",
    answer:
      "Possible par déclaration (art. 21-13-2 C. civ.), sous conditions\u00A0: être majeur, résider en France de façon habituelle et régulière depuis l’âge de 6\u00A0ans, y avoir suivi sa scolarité obligatoire, et avoir un frère ou une sœur né en France et devenu français (art. 21-7 ou 21-11).",
  },
  {
    value: "ajournee-refusee",
    question: "Demande ajournée ou refusée\u00A0: quel délai\u00A0?",
    answer:
      "Un recours administratif préalable obligatoire (RAPO) est à adresser au ministre dans les 2\u00A0mois suivant la notification. Transmettez la décision immédiatement au cabinet.",
  },
  {
    value: "bilan-150",
    question: "Comment fonctionnent les 150\u00A0€ TTC déduits\u00A0?",
    answer:
      "Le Bilan (1\u00A0h · 150\u00A0€ TTC) est intégralement déduit de votre forfait (par exemple, naturalisation 2\u00A0160\u00A0€ TTC payable en 3\u00A0fois sans frais). Hors frais administratifs et traductions. Convention d’honoraires signée avant de commencer.",
  },
  {
    value: "visio-cabinet",
    question: "Visio ou cabinet\u00A0?",
    answer: "Les deux\u00A0: rendez-vous au cabinet (2 rue Mariotte, 75017 Paris) ou en visioconférence.",
  },
];
