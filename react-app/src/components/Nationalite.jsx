import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Phone, Plus } from "lucide-react";
import { VOIES } from "../lib/nationalite";
import { MOTION_EASE, SPRING_PILL, swapProps } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";
import { NumberTicker } from "./ui/chic-21st";

const VOIES_GALLERY_ASSETS = [
  {
    shortTab: "Filiation",
    image: "/assets/img/voie-01-filiation.jpg",
    alt: "Un homme âgé et une femme souriants marchent bras dessus bras dessous le long d’un quai parisien.",
  },
  {
    shortTab: "Possession d’état",
    image: "/assets/img/voie-possession-rue-2k.jpg",
    alt: "Un couple traverse une rue parisienne devant une brasserie en fin de journée.",
  },
  {
    shortTab: "Réintégration",
    image: "/assets/img/voie-reintegration-parc-2k.jpg",
    alt: "Des familles se promènent au bord d’un bassin dans un jardin parisien.",
  },
  {
    shortTab: "Ascendant",
    image: "/assets/img/voie-04-ascendant.jpg",
    alt: "Un grand-père tient la main de sa petite-fille dans un jardin arboré.",
  },
  {
    shortTab: "Frère ou sœur",
    image: "/assets/img/chapitre-sejour-cafe-2k.jpg",
    alt: "Un frère et une sœur adultes discutent avec le sourire devant un café parisien au soleil.",
  },
  {
    shortTab: "Mariage",
    image: "/assets/img/voie-06-mariage.jpg",
    alt: "Un couple sourit et marche bras dessus bras dessous sous une galerie à colonnes.",
  },
  {
    shortTab: "Enfant adopté",
    image: "/assets/img/droit-famille-paris-2k.jpg",
    alt: "Une mère tient son enfant dans les bras dans un salon haussmannien lumineux.",
  },
  {
    shortTab: "Naturalisation",
    image: "/assets/img/u10-facade-balcons.jpg",
    alt: "Façade d’un immeuble haussmannien avec balcons en fer forgé.",
  },
];

const SEJOUR_SITUATIONS = [
  {
    num: "01",
    title: "Renouvellement",
    badge: "ANEF · Récépissé",
    detail:
      "Dépôt sur l’ANEF ou en préfecture, rupture de récépissé, retard d’instruction ou mise en demeure préfectorale.",
    notes: [
      { t: "ANEF", d: "la plateforme en ligne de l’administration pour déposer sa demande de titre de séjour." },
      { t: "Récépissé", d: "le document remis en préfecture qui prouve le dépôt de votre demande." },
    ],
    ctaHref: "#contact",
  },
  {
    num: "02",
    title: "Vie familiale",
    badge: "Conjoint · Parent · Attaches",
    detail:
      "Carte vie privée et familiale : conjoint de Français, parent d’enfant français ou liens personnels et familiaux en France.",
    ctaHref: "#contact",
  },
  {
    num: "03",
    title: "Salarié & Statut",
    badge: "Étudiant → Salarié · Passeport Talent",
    detail:
      "Passage du statut étudiant à salarié, carte de séjour talent, autorisation de travail et sécurisation du contrat.",
    ctaHref: "#employeurs",
    ctaLabel: "Voir l’offre employeurs",
    secondaryHref: "#contact",
    secondaryLabel: "Consulter",
  },
  {
    num: "04",
    title: "Carte de résident 10 ans",
    badge: "Résidence longue · B1 & Examen civique",
    detail:
      "Vérification des conditions de séjour régulier et d’intégration. Une première carte exige le niveau B1 de français et l’examen civique (dispense à partir de 65 ans).",
    ctaHref: "#contact",
  },
];

const OQTF_STEPS = [
  "Photographiez l’arrêté complet (recto/verso et mention d’heure de remise).",
  "Repérez le délai de recours indiqué en bas de la décision.",
  "Appelez le cabinet sans attendre pour engager la défense.",
];

const OQTF_DELAIS = [
  {
    id: "48h",
    delai: "48H",
    titre: "Placement en rétention",
    procedure:
      "Recours devant le tribunal administratif dans les 48 heures en cas de placement en centre de rétention.",
    juridiction: "Tribunal administratif compétent",
    action: "Transmettez immédiatement l’arrêté et vos justificatifs d’attaches en France.",
  },
  {
    id: "7j",
    delai: "7 JOURS",
    titre: "Assignation ou détention",
    procedure:
      "Recours devant le tribunal administratif dans les 7 jours ; le juge unique statue dans un délai de 15 jours.",
    juridiction: "Tribunal administratif · Juge unique",
    action: "Envoyez l’arrêté, l’avis de passage postal et vos preuves de résidence.",
  },
  {
    id: "1m",
    delai: "1 MOIS",
    titre: "Cas général",
    procedure:
      "Recours dans le mois suivant la notification dans le cas général ; jugement en formation collégiale sous 6 mois.",
    juridiction: "Tribunal administratif · Formation collégiale",
    action: "Rassemblez récépissés, preuves de résidence, contrat de travail ou liens familiaux.",
  },
];

const OQTF_GLOSSAIRE = [
  { t: "Recours", d: "vous demandez au juge administratif d’annuler la décision." },
  {
    t: "Effet suspensif",
    d: "tant que le délai de recours court, puis tant que le tribunal n’a pas jugé, la mesure d’éloignement ne peut pas être exécutée.",
  },
];

/* ==========================================================================
   1. URGENCE OQTF — STRUCTURE IMK 3 COLONNES COMPARATIVES SUR PLATEAU BLANC
   ========================================================================== */
export function SejourOQTF({ sectionRef }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [glossOpen, setGlossOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="imk-band" id="sejour-oqtf" ref={sectionRef} aria-labelledby="oqtf-title">
      <div className="imk-plate">
        {/* En-tête lumineux + appel immédiat */}
        <div className="imk-oqtf-head">
          <div>
            <span className="imk-eyebrow">URGENCE OQTF · LOI 2024-42</span>
            <TextMaskReveal as="h2" className="imk-h2" id="oqtf-title">
              Vous avez reçu une OQTF ?
            </TextMaskReveal>
          </div>
          <div className="imk-oqtf-actions">
            <a href="tel:0671429695" className="imk-btn-ink">
              <Phone size={15} aria-hidden="true" /> Appeler le 06 71 42 96 95
            </a>
            <a href="#contact" className="imk-underline-link">
              ou prendre rendez-vous
            </a>
          </div>
        </div>

        {/* 3 colonnes comparatives côte à côte (48H | 7 JOURS | 1 MOIS) */}
        <div className="imk-oqtf-cols" role="tablist" aria-label="Délais de recours OQTF">
          {OQTF_DELAIS.map((col, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`imk-oqtf-col ${isActive ? "is-active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="imk-oqtf-top-bar"
                    className="imk-oqtf-top-bar"
                    transition={SPRING_PILL}
                    aria-hidden="true"
                  />
                )}
                <span className="imk-oqtf-big">{col.delai}</span>
                <strong className="imk-oqtf-case">{col.titre}</strong>
                <p className="imk-oqtf-desc">{col.procedure}</p>
                <span className="imk-oqtf-jur">{col.juridiction}</span>
              </button>
            );
          })}
        </div>

        {/* Bande basse : 3 réflexes immédiats + En clair */}
        <div className="imk-oqtf-bottom">
          <ol className="imk-oqtf-steps">
            {OQTF_STEPS.map((step, idx) => (
              <li key={step}>
                <span className="imk-mono-num">{String(idx + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="imk-oqtf-meta">
            <p className="imk-oqtf-note">
              <strong>Vérifiez la mention sur l’arrêté :</strong> les délais dépendent de votre
              situation. Régime particulier pour les personnes déboutées de l’asile, à vérifier au
              rendez-vous.
            </p>
            <button
              type="button"
              className={`imk-gloss-btn ${glossOpen ? "is-open" : ""}`}
              aria-expanded={glossOpen}
              onClick={() => setGlossOpen((v) => !v)}
            >
              <span>En clair (Recours &amp; Effet suspensif)</span>
              <Plus size={15} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {glossOpen && (
                <motion.ul
                  className="imk-gloss-list"
                  initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: MOTION_EASE }}
                >
                  {OQTF_GLOSSAIRE.map((g) => (
                    <li key={g.t}>
                      <strong>{g.t}</strong> : {g.d}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   2. TITRES DE SÉJOUR — LISTE FLÉCHÉE ÉDITORIALE IMK.CA (imk-scroll-3.png)
   ========================================================================== */
export function TitresSejour({ sectionRef }) {
  const [openIdx, setOpenIdx] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="imk-band" id="titres-sejour" ref={sectionRef} aria-labelledby="titres-title">
      <div className="imk-shell imk-arrow-layout">
        <div className="imk-arrow-aside">
          <span className="imk-eyebrow">TITRES DE SÉJOUR</span>
          <TextMaskReveal as="h2" className="imk-h2-sm" id="titres-title">
            Quatre situations fréquentes en préfecture.
          </TextMaskReveal>
          <p className="imk-aside-copy">
            Du dépôt sur l’ANEF jusqu’au recours contentieux en cas de silence ou de refus.
          </p>
          <a href="#faq-sejour" className="imk-underline-link">
            Questions fréquentes sur le séjour
          </a>
        </div>

        <div className="imk-arrow-list">
          {SEJOUR_SITUATIONS.map((sit, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={sit.num} className={`imk-arrow-item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="imk-arrow-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <ArrowRight size={17} className="imk-arrow-icon" aria-hidden="true" />
                  <span className="imk-arrow-title">{sit.title}</span>
                  <span className="imk-arrow-badge">{sit.badge}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="imk-arrow-panel"
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={
                        reduceMotion ? { duration: 0 } : { duration: 0.26, ease: MOTION_EASE }
                      }
                    >
                      <div className="imk-arrow-panel-inner">
                        <p>{sit.detail}</p>
                        {sit.notes && (
                          <ul className="imk-gloss-inline">
                            {sit.notes.map((n) => (
                              <li key={n.t}>
                                <strong>{n.t}</strong> : {n.d}
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="imk-arrow-links">
                          {sit.secondaryHref ? (
                            <>
                              <a href={sit.secondaryHref} className="imk-underline-link">
                                {sit.secondaryLabel}
                              </a>
                              <a href={sit.ctaHref} className="imk-muted-link">
                                {sit.ctaLabel} <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                            </>
                          ) : (
                            <a href={sit.ctaHref} className="imk-underline-link">
                              Prendre rendez-vous
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   3. LES 8 VOIES DU CODE CIVIL — INDEX FLÉCHÉ IMK + PLANCHE PHOTO 2K
   ========================================================================== */
export function NationalityPaths({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVoie = VOIES[activeIndex] || VOIES[0];
  const activeAsset = VOIES_GALLERY_ASSETS[activeIndex] || VOIES_GALLERY_ASSETS[0];

  return (
    <section className="imk-band" id="nationalite" ref={sectionRef} aria-labelledby="voies-title">
      <div className="imk-plate">
        <div className="imk-section-top">
          <div>
            <span className="imk-eyebrow">NATIONALITÉ FRANÇAISE · CODE CIVIL</span>
            <TextMaskReveal as="h2" className="imk-h2" id="voies-title">
              Les 8 voies d’accès à la nationalité.
            </TextMaskReveal>
          </div>
          <div className="imk-reforme-tags" id="naturalisation">
            <span>Réforme 2026 · Niveau B2</span>
            <span>Examen civique</span>
          </div>
        </div>

        <div className="imk-voies-grid">
          <div
            className="imk-voies-list"
            role="tablist"
            aria-label="Choisir l’une des 8 voies du Code civil"
          >
            {VOIES.map((voie, i) => {
              const isSelected = i === activeIndex;
              const asset = VOIES_GALLERY_ASSETS[i] || VOIES_GALLERY_ASSETS[0];
              return (
                <button
                  key={voie.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(i)}
                  className={`imk-voie-btn ${isSelected ? "is-selected" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="imk-voie-rail"
                      className="imk-voie-rail"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                    />
                  )}
                  <ArrowRight size={15} className="imk-voie-arrow" aria-hidden="true" />
                  <span className="imk-voie-label">{asset.shortTab}</span>
                  <span className="imk-voie-art">{voie.article.replace(" C. civ.", "")}</span>
                </button>
              );
            })}
          </div>

          <div className="imk-voie-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVoie.id}
                className="imk-voie-card"
                {...swapProps(reduceMotion)}
              >
                {activeAsset.image && (
                  <figure className="imk-voie-figure">
                    <img
                      src={activeAsset.image}
                      alt={activeAsset.alt}
                      width="1200"
                      height="750"
                      loading="lazy"
                    />
                  </figure>
                )}

                <div className="imk-voie-body">
                  <div className="imk-voie-meta">
                    <span>VOIE {String(activeIndex + 1).padStart(2, "0")} / 08</span>
                    <span>{activeVoie.article}</span>
                  </div>
                  <h3>{activeVoie.title}</h3>
                  <p className="imk-voie-short">{activeVoie.short}</p>
                  <p className="imk-voie-text">{activeVoie.text}</p>

                  <div className="imk-voie-actions">
                    <Link to="/diagnostic" className="imk-btn-ink">
                      Diagnostic gratuit (3 min)
                    </Link>
                    <Link to={`/nationalite#${activeVoie.id}`} className="imk-underline-link">
                      Conditions complètes <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="imk-sources">
                    Sources officielles 2026 :{" "}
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   4. EMPLOYEURS & DRH — SPLIT ÉDITORIAL 50/50 IMK.CA (imk-scroll-4.png)
   ========================================================================== */
export function Employers({ sectionRef }) {
  return (
    <section className="imk-band" id="employeurs" ref={sectionRef} aria-labelledby="emp-title">
      <div className="imk-shell imk-emp-split">
        <figure className="imk-emp-photo">
          <img
            src="/assets/img/employeurs-rh-paris-2k.jpg"
            alt="Responsable RH et jeune diplômé lors d’un entretien dans un bureau parisien lumineux"
            width="1600"
            height="1067"
            loading="lazy"
          />
        </figure>

        <div className="imk-emp-copy">
          <span className="imk-eyebrow">EMPLOYEURS &amp; DRH</span>
          <TextMaskReveal as="h2" className="imk-h2-sm" id="emp-title">
            Recrutement d’un diplômé étranger : sécurisez le changement de statut.
          </TextMaskReveal>
          <p className="imk-aside-copy">
            Vérification d’éligibilité avant promesse d’embauche, autorisation de travail et suivi
            du dossier étudiant vers salarié ou passeport talent.
          </p>

          <dl className="imk-emp-ledger">
            <div>
              <dt>Audit avant embauche (déduit du forfait)</dt>
              <dd>
                <NumberTicker value={300} /> € HT
              </dd>
            </div>
            <div>
              <dt>Forfait changement de statut</dt>
              <dd>
                <NumberTicker value={1500} /> € HT
              </dd>
            </div>
          </dl>

          <a href="#contact" className="imk-underline-link">
            Planifier un audit RH
          </a>
        </div>
      </div>
    </section>
  );
}
