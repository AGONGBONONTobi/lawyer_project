import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { TRANSLATIONS, useI18n } from "./i18n";
import { FAQ_ITEMS } from "./faqDefaut";
import { SECTIONS_PAR_ID, fusionnerSection, lienTelephone } from "./contenuSchema";
import { EVENEMENT_CONTENU, lireContenu } from "./contenu";

/** Textes livrés avec le site (français), base de toutes les modifications. */
export const CONTENU_PAR_DEFAUT = {
  hero: TRANSLATIONS.fr.hero,
  diag: TRANSLATIONS.fr.diag,
  honoraires: TRANSLATIONS.fr.honoraires,
  cabinet: TRANSLATIONS.fr.cabinet,
  faq: { items: FAQ_ITEMS },
  coordonnees: {
    telephone: "06 71 42 96 95",
    email: "moradeke.badirou@avocat.fr",
    adresse: "2 rue Mariotte, 75017 Paris",
  },
};

// Champs valables quelle que soit la langue (photo, téléphone, e-mail…).
const TYPES_NEUTRES = new Set(["image", "telephone", "email"]);

const ContenuContext = createContext({ modifications: {}, charge: false });

export function ContenuProvider({ children }) {
  const [modifications, setModifications] = useState({});
  const [charge, setCharge] = useState(false);

  useEffect(() => {
    let actif = true;
    const recharger = () =>
      lireContenu().then((m) => {
        if (!actif) return;
        setModifications(m);
        setCharge(true);
      });
    recharger();
    // Un enregistrement dans le back office (même onglet ou autre onglet)
    // met le site à jour sans rechargement.
    window.addEventListener(EVENEMENT_CONTENU, recharger);
    window.addEventListener("storage", recharger);
    return () => {
      actif = false;
      window.removeEventListener(EVENEMENT_CONTENU, recharger);
      window.removeEventListener("storage", recharger);
    };
  }, []);

  const valeur = useMemo(() => ({ modifications, charge }), [modifications, charge]);
  return <ContenuContext.Provider value={valeur}>{children}</ContenuContext.Provider>;
}

/**
 * Contenu final d'une section.
 * En français : texte d'origine + modifications. En anglais : traduction
 * livrée, sauf les champs neutres (photo, téléphone, e-mail, adresse) qui
 * suivent les modifications.
 */
export function useContenu(section) {
  const { lang } = useI18n();
  const { modifications } = useContext(ContenuContext);

  return useMemo(() => {
    const modifs = modifications[section] || {};
    const defautFr = CONTENU_PAR_DEFAUT[section] || {};
    const traduction = lang === "en" ? TRANSLATIONS.en[section] : null;

    if (!traduction) return fusionnerSection(section, defautFr, modifs);

    const schema = SECTIONS_PAR_ID[section];
    const neutres = {};
    for (const champ of schema?.champs || []) {
      if ((TYPES_NEUTRES.has(champ.type) || section === "coordonnees") && modifs[champ.cle] !== undefined) {
        neutres[champ.cle] = modifs[champ.cle];
      }
    }
    // Une clé absente de la traduction (ex. faq.items) reprend le français :
    // une traduction incomplète ne doit jamais faire planter la page.
    return { ...defautFr, ...traduction, ...fusionnerSection(section, {}, neutres) };
  }, [lang, modifications, section]);
}

/** Raccourci pour les coordonnées, avec le lien « tel: » prêt à l'emploi. */
export function useCoordonnees() {
  const c = useContenu("coordonnees");
  return useMemo(
    () => ({ ...c, telHref: lienTelephone(c.telephone) || "tel:+33671429695", mailHref: `mailto:${c.email}` }),
    [c]
  );
}
