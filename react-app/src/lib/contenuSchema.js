/**
 * Contenu modifiable depuis le back office (Contenu du site).
 *
 * Ce module décrit chaque section éditable et nettoie ce qui est saisi.
 * Il ne dépend ni de React ni de Supabase : il est testé sous Node
 * (tests/contenu.test.js).
 *
 * Principe : la base ne stocke que les champs modifiés par l'avocate. Le site
 * fusionne ces valeurs avec les textes livrés. Un champ vide, d'un mauvais
 * type ou trop long ne casse jamais la page : on garde le texte d'origine.
 */

const texte = (cle, libelle, max, aide) => ({ cle, libelle, type: "texte", max, aide });
const paragraphe = (cle, libelle, max, aide) => ({ cle, libelle, type: "paragraphe", max, aide });

export const CATEGORIES_FAQ = [
  ["nationalite", "Nationalité"],
  ["sejour", "Séjour & OQTF"],
  ["rdv", "Rendez-vous"],
];

export const SECTIONS_CONTENU = [
  {
    id: "hero",
    titre: "Accueil (haut de page)",
    description: "Le premier écran que voient les visiteurs.",
    ancre: "#accueil",
    champs: [
      texte("kicker", "Petite ligne au-dessus du nom", 80),
      texte("title", "Nom affiché en grand", 80),
      texte("accroche", "Phrase d’accroche", 160),
      paragraphe("lead", "Texte de présentation", 500),
      texte("ctaDiag", "Bouton diagnostic", 50),
      texte("ctaDiagMeta", "Mention à côté du bouton diagnostic", 40),
      texte("ctaPrimary", "Bouton rendez-vous", 40),
      texte("foot1", "Bas de l’écran : repère 1", 80),
      texte("foot2", "Bas de l’écran : repère 2", 80),
      texte("foot3", "Bas de l’écran : repère 3", 80),
    ],
  },
  {
    id: "diag",
    titre: "Section Diagnostic",
    description: "La section qui présente le diagnostic nationalité gratuit.",
    ancre: "#diagnostic",
    champs: [
      texte("eyebrow", "Petite ligne au-dessus du titre", 80),
      texte("title", "Titre", 140),
      paragraphe("lead", "Texte d’introduction", 800),
      {
        cle: "steps",
        libelle: "Étapes",
        type: "liste",
        maxItems: 5,
        libelleElement: "Étape",
        sousChamps: [texte("title", "Titre de l’étape", 80), paragraphe("desc", "Explication", 300)],
      },
      texte("cta", "Bouton principal", 50),
      texte("ctaBilan", "Bouton secondaire", 60),
      paragraphe("note", "Mention sous les boutons", 300),
      texte("cardHint", "Carte : consigne", 80),
      texte("cardFoot", "Carte : mention du bas", 80),
    ],
  },
  {
    id: "honoraires",
    titre: "Honoraires",
    description: "Modes de facturation et tarif de la consultation.",
    ancre: "#honoraires",
    champs: [
      texte("eyebrow", "Petite ligne au-dessus du titre", 80),
      texte("title", "Titre", 140),
      paragraphe("intro", "Texte d’introduction", 900),
      texte("modesLabel", "Intitulé de la liste", 60),
      {
        cle: "modes",
        libelle: "Modes de facturation",
        type: "liste",
        maxItems: 8,
        libelleElement: "Mode",
        sousChamps: [texte("title", "Nom", 80), paragraphe("text", "Description", 300)],
      },
      texte("slipLabel", "Carte tarif : intitulé", 60),
      paragraphe("slipText", "Carte tarif : description", 400),
      texte("price", "Prix", 20, "Par exemple : 150 €"),
      texte("priceDetail1", "Précision du prix (ligne 1)", 60),
      texte("priceDetail2", "Précision du prix (ligne 2)", 60),
      texte("cta", "Bouton de la carte", 50),
      texte("diagLink", "Lien vers le diagnostic", 120),
    ],
  },
  {
    id: "cabinet",
    titre: "Le cabinet et la photo",
    description: "Présentation de Maître Badirou et portrait.",
    ancre: "#presentation",
    champs: [
      { cle: "photo", libelle: "Portrait", type: "image", aide: "JPEG, PNG ou WebP, 5 Mo maximum. Format portrait conseillé." },
      texte("eyebrow", "Petite ligne au-dessus du titre", 80),
      texte("title", "Titre", 140),
      paragraphe("bio", "Présentation", 1200),
      {
        cle: "badges",
        libelle: "Encadrés",
        type: "liste",
        maxItems: 6,
        libelleElement: "Encadré",
        sousChamps: [texte("label", "Titre", 60), texte("sub", "Précision", 100)],
      },
      texte("ctaRdv", "Bouton rendez-vous", 40),
    ],
  },
  {
    id: "faq",
    titre: "Questions fréquentes",
    description: "Ajoutez, modifiez ou retirez des questions.",
    ancre: "#faq",
    champs: [
      {
        cle: "items",
        libelle: "Questions",
        type: "liste",
        maxItems: 40,
        libelleElement: "Question",
        sousChamps: [
          texte("question", "Question", 200),
          paragraphe("answer", "Réponse", 1500),
          { cle: "category", libelle: "Thème", type: "choix", options: CATEGORIES_FAQ },
          { cle: "urgent", libelle: "Mettre en avant (urgence)", type: "case" },
        ],
      },
    ],
  },
  {
    id: "coordonnees",
    titre: "Coordonnées",
    description: "Téléphone, e-mail et adresse affichés sur tout le site.",
    champs: [
      { ...texte("telephone", "Téléphone", 30, "Tel qu’il doit s’afficher, par exemple : 06 71 42 96 95"), type: "telephone" },
      { ...texte("email", "E-mail", 120), type: "email" },
      texte("adresse", "Adresse", 120, "En cas de déménagement, pensez aussi au texte et à l’encadré de « Le cabinet et la photo »."),
    ],
  },
];

export const SECTIONS_PAR_ID = Object.fromEntries(SECTIONS_CONTENU.map((s) => [s.id, s]));

/* ── Nettoyage ─────────────────────────────────────────────────────────── */

// Caractères de contrôle (hors retour à la ligne) retirés des saisies.
// oxlint-disable-next-line no-control-regex -- c'est précisément le but
const CONTROLES = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function nettoyerTexte(valeur, champ) {
  if (typeof valeur !== "string") return undefined;
  let v = valeur.replace(/\r\n?/g, "\n").replace(CONTROLES, "");
  v = champ.type === "paragraphe" ? v.replace(/\n{3,}/g, "\n\n").trim() : v.replace(/\s+/g, " ").trim();
  if (!v) return undefined;
  return v.length > champ.max ? v.slice(0, champ.max).trimEnd() : v;
}

// Hôte du projet Supabase du cabinet (ex. « abcd.supabase.co »), défini par
// contenu.js à partir de VITE_SUPABASE_URL. Sans lui, seules les images
// livrées avec le site sont acceptées.
let hoteProjet = null;
export function definirProjetSupabase(url) {
  try {
    hoteProjet = url ? new URL(url).host : null;
  } catch {
    hoteProjet = null;
  }
}

/**
 * Images acceptées : celles livrées avec le site (/assets/...) ou téléversées
 * dans le bucket public « domaines » du projet Supabase du cabinet.
 * Un autre projet Supabase (pistage des visiteurs, faux portrait) est refusé.
 */
export function imageAutorisee(valeur) {
  if (typeof valeur !== "string") return false;
  const v = valeur.trim();
  if (/^\/assets\/[\w\-./]+\.(jpe?g|png|webp|avif)$/i.test(v) && !v.includes("..")) return true;
  if (!hoteProjet) return false;
  try {
    const url = new URL(v);
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.host === hoteProjet &&
      url.pathname.startsWith("/storage/v1/object/public/domaines/") &&
      !url.pathname.includes("..")
    );
  } catch {
    return false;
  }
}

function nettoyerChamp(valeur, champ) {
  switch (champ.type) {
    case "texte":
    case "paragraphe":
      return nettoyerTexte(valeur, champ);
    case "telephone": {
      const v = nettoyerTexte(valeur, { ...champ, type: "texte" });
      return v && lienTelephone(v) ? v : undefined;
    }
    case "email": {
      const v = nettoyerTexte(valeur, { ...champ, type: "texte" });
      return v && emailValide(v) ? v : undefined;
    }
    case "image":
      return imageAutorisee(valeur) ? valeur.trim() : undefined;
    case "case":
      return typeof valeur === "boolean" ? valeur : undefined;
    case "choix":
      return champ.options.some(([v]) => v === valeur) ? valeur : undefined;
    case "liste": {
      if (!Array.isArray(valeur)) return undefined;
      const elements = [];
      for (const brut of valeur.slice(0, champ.maxItems)) {
        if (!brut || typeof brut !== "object" || Array.isArray(brut)) continue;
        const el = {};
        let complet = true;
        for (const sc of champ.sousChamps) {
          const v = nettoyerChamp(brut[sc.cle], sc);
          if (v === undefined) {
            // Textes obligatoires dans un élément ; case et choix ont un défaut.
            if (sc.type === "texte" || sc.type === "paragraphe") complet = false;
            else if (sc.type === "case") el[sc.cle] = false;
            else if (sc.type === "choix") el[sc.cle] = sc.options[0][0];
          } else {
            el[sc.cle] = v;
          }
        }
        if (complet) elements.push(el);
      }
      return elements.length ? elements : undefined;
    }
    default:
      return undefined;
  }
}

/**
 * Ne garde que les champs connus et valides d'une saisie.
 * Renvoie un objet éventuellement vide (= tout revient au texte d'origine).
 */
export function nettoyerSection(idSection, valeur) {
  const section = SECTIONS_PAR_ID[idSection];
  if (!section || !valeur || typeof valeur !== "object" || Array.isArray(valeur)) return {};
  const propre = {};
  for (const champ of section.champs) {
    const v = nettoyerChamp(valeur[champ.cle], champ);
    if (v !== undefined) propre[champ.cle] = v;
  }
  return propre;
}

/** Texte d'origine + modifications valides de l'avocate. */
export function fusionnerSection(idSection, defaut, modifications) {
  return { ...(defaut || {}), ...nettoyerSection(idSection, modifications) };
}

/** « 06 71 42 96 95 » → « tel:+33671429695 ». */
export function lienTelephone(affiche) {
  if (typeof affiche !== "string") return null;
  let chiffres = affiche.replace(/[^\d+]/g, "");
  if (/^0\d{9}$/.test(chiffres)) chiffres = `+33${chiffres.slice(1)}`;
  return /^\+?\d{6,15}$/.test(chiffres) ? `tel:${chiffres}` : null;
}

/** Adresse e-mail plausible, sans caractère pouvant casser un lien mailto. */
export function emailValide(valeur) {
  return typeof valeur === "string" && /^[^\s@<>"'?&]+@[^\s@<>"'?&]+\.[a-z]{2,}$/i.test(valeur.trim());
}
