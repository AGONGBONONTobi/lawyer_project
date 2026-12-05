import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { VOIES } from "../../lib/nationalite";
import { MOTION_EASE } from "../../lib/motion";
import DomainCards from "../DomainCards";

const VOIES_PHOTOS = [
  { short: "Filiation", img: "/assets/img/voie-01-filiation.jpg", alt: "Un père et sa fille sur un quai parisien" },
  { short: "Possession d’état", img: "/assets/img/voie-possession-rue-2k.jpg", alt: "Un couple dans une rue parisienne" },
  { short: "Réintégration", img: "/assets/img/voie-reintegration-parc-2k.jpg", alt: "Des familles dans un jardin parisien" },
  { short: "Ascendant", img: "/assets/img/voie-04-ascendant.jpg", alt: "Un grand-père et sa petite-fille dans un parc" },
  { short: "Frère ou sœur", img: "/assets/img/chapitre-sejour-cafe-2k.jpg", alt: "Un frère et une sœur devant un café parisien" },
  { short: "Mariage", img: "/assets/img/voie-06-mariage.jpg", alt: "Un couple sous une galerie parisienne à colonnes" },
  { short: "Enfant adopté", img: "/assets/img/droit-famille-paris-2k.jpg", alt: "Une mère et son enfant dans un salon lumineux" },
  { short: "Naturalisation", img: "/assets/img/u10-facade-balcons.jpg", alt: "Façade haussmannienne à Paris" },
];

const PARCOURS_AZ = [
  {
    num: "01",
    title: "Bilan 1h & feuille de route",
    text: "Analyse de vos actes, choix de la procédure la plus sûre et remise d’un devis écrit préalable (150 € TTC déduits du forfait).",
  },
  {
    num: "02",
    title: "Constitution & contrôle",
    text: "Liste précise des justificatifs, contrôle des traductions et rédaction juridique avant tout dépôt.",
  },
  {
    num: "03",
    title: "Dépôt & suivi préfecture",
    text: "Dépôt ANEF ou préfecture, relances en cas de blocage et explication claire de chaque courrier.",
  },
  {
    num: "04",
    title: "Entretien 2026 ou recours",
    text: "Préparation concrète à l’entretien d’assimilation (B2 & examen civique) ou défense devant le tribunal.",
  },
];

/**
 * Chapitre III — Les 8 Voies (Filmstrip cinématique + Double page magazine)
 * Chapitre IV — Le Cabinet & L'Accompagnement A → Z (Unifiés sans répétition de portrait)
 */
export default function ChapterVoiesAndCabinet({ voiesRef, cabinetRef }) {
  const [activeVoieIdx, setActiveVoieIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [domainesOpen, setDomainesOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  const activeVoie = VOIES[activeVoieIdx] || VOIES[0];
  const activePhoto = VOIES_PHOTOS[activeVoieIdx] || VOIES_PHOTOS[0];

  const stepVoie = (delta) => {
    setActiveVoieIdx((prev) => (prev + delta + VOIES.length) % VOIES.length);
  };

  return (
    <>
      {/* ====================================================================
          CHAPITRE III — LES 8 VOIES : FILMSTRIP + DOUBLE PAGE MAGAZINE
         ==================================================================== */}
      <section
        className="bs-chapter bs-voies"
        id="nationalite"
        ref={voiesRef}
        aria-labelledby="bs-voies-title"
      >
        <span id="naturalisation" className="bs-anchor" aria-hidden="true" />

        <div className="bs-voies-head">
          <div>
            <span className="bs-eyebrow">CHAPITRE III · NATIONALITÉ FRANÇAISE</span>
            <h2 className="bs-h2" id="bs-voies-title">
              Les 8 voies du Code civil.
            </h2>
          </div>

          <div className="bs-voies-controls">
            <span className="bs-tag">Réforme 2026 · Niveau B2 &amp; Examen civique</span>
            <div className="bs-arrows">
              <button
                type="button"
                onClick={() => stepVoie(-1)}
                className="bs-arrow-btn"
                aria-label="Voie précédente"
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <span className="bs-counter">
                {String(activeVoieIdx + 1).padStart(2, "0")} / 08
              </span>
              <button
                type="button"
                onClick={() => stepVoie(1)}
                className="bs-arrow-btn"
                aria-label="Voie suivante"
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Filmstrip horizontal des 8 photos parisiennes */}
        <div className="bs-filmstrip" role="tablist" aria-label="Sélectionner l’une des 8 voies">
          {VOIES.map((voie, idx) => {
            const p = VOIES_PHOTOS[idx] || VOIES_PHOTOS[0];
            const selected = idx === activeVoieIdx;
            return (
              <button
                key={voie.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveVoieIdx(idx)}
                className={`bs-film-item ${selected ? "is-selected" : ""}`}
              >
                <img src={p.img} alt={p.alt} width="260" height="170" loading="lazy" />
                <span className="bs-film-caption">
                  <em>{String(idx + 1).padStart(2, "0")}</em>
                  <strong>{p.short}</strong>
                </span>
              </button>
            );
          })}
        </div>

        {/* Double page Magazine de la voie active */}
        <AnimatePresence mode="wait">
          <motion.article
            key={activeVoie.id}
            className="bs-spread"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: MOTION_EASE }}
          >
            <figure className="bs-spread-photo">
              <img
                src={activePhoto.img}
                alt={activePhoto.alt}
                width="1200"
                height="800"
                loading="lazy"
              />
            </figure>

            <div className="bs-spread-copy">
              <div className="bs-spread-meta">
                <span>VOIE {String(activeVoieIdx + 1).padStart(2, "0")}</span>
                <span>{activeVoie.article}</span>
              </div>
              <h3>{activeVoie.title}</h3>
              <p className="bs-spread-short">{activeVoie.short}</p>
              <p className="bs-spread-text">{activeVoie.text}</p>

              <div className="bs-spread-actions">
                <Link to="/diagnostic" className="bs-btn-ink">
                  Diagnostic gratuit (3 min)
                </Link>
                <Link to={`/nationalite#${activeVoie.id}`} className="bs-quiet-link">
                  Conditions complètes <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <p className="bs-sources">
                Sources 2026 :{" "}
                <a
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11926"
                  target="_blank"
                  rel="noreferrer"
                >
                  Niveau B2
                </a>{" "}
                ·{" "}
                <a
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F39426"
                  target="_blank"
                  rel="noreferrer"
                >
                  Examen civique
                </a>
                {activeVoie.source && (
                  <>
                    {" "}
                    ·{" "}
                    <a href={activeVoie.source} target="_blank" rel="noreferrer">
                      Fiche {activeVoie.article} ↗
                    </a>
                  </>
                )}
              </p>
            </div>
          </motion.article>
        </AnimatePresence>
      </section>

      {/* ====================================================================
          CHAPITRE IV — LE CABINET & L'ACCOMPAGNEMENT A → Z (UNIFIÉS)
         ==================================================================== */}
      <section
        className="bs-chapter bs-cabinet"
        id="cabinet"
        ref={cabinetRef}
        aria-labelledby="bs-cab-title"
      >
        <span id="accompagnement" className="bs-anchor" aria-hidden="true" />
        <span id="presentation" className="bs-anchor" aria-hidden="true" />
        <span id="competences" className="bs-anchor" aria-hidden="true" />

        <div className="bs-cab-top">
          <div className="bs-cab-portrait">
            <img
              src="/assets/img/moradeke-badirou-portrait.jpg"
              alt="Portrait de Maître Moradéké Badirou, avocate au Barreau de Paris"
              width="800"
              height="1000"
              loading="lazy"
            />
          </div>

          <div className="bs-cab-manifesto">
            <span className="bs-eyebrow">CHAPITRE IV · LE CABINET &amp; L’ACCOMPAGNEMENT</span>
            <h2 className="bs-h2" id="bs-cab-title">
              Un seul avocat à vos côtés, du premier rendez-vous jusqu’à la décision.
            </h2>
            <p className="bs-cab-lead">
              Diplômée de l’EMLYON et d’un Master 2 en droit européen (Cergy), Maître Moradéké
              Badirou a prêté serment au Barreau de Paris en février 2024. Elle suit personnellement
              chaque dossier — en français, en anglais ou en italien — au cabinet (Paris 17e) ou en
              visioconférence.
            </p>

            <dl className="bs-cab-facts">
              <div>
                <dt>Barreau</dt>
                <dd>Barreau de Paris · CAPA 2022 · Serment 2024</dd>
              </div>
              <div>
                <dt>Formation</dt>
                <dd>EMLYON · Master 2 Droit européen</dd>
              </div>
              <div>
                <dt>Langues</dt>
                <dd>Français, anglais et italien</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Parcours horizontal A → Z en 4 temps */}
        <div className="bs-az-track" role="tablist" aria-label="Accompagnement de A à Z">
          {PARCOURS_AZ.map((step, idx) => {
            const active = idx === activeStepIdx;
            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStepIdx(idx)}
                onMouseEnter={() => setActiveStepIdx(idx)}
                className={`bs-az-step ${active ? "is-active" : ""}`}
              >
                <span className="bs-az-num">{step.num}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </button>
            );
          })}
        </div>

        {/* Autres domaines d'intervention (compatible /admin/domaines) */}
        <div className="bs-domaines-drawer">
          <button
            type="button"
            className={`bs-domaines-toggle ${domainesOpen ? "is-open" : ""}`}
            aria-expanded={domainesOpen}
            onClick={() => setDomainesOpen((v) => !v)}
          >
            <span>Autres domaines d’intervention (Droit commercial, famille &amp; étrangers)</span>
            <Plus size={16} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {domainesOpen && (
              <motion.div
                className="bs-domaines-body"
                initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
              >
                <div className="bs-domaines-inner">
                  <DomainCards />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
