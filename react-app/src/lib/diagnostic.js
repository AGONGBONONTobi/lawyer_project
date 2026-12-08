export const QUESTIONS = [
  { id: "naissance", title: "Où êtes-vous né(e) ?", options: [["france", "En France"], ["etranger", "À l’étranger"]] },
  { id: "parent", title: "L’un de vos parents était-il français à votre naissance, ou est-il né en France ?", options: [["francais", "Un parent était français à ma naissance"], ["ne-france", "Un parent est né en France, mais n’était pas français"], ["non", "Non"], ["inconnu", "Je ne sais pas"]] },
  { id: "documents", title: "Avez-vous déjà eu des documents français ?", hint: "Carte d’identité, passeport, carte d’électeur ou inscription consulaire.", options: [["dix", "Oui, pendant au moins 10 ans"], ["moins", "Oui, pendant moins de 10 ans"], ["non", "Non"]] },
  { id: "perte", title: "Avez-vous été français(e), puis perdu cette nationalité ?", options: [["oui", "Oui"], ["non", "Non"], ["inconnu", "Je ne sais pas"]] },
  { id: "residence", title: "Depuis combien de temps vivez-vous régulièrement en France ?", options: [["hors", "Je ne vis pas en France"], ["moins", "Moins de 5 ans"], ["cinq", "De 5 à moins de 10 ans"], ["dix", "De 10 à moins de 25 ans"], ["vingtcinq", "25 ans ou plus"]] },
  { id: "age", title: "Quelle est votre tranche d’âge ?", options: [["mineur", "Moins de 18 ans"], ["adulte", "De 18 à 64 ans"], ["senior", "65 ans ou plus"]] },
  { id: "mariage", title: "Êtes-vous marié(e) à une personne française ?", options: [["quatre", "Oui, depuis au moins 4 ans"], ["moins", "Oui, depuis moins de 4 ans"], ["non", "Non"]] },
  { id: "enfant", title: "Avez-vous un enfant ou un petit-enfant français ?", options: [["oui", "Oui"], ["non", "Non"]] },
  { id: "fratrie", title: "Un frère ou une sœur est-il devenu français, et vivez-vous en France depuis l’âge de 6 ans ?", options: [["deux", "Oui aux deux questions"], ["tard", "Un frère ou une sœur est français, mais je suis arrivé(e) plus tard"], ["non", "Non"]] },
  { id: "langue", title: "Quel niveau de français pouvez-vous justifier ?", options: [["b2", "B2 ou plus"], ["b1", "B1"], ["aucun", "Je n’ai pas de diplôme ou de test à ce jour"]] },
  { id: "ressources", title: "Votre situation professionnelle et vos ressources sont-elles stables depuis au moins 2 ans ?", options: [["oui", "Oui"], ["partie", "En partie"], ["non", "Non"]] },
  { id: "demande", title: "Avez-vous déjà déposé une demande de nationalité ?", options: [["non", "Non"], ["cours", "Une demande est en cours"], ["ajournement", "J’ai reçu un ajournement ou une irrecevabilité"], ["refus", "J’ai reçu un refus de naturalisation"], ["cnf", "J’ai reçu un refus de certificat de nationalité"]] },
];

// Orientation indicative, jamais une décision d’éligibilité. Les conditions
// non interrogées (état civil, scolarité, etc.) restent à étudier au Bilan.
export function orienter(a) {
  const pistes = [];
  const add = (id, title, text, urgent = false) => pistes.push({ id, title, text, urgent });
  if (["ajournement", "refus"].includes(a.demande)) add("recours", "Faire examiner votre décision rapidement", "Conservez la décision et sa notification. La nature du recours et son délai doivent être vérifiés sans attendre.", true);
  if (a.demande === "cnf") add("recours-cnf", "Examiner le refus de certificat de nationalité", "La contestation d’un refus de certificat suit une procédure distincte de la naturalisation. Faites vérifier la décision et les délais applicables.", true);
  if (a.parent === "francais") add("filiation", "Vérifier votre nationalité par filiation", "Un parent français à votre naissance peut être une piste de reconnaissance de nationalité. Les actes et la transmission de la nationalité doivent être examinés.");
  if (a.parent === "inconnu" || (a.naissance === "france" && a.parent === "ne-france")) add("origine", "Reconstituer votre histoire familiale", "Les lieux de naissance et la nationalité de vos parents peuvent être déterminants. Être né en France ou avoir un parent né en France ne permet pas, isolément, de conclure.");
  if (a.perte === "oui") add("reintegration", "Étudier une réintégration", "Le cabinet vérifiera la nationalité antérieure, les circonstances de sa perte et la procédure appropriée.");
  if (a.documents === "dix") add("possession", "Examiner la possession d’état de Français", "Une possession d’état constante pendant les dix années précédant la déclaration peut ouvrir une voie spécifique. La détention de documents doit être replacée dans son contexte.");
  if (a.age === "senior" && a.enfant === "oui" && a.residence === "vingtcinq") add("ascendant", "Étudier la déclaration comme ascendant de Français", "Votre âge, votre descendance et votre durée de résidence justifient d’examiner cette voie, sous réserve des autres conditions.");
  if (a.age !== "mineur" && a.fratrie === "deux") add("fratrie", "Vérifier la voie par un frère ou une sœur", "Il faudra notamment vérifier votre scolarité, la continuité du séjour et la façon dont votre frère ou votre sœur a acquis la nationalité.");
  if (a.age !== "mineur" && a.mariage === "quatre") add("mariage", "Étudier une déclaration par mariage", "La durée requise est parfois de cinq ans. La nationalité du conjoint, la communauté de vie et les autres conditions, dont le français, restent à examiner.");
  if (a.age !== "mineur" && ["cinq", "dix", "vingtcinq"].includes(a.residence)) add("decret", "Examiner une naturalisation par décret", a.langue === "b2" && a.ressources === "oui" ? "Votre résidence, votre français et vos ressources sont des premiers points à étudier. L’examen civique et les autres conditions doivent aussi être vérifiés ; aucune issue n’est garantie." : "La durée de résidence est un premier repère. Le niveau de français, les ressources, l’examen civique et les éventuelles dispenses seront examinés au Bilan.");
  if (a.age === "mineur") add("mineur", "Étudier les règles propres aux mineurs", "Naissance, résidence, filiation, adoption ou recueil : les règles dépendent de la situation de l’enfant. Un examen individuel est nécessaire.");
  if (!pistes.length) add("bilan", "Faire le point sur votre situation", "Ces réponses ne permettent pas de retenir une voie précise. Elles n’excluent pas une possibilité : des exceptions et d’autres situations existent, notamment en cas de naissance en France.");
  return pistes.slice(0, 3);
}

export function libelleQuestion(questionId) {
  const q = QUESTIONS.find(item => item.id === questionId);
  return q ? q.title : questionId;
}

export function libelleReponse(questionId, valeur) {
  const q = QUESTIONS.find(item => item.id === questionId);
  if (!q) return valeur;
  const opt = q.options.find(([v]) => v === valeur);
  return opt ? opt[1] : valeur;
}

// Repli sur des données d'essai : uniquement en développement (npm run dev),
// jamais dans le site publié, même servi depuis localhost.
function estModeEssai() {
  const dev = typeof import.meta !== "undefined" && Boolean(import.meta.env?.DEV);
  return dev && typeof window !== "undefined" && ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
}

const texteSur = (v, max = 2000) => (typeof v === "string" ? v.slice(0, max) : "");

/**
 * Nettoie un diagnostic reçu de la base avant affichage dans le back office.
 * Un envoi piégé (objet à la place d'un texte, pistes forgées) ne doit ni
 * faire planter l'écran de l'avocate, ni afficher de fausses « urgences » :
 * les pistes sont recalculées à partir des réponses.
 */
export function normaliserDiagnostic(d) {
  const brut = d && typeof d === "object" ? d : {};
  const r = brut.reponses && typeof brut.reponses === "object" && !Array.isArray(brut.reponses) ? brut.reponses : {};
  const reponses = {};
  for (const q of QUESTIONS) {
    const v = r[q.id];
    if (typeof v === "string" && q.options.some(([valeur]) => valeur === v)) reponses[q.id] = v;
  }
  return {
    ...brut,
    id: texteSur(brut.id, 64),
    nom: texteSur(brut.nom, 120),
    email: texteSur(brut.email, 254),
    telephone: texteSur(brut.telephone, 30),
    commentaire: texteSur(brut.commentaire, 1000),
    statut: ["nouveau", "contacte", "traite", "archive"].includes(brut.statut) ? brut.statut : "nouveau",
    created_at: texteSur(brut.created_at, 40),
    reponses,
    pistes: Object.keys(reponses).length === QUESTIONS.length ? orienter(reponses) : [],
  };
}

/**
 * Contenu de l'e-mail envoyé au cabinet quand Supabase n'est pas encore
 * activé : coordonnées, pistes recalculées et réponses en clair.
 * Champs compatibles avec le modèle EmailJS du formulaire de contact.
 */
export function composerEmailDiagnostic(donnees, reference) {
  const nom = texteSur(donnees?.nom, 120).trim();
  const email = texteSur(donnees?.email, 254).trim();
  const telephone = texteSur(donnees?.telephone, 30).trim();
  const commentaire = texteSur(donnees?.commentaire, 1000).trim();
  const { reponses, pistes } = normaliserDiagnostic({ reponses: donnees?.reponses });

  const lignes = [
    `Nouveau diagnostic nationalité transmis depuis le site (réf. ${reference}).`,
    "",
    "COORDONNÉES",
    `Nom : ${nom}`,
    `E-mail : ${email}`,
    `Téléphone : ${telephone || "Non renseigné"}`,
    "",
    "PISTES INDIQUÉES AU VISITEUR (orientation indicative)",
    ...(pistes.length ? pistes.map((p) => `- ${p.urgent ? "[URGENT] " : ""}${p.title}`) : ["- Aucune (réponses incomplètes)"]),
    "",
    "RÉPONSES",
    ...QUESTIONS.map((q) => `- ${q.title}\n  → ${reponses[q.id] ? libelleReponse(q.id, reponses[q.id]) : "Sans réponse"}`),
  ];
  if (commentaire) lignes.push("", "COMMENTAIRE DU VISITEUR", commentaire);

  return {
    from_name: nom,
    name: nom,
    email,
    from_email: email,
    reply_to: email,
    phone: telephone || "Non renseigné",
    subject: `${pistes.some((p) => p.urgent) ? "[URGENT] " : ""}Diagnostic nationalité : ${nom}`,
    message: lignes.join("\n"),
  };
}

/**
 * Transmission d'un diagnostic au cabinet.
 * - Supabase configuré : enregistrement dans le back office (aucun e-mail).
 * - Pas encore de Supabase (mise en ligne avant activation) : envoi par
 *   e-mail via EmailJS, pour qu'aucun diagnostic ne soit perdu.
 * - npm run dev sans Supabase : données d'essai locales.
 */
export async function enregistrerDiagnostic(donnees) {
  const local = estModeEssai();
  const { isSupabaseConfigured } = await import("./supabase.js");

  const parEmail = async () => {
    const reference = (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`);
    const { envoyerEmail } = await import("./emailjs.js");
    await envoyerEmail(composerEmailDiagnostic(donnees, reference.slice(0, 8).toUpperCase()));
    return reference;
  };

  if (!isSupabaseConfigured) {
    if (local) {
      const { enregistrerDiagnosticEssai } = await import("./diagnosticsEssai.js");
      return enregistrerDiagnosticEssai(donnees);
    }
    return parEmail();
  }

  try {
    const { agendaRpc } = await import("./agenda.js");
    const id = await agendaRpc("enregistrer_diagnostic", {
      nom_visiteur: donnees.nom,
      courriel: donnees.email,
      telephone_contact: donnees.telephone || "",
      commentaire_libre: donnees.commentaire || "",
      reponses_json: donnees.reponses,
      pistes_json: donnees.pistes
    });
    return id;
  } catch (error) {
    if (local) {
      const { enregistrerDiagnosticEssai } = await import("./diagnosticsEssai.js");
      return enregistrerDiagnosticEssai(donnees);
    }
    // Refus volontaires de la base : saisie invalide ou trop d'envois. On ne
    // les contourne pas par e-mail.
    if (["22023", "P0001"].includes(error?.code)) throw error;
    // Toute autre panne (fonction pas encore installée, base en pause,
    // réseau) : le diagnostic part par e-mail pour ne jamais être perdu.
    console.warn("Diagnostic : enregistrement Supabase impossible, envoi par e-mail.", error?.code || error);
    return parEmail();
  }
}

export async function fetchDiagnostics() {
  const local = estModeEssai();
  try {
    const { agendaRpc } = await import("./agenda.js");
    const list = await agendaRpc("liste_diagnostics");
    return (Array.isArray(list) ? list : []).map(normaliserDiagnostic);
  } catch (error) {
    if (local) {
      const { lireDiagnosticsEssai } = await import("./diagnosticsEssai.js");
      return lireDiagnosticsEssai();
    }
    throw error;
  }
}

export async function majStatutDiagnostic(id, statut) {
  const local = estModeEssai();
  try {
    const { agendaRpc } = await import("./agenda.js");
    return await agendaRpc("maj_statut_diagnostic", { diagnostic_id: id, nouveau_statut: statut });
  } catch (error) {
    if (local) {
      const { majStatutDiagnosticEssai } = await import("./diagnosticsEssai.js");
      return majStatutDiagnosticEssai(id, statut);
    }
    throw error;
  }
}

export async function supprimerDiagnostic(id) {
  const local = estModeEssai();
  try {
    const { agendaRpc } = await import("./agenda.js");
    return await agendaRpc("supprimer_diagnostic", { diagnostic_id: id });
  } catch (error) {
    if (local) {
      const { supprimerDiagnosticEssai } = await import("./diagnosticsEssai.js");
      return supprimerDiagnosticEssai(id);
    }
    throw error;
  }
}
