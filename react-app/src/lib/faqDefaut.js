/**
 * Questions fréquentes livrées avec le site.
 *
 * Valeurs par défaut : le back office (Contenu du site → FAQ) peut les
 * remplacer. Module sans React pour rester testable sous Node.
 */

const CONFIRM = " Selon votre situation, le cabinet confirme au rendez-vous.";

export const FAQ_ITEMS = [
  {
    value: "urgence-oqtf",
    category: "sejour",
    urgent: true,
    question: "J’ai reçu une OQTF : que faire maintenant ?",
    answer:
      "Photographiez l’arrêté complet (recto/verso et mention d’heure de remise) et appelez le cabinet sans attendre." +
      CONFIRM,
  },
  {
    value: "titre-expire",
    category: "sejour",
    question: "Mon titre expire et la préfecture ne répond pas : que faire ?",
    answer:
      "Dépôt ANEF ou guichet, rupture de récépissé, retard d’instruction, mise en demeure préfectorale : ces situations de renouvellement font partie de celles que le cabinet traite. ANEF : la plateforme en ligne de l’administration pour déposer sa demande de titre de séjour. Récépissé : le document remis en préfecture qui prouve le dépôt de votre demande." +
      CONFIRM,
  },
  {
    value: "delai-oqtf",
    category: "sejour",
    question: "Quel délai pour contester une OQTF ?",
    answer:
      "Trois cas existent : 48 heures en cas de placement en rétention ; 7 jours en cas d’assignation à résidence ou de détention (jugement en 15 jours, à juge unique) ; 1 mois dans le cas général (jugement en 6 mois, en formation collégiale). Ces délais sont très courts et dépendent de votre situation : vérifiez la mention qui figure sur l’arrêté. Régime particulier pour les personnes déboutées de l’asile : à vérifier au rendez-vous." +
      CONFIRM,
  },
  {
    value: "effet-suspensif",
    category: "sejour",
    question: "Que veut dire « effet suspensif » ?",
    answer:
      "Effet suspensif : tant que le délai de recours court, puis tant que le tribunal saisi n’a pas jugé, la mesure d’éloignement ne peut pas être exécutée." +
      CONFIRM,
  },
  {
    value: "etudiant-contrat",
    category: "sejour",
    question: "Je suis étudiant et j’ai un contrat : quel titre ?",
    answer:
      "Le cabinet accompagne le passage du statut étudiant à salarié, la carte de séjour talent, l’autorisation de travail et le contrat." +
      CONFIRM,
  },
  {
    value: "carte-resident",
    category: "sejour",
    question: "Comment accéder à la carte de résident 10 ans ?",
    answer:
      "Carte de résident 10 ans, ou « résidence longue » : le cabinet vérifie vos conditions de séjour régulier et d’intégration pour y accéder. Une première carte exige notamment le niveau B1 de français et l’examen civique (dispense à partir de 65 ans)." +
      CONFIRM,
  },
  {
    value: "deja-francais",
    category: "nationalite",
    question: "Comment savoir si je suis déjà français ?",
    answer:
      "Par filiation (parent français) : le cabinet vérifie vos actes d’état civil pour demander un Certificat de Nationalité Française (CNF). Le certificat de nationalité française est délivré par le directeur des services de greffe judiciaires du tribunal judiciaire (art. 31 C. civ.).",
  },
  {
    value: "niveau-2026",
    category: "nationalite",
    question: "Quel niveau de français faut-il en 2026 ?",
    answer:
      "Depuis le 1er janvier 2026 : niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales).",
  },
  {
    value: "examen-civique",
    category: "nationalite",
    question: "Qui doit passer l’examen civique ?",
    answer:
      "En matière de nationalité : la naturalisation et la réintégration par décret. Les déclarations familiales (mariage, ascendant, frère ou sœur) en sont dispensées. Depuis le 1er janvier 2026, un examen civique est aussi exigé pour une première carte de séjour pluriannuelle ou une carte de résident.",
  },
  {
    value: "frere-soeur",
    category: "nationalite",
    question: "Mon frère ou ma sœur est français : suis-je éligible ?",
    answer:
      "Possible par déclaration (Art. 21-13-2 C. civ.), sous conditions : être majeur, résider en France de façon habituelle et régulière depuis l’âge de 6 ans, y avoir suivi sa scolarité obligatoire, et avoir un frère ou une sœur né en France et devenu français (art. 21-7 ou 21-11)." +
      CONFIRM,
  },
  {
    value: "ajournee-refusee",
    category: "nationalite",
    question: "Demande ajournée ou refusée : quel délai ?",
    answer:
      "Un recours administratif préalable obligatoire (RAPO) est à adresser au ministre dans les 2 mois suivant la notification. Transmettez la décision immédiatement au cabinet.",
  },
  {
    value: "premier-rdv",
    category: "rdv",
    question: "Comment se déroule le premier rendez-vous ?",
    answer:
      "Maître Moradéké Badirou étudie votre parcours, vérifie les pièces et les conditions propres à votre dossier, puis vous présente les démarches adaptées ainsi qu’une convention d’honoraires écrite préalable (RIN).",
  },
  {
    value: "visio-cabinet",
    category: "rdv",
    question: "Visio ou cabinet ?",
    answer:
      "Les deux : rendez-vous au cabinet (2 Rue Mariotte, 75017 Paris) ou en visioconférence, en français, anglais ou italien.",
  },
];
