import { supabase, isSupabaseConfigured } from "./supabase";
import { SECTIONS_PAR_ID, definirProjetSupabase, nettoyerSection } from "./contenuSchema";

// Seules les images du projet Supabase du cabinet seront acceptées.
definirProjetSupabase(import.meta.env.VITE_SUPABASE_URL);

/**
 * Lecture / écriture du contenu modifiable (table `contenu_site`).
 *
 * ── Mode démonstration locale ───────────────────────────────────────────
 * Sur `npm run dev`, sans Supabase configuré, le back office enregistre dans
 * le navigateur (localStorage) pour pouvoir être essayé et testé. Ce mode
 * n'existe pas dans le site publié : `import.meta.env.DEV` vaut `false` au
 * build et le bloc est retiré du bundle.
 */
export const MODE_DEMO_LOCAL =
  import.meta.env.DEV &&
  !isSupabaseConfigured &&
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

const CLE_DEMO = "cabinet-contenu-essai-v1";
export const EVENEMENT_CONTENU = "cabinet-contenu-maj";

function lireDemo() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE_DEMO) || "{}");
    return brut && typeof brut === "object" ? brut : {};
  } catch {
    return {};
  }
}

function ecrireDemo(tout) {
  localStorage.setItem(CLE_DEMO, JSON.stringify(tout));
}

function prevenir() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENEMENT_CONTENU));
}

/** Ne garde que les sections connues, nettoyées. */
function filtrer(lignes) {
  const sortie = {};
  for (const [section, donnees] of lignes) {
    if (!SECTIONS_PAR_ID[section]) continue;
    const propre = nettoyerSection(section, donnees);
    if (Object.keys(propre).length) sortie[section] = propre;
  }
  return sortie;
}

/**
 * Modifications enregistrées, par section — pour le site public.
 * Ne rejette jamais : en cas de panne, le site garde ses textes d'origine.
 */
export async function lireContenu() {
  if (MODE_DEMO_LOCAL) return filtrer(Object.entries(lireDemo()));
  if (!isSupabaseConfigured) return {};
  try {
    const { data, error } = await supabase.from("contenu_site").select("section, donnees");
    if (error) throw error;
    return filtrer((data || []).map((l) => [l.section, l.donnees]));
  } catch (err) {
    console.error("Contenu : lecture impossible, textes d’origine affichés.", err);
    return {};
  }
}

/** Enregistre une section (champs nettoyés) et renvoie ce qui a été retenu. */
export async function enregistrerSection(section, donnees) {
  if (!SECTIONS_PAR_ID[section]) throw new Error("Section inconnue.");
  const propre = nettoyerSection(section, donnees);

  if (MODE_DEMO_LOCAL) {
    const tout = lireDemo();
    if (Object.keys(propre).length) tout[section] = propre;
    else delete tout[section];
    ecrireDemo(tout);
    prevenir();
    return propre;
  }

  if (!supabase) throw new Error("Back office non configuré.");
  const { error } = await supabase
    .from("contenu_site")
    .upsert({ section, donnees: propre, maj_le: new Date().toISOString() }, { onConflict: "section" });
  if (error) throw error;
  prevenir();
  return propre;
}

/** Supprime les modifications d'une section : retour aux textes d'origine. */
export async function reinitialiserSection(section) {
  if (MODE_DEMO_LOCAL) {
    const tout = lireDemo();
    delete tout[section];
    ecrireDemo(tout);
    prevenir();
    return;
  }
  if (!supabase) throw new Error("Back office non configuré.");
  const { error } = await supabase.from("contenu_site").delete().eq("section", section);
  if (error) throw error;
  prevenir();
}

/** Téléverse un nouveau portrait et renvoie son URL publique. */
export async function televerserPortrait(fichier) {
  if (MODE_DEMO_LOCAL) {
    throw new Error(
      "Mode démonstration : le téléversement de photo fonctionnera une fois Supabase activé. Les textes, eux, s’enregistrent déjà."
    );
  }
  const { televerserImage } = await import("./domaines");
  return televerserImage(fichier, "portrait");
}
