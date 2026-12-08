import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AdminShell, definirGardeNavigation } from "./AdminLayout";
import { SECTIONS_CONTENU, SECTIONS_PAR_ID, nettoyerSection } from "../../lib/contenuSchema";
import { CONTENU_PAR_DEFAUT } from "../../lib/ContenuContext";
import { enregistrerSection, lireContenu, reinitialiserSection, televerserPortrait } from "../../lib/contenu";

/**
 * Contenu du site — l'avocate modifie elle-même les textes, la FAQ, la photo
 * et les coordonnées. Le formulaire est construit à partir de contenuSchema.js.
 *
 * Seuls les champs différents du texte d'origine sont enregistrés : si le
 * développeur corrige plus tard un texte d'origine, la correction s'affiche
 * partout où l'avocate n'a rien changé.
 */

const champ =
  "w-full rounded-sm border border-[var(--line)] bg-white px-3 py-2 text-sm leading-relaxed focus:border-[var(--ribbon)] focus:outline-none focus:ring-2 focus:ring-[var(--ribbon)]/20";
const btn =
  "rounded-sm border border-[var(--line)] bg-white px-3 py-1.5 text-sm hover:border-[var(--ribbon)] disabled:opacity-40";
const btnPrincipal =
  "rounded-sm bg-[var(--ribbon)] px-5 py-2 text-sm font-semibold text-[var(--on-ribbon)] hover:bg-[var(--ribbon-dark)] disabled:opacity-60";

const copie = (v) => JSON.parse(JSON.stringify(v ?? {}));
const egal = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function differences(idSection, valeurs) {
  const defaut = CONTENU_PAR_DEFAUT[idSection] || {};
  const propre = nettoyerSection(idSection, valeurs);
  const modifs = {};
  for (const [cle, v] of Object.entries(propre)) {
    if (!egal(v, nettoyerSection(idSection, { [cle]: defaut[cle] })[cle])) modifs[cle] = v;
  }
  return modifs;
}

export default function Contenu() {
  const [modifications, setModifications] = useState({});
  const [chargement, setChargement] = useState(true);
  const [params] = useSearchParams();
  const [actif, setActif] = useState(() =>
    SECTIONS_PAR_ID[params.get("section")] ? params.get("section") : SECTIONS_CONTENU[0].id
  );
  const [valeurs, setValeurs] = useState({});
  const [enCours, setEnCours] = useState(false);
  const [message, setMessage] = useState({ texte: "", type: "" });

  const section = SECTIONS_PAR_ID[actif];
  const reference = useMemo(
    () => copie({ ...CONTENU_PAR_DEFAUT[actif], ...(modifications[actif] || {}) }),
    [actif, modifications]
  );
  const modifie = !egal(valeurs, reference);

  useEffect(() => {
    lireContenu().then((m) => {
      setModifications(m);
      setChargement(false);
    });
  }, []);

  useEffect(() => {
    setValeurs(reference);
  }, [reference]);

  // Prévient avant de changer d'onglet de l'administration sans enregistrer.
  useEffect(() => {
    definirGardeNavigation(
      modifie ? () => window.confirm("Vous avez des modifications non enregistrées. Les abandonner ?") : null
    );
    return () => definirGardeNavigation(null);
  }, [modifie]);

  // Prévient avant de quitter la page avec des modifications non enregistrées.
  useEffect(() => {
    if (!modifie) return undefined;
    const avertir = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", avertir);
    return () => window.removeEventListener("beforeunload", avertir);
  }, [modifie]);

  function annoncer(texte, type = "ok") {
    setMessage({ texte, type });
    if (type === "ok") setTimeout(() => setMessage({ texte: "", type: "" }), 5000);
  }

  function choisirSection(id) {
    if (id === actif) return;
    if (modifie && !window.confirm("Vous avez des modifications non enregistrées. Les abandonner ?")) return;
    setMessage({ texte: "", type: "" });
    setActif(id);
  }

  async function enregistrer(e) {
    e.preventDefault();
    setEnCours(true);
    try {
      const retenu = await enregistrerSection(actif, differences(actif, valeurs));
      setModifications((m) => {
        const suite = { ...m };
        if (Object.keys(retenu).length) suite[actif] = retenu;
        else delete suite[actif];
        return suite;
      });
      annoncer("Enregistré. Le site affiche déjà la nouvelle version.");
    } catch (err) {
      annoncer(lisible(err), "erreur");
    } finally {
      setEnCours(false);
    }
  }

  async function reinitialiser() {
    if (!window.confirm(`Remettre tous les textes de « ${section.titre} » tels qu’à l’origine ?`)) return;
    setEnCours(true);
    try {
      await reinitialiserSection(actif);
      setModifications((m) => {
        const suite = { ...m };
        delete suite[actif];
        return suite;
      });
      annoncer("Textes d’origine rétablis.");
    } catch (err) {
      annoncer(lisible(err), "erreur");
    } finally {
      setEnCours(false);
    }
  }

  const majChamp = (cle, v) => setValeurs((ancien) => ({ ...ancien, [cle]: v }));

  return (
    <AdminShell
      titre="Contenu du site"
      sousTitre="Modifiez vous-même les textes, la FAQ, votre photo et vos coordonnées. Chaque enregistrement est visible immédiatement sur le site."
    >
      {chargement ? (
        <p className="text-sm text-[var(--muted-ink)]">Chargement…</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="Sections modifiables" className="md:sticky md:top-6 md:self-start">
            <ul className="space-y-1">
              {SECTIONS_CONTENU.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => choisirSection(s.id)}
                    aria-current={s.id === actif ? "true" : undefined}
                    className={`flex w-full items-center justify-between gap-2 rounded-sm px-3 py-2 text-left text-sm ${
                      s.id === actif
                        ? "bg-white font-medium text-[var(--accent-ink)] shadow-sm ring-1 ring-[var(--ribbon)]"
                        : "text-[var(--muted-ink)] hover:bg-white hover:text-[var(--text)]"
                    }`}
                  >
                    <span>{s.titre}</span>
                    {modifications[s.id] && (
                      <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-ink)]">
                        modifié
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <form onSubmit={enregistrer} className="min-w-0 rounded-sm border border-[var(--line)] bg-white p-6 sm:p-8" aria-labelledby="titre-section">
            <div className="mb-6 flex flex-wrap items-start gap-3 border-b border-[var(--line)] pb-5">
              <div>
                <h2 id="titre-section" className="font-serif text-2xl">{section.titre}</h2>
                <p className="mt-1 text-sm text-[var(--muted-ink)]">{section.description}</p>
              </div>
              {section.ancre && (
                <a
                  href={`/${section.ancre}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-sm text-[var(--accent-ink)] underline underline-offset-4"
                >
                  Voir sur le site ↗
                </a>
              )}
            </div>

            <div className="space-y-6">
              {section.champs.map((c) => (
                <Champ
                  key={`${actif}-${c.cle}`}
                  idBase={`${actif}-${c.cle}`}
                  champ={c}
                  valeur={valeurs[c.cle]}
                  onChange={(v) => majChamp(c.cle, v)}
                  annoncer={annoncer}
                />
              ))}
            </div>

            <div className="sticky bottom-0 -mx-6 mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--line)] bg-white/95 px-6 py-4 backdrop-blur sm:-mx-8 sm:px-8">
              <button type="submit" className={btnPrincipal} disabled={enCours || !modifie}>
                {enCours ? "Enregistrement…" : "Enregistrer"}
              </button>
              <button type="button" className={btn} disabled={enCours || !modifie} onClick={() => setValeurs(reference)}>
                Annuler mes changements
              </button>
              {modifications[actif] && (
                <button type="button" className={`${btn} ml-auto`} disabled={enCours} onClick={reinitialiser}>
                  Revenir aux textes d’origine
                </button>
              )}
              <p
                role="status"
                aria-live="polite"
                className={`w-full text-sm ${message.type === "erreur" ? "text-[#B42318]" : "text-[#1F6F43]"}`}
              >
                {message.texte || (modifie ? "Modifications non enregistrées." : "")}
              </p>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}

/* ── Champs ─────────────────────────────────────────────────────────────── */

function Compteur({ valeur, max }) {
  const n = (valeur || "").length;
  return (
    <span className={`text-xs ${n > max * 0.9 ? "text-[#B54708]" : "text-[var(--muted-ink)]"}`}>
      {n} / {max}
    </span>
  );
}

function Champ({ idBase, champ: c, valeur, onChange, annoncer }) {
  const id = `champ-${idBase}`;

  if (c.type === "liste") return <ChampListe idBase={idBase} champ={c} valeur={valeur} onChange={onChange} />;
  if (c.type === "image") return <ChampImage id={id} champ={c} valeur={valeur} onChange={onChange} annoncer={annoncer} />;

  if (c.type === "case") {
    return (
      <label htmlFor={id} className="flex items-center gap-2 text-sm">
        <input id={id} type="checkbox" checked={Boolean(valeur)} onChange={(e) => onChange(e.target.checked)} />
        {c.libelle}
      </label>
    );
  }

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">{c.libelle}</label>
        {c.max && <Compteur valeur={valeur} max={c.max} />}
      </div>
      {c.type === "paragraphe" ? (
        <textarea
          id={id}
          className={`${champ} min-h-[110px]`}
          rows={Math.min(10, Math.max(3, Math.ceil((valeur || "").length / 90)))}
          maxLength={c.max}
          value={valeur ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : c.type === "choix" ? (
        <select id={id} className={champ} value={valeur ?? c.options[0][0]} onChange={(e) => onChange(e.target.value)}>
          {c.options.map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={c.type === "email" ? "email" : c.type === "telephone" ? "tel" : "text"}
          className={champ}
          maxLength={c.max}
          value={valeur ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {c.aide && <p className="mt-1 text-xs text-[var(--muted-ink)]">{c.aide}</p>}
    </div>
  );
}

function ChampListe({ idBase, champ: c, valeur, onChange }) {
  const elements = Array.isArray(valeur) ? valeur : [];

  const maj = (i, cle, v) => onChange(elements.map((el, j) => (j === i ? { ...el, [cle]: v } : el)));
  const retirer = (i) => {
    if (window.confirm(`Retirer cet élément (${c.libelleElement.toLowerCase()} ${i + 1}) ?`)) {
      onChange(elements.filter((_, j) => j !== i));
    }
  };
  const deplacer = (i, sens) => {
    const j = i + sens;
    if (j < 0 || j >= elements.length) return;
    const suite = [...elements];
    [suite[i], suite[j]] = [suite[j], suite[i]];
    onChange(suite);
  };
  const ajouter = () => {
    const vide = Object.fromEntries(
      c.sousChamps.map((sc) => [sc.cle, sc.type === "case" ? false : sc.type === "choix" ? sc.options[0][0] : ""])
    );
    onChange([...elements, vide]);
  };

  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium">
        {c.libelle} <span className="font-normal text-[var(--muted-ink)]">({elements.length} / {c.maxItems})</span>
      </legend>
      <ol className="space-y-4">
        {elements.map((el, i) => (
          <li key={i} className="rounded-sm border border-[var(--line)] bg-[var(--parchment-warm)] p-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-ink)]">
                {c.libelleElement} {i + 1}
              </span>
              <div className="ml-auto flex gap-1.5">
                <button type="button" className={btn} onClick={() => deplacer(i, -1)} disabled={i === 0} aria-label={`Monter ${c.libelleElement} ${i + 1}`}>↑</button>
                <button type="button" className={btn} onClick={() => deplacer(i, 1)} disabled={i === elements.length - 1} aria-label={`Descendre ${c.libelleElement} ${i + 1}`}>↓</button>
                <button type="button" className={`${btn} text-[#B42318] hover:border-[#B42318]`} onClick={() => retirer(i)}>Retirer</button>
              </div>
            </div>
            <div className="space-y-4">
              {c.sousChamps.map((sc) => (
                <Champ
                  key={sc.cle}
                  idBase={`${idBase}-${i}-${sc.cle}`}
                  champ={sc}
                  valeur={el[sc.cle]}
                  onChange={(v) => maj(i, sc.cle, v)}
                />
              ))}
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className={`${btn} mt-4`} onClick={ajouter} disabled={elements.length >= c.maxItems}>
        + Ajouter {c.libelleElement.toLowerCase() === "étape" ? "une étape" : `un élément`}
      </button>
      <p className="mt-2 text-xs text-[var(--muted-ink)]">
        Un élément dont un texte est vide n’est pas enregistré.
      </p>
    </fieldset>
  );
}

function ChampImage({ id, champ: c, valeur, onChange, annoncer }) {
  const [envoi, setEnvoi] = useState(false);
  const origine = CONTENU_PAR_DEFAUT.cabinet.photo;

  async function choisir(e) {
    const fichier = e.target.files?.[0];
    e.target.value = "";
    if (!fichier) return;
    setEnvoi(true);
    try {
      onChange(await televerserPortrait(fichier));
      annoncer("Photo téléversée. Cliquez sur « Enregistrer » pour la publier.");
    } catch (err) {
      annoncer(lisible(err), "erreur");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium">{c.libelle}</p>
      <div className="flex flex-wrap items-end gap-5">
        <img src={valeur || origine} alt="Aperçu du portrait" className="h-40 w-32 rounded-sm border border-[var(--line)] object-cover" />
        <div className="space-y-2">
          <label htmlFor={id} className={`${btn} inline-block cursor-pointer`}>
            {envoi ? "Envoi…" : "Choisir une nouvelle photo"}
          </label>
          <input id={id} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={choisir} disabled={envoi} />
          {valeur && valeur !== origine && (
            <button type="button" className={`${btn} block`} onClick={() => onChange(origine)}>
              Revenir à la photo d’origine
            </button>
          )}
          {c.aide && <p className="text-xs text-[var(--muted-ink)]">{c.aide}</p>}
        </div>
      </div>
    </div>
  );
}

function lisible(err) {
  const brut = err?.message || String(err);
  if (/row-level security|permission|JWT|401|403/i.test(brut)) {
    return "Accès refusé : reconnectez-vous, puis réessayez.";
  }
  if (/Failed to fetch|NetworkError/i.test(brut)) {
    return "Connexion impossible. Vérifiez votre réseau, puis réessayez.";
  }
  return brut;
}
