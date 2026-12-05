import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Phone, Plus } from "lucide-react";
import { VOIES } from "../lib/nationalite";
import { MOTION_EASE, SPRING_PILL } from "../lib/motion";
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
  },
  {
    id: "7j",
    delai: "7 JOURS",
    titre: "Assignation ou détention",
    procedure:
      "Recours devant le tribunal administratif dans les 7 jours ; le juge unique statue dans un délai de 15 jours.",
    juridiction: "Tribunal administratif · Juge unique",
  },
  {
    id: "1m",
    delai: "1 MOIS",
    titre: "Cas général",
    procedure:
      "Recours dans le mois suivant la notification dans le cas général ; jugement en formation collégiale sous 6 mois.",
    juridiction: "Tribunal administratif · Formation collégiale",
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
   1. URGENCE OQTF — INTERLUDE ARCHITECTURAL OBSIDIENNE & BRONZE CHAMPAGNE
   Un seul temps de contraste profond sur la page pour marquer l’urgence et la gravité.
   ========================================================================== */
export function SejourOQTF({ sectionRef }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [glossOpen, setGlossOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      className="arch-section arch-oqtf-interlude"
      id="sejour-oqtf"
      ref={sectionRef}
      aria-labelledby="oqtf-title"
    >
      <div className="arch-shell">
        <div className="arch-oqtf-top">
          <div>
            <span className="arch-eyebrow is-bronze">URGENCE OQTF · LOI 2024-42</span>
            <TextMaskReveal as="h2" className="arch-h2 is-light" id="oqtf-title">
              Vous avez reçu une OQTF ?
            </TextMaskReveal>
          </div>
          <div className="arch-oqtf-actions">
            <a href="tel:0671429695" className="arch-btn-light">
              <Phone size={15} aria-hidden="true" /> Appeler le 06 71 42 96 95
            </a>
            <a href="#contact" className="arch-link-light">
              ou prendre rendez-vous
            </a>
          </div>
        </div>

        {/* Règle chronométrique 3 colonnes par filets fins */}
        <div className="arch-oqtf-ruler" role="tablist" aria-label="Délais de recours OQTF">
          {OQTF_DELAIS.map((col, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`arch-oqtf-col ${isActive ? "is-active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="arch-oqtf-bar"
                    className="arch-oqtf-bar"
                    transition={SPRING_PILL}
                    aria-hidden="true"
                  />
                )}
                <span className="arch-oqtf-big">{col.delai}</span>
                <strong className="arch-oqtf-case">{col.titre}</strong>
                <p className="arch-oqtf-desc">{col.procedure}</p>
                <span className="arch-oqtf-jur">{col.juridiction}</span>
              </button>
            );
          })}
        </div>

        <div className="arch-oqtf-foot">
          <ol className="arch-oqtf-steps">
            {OQTF_STEPS.map((step, idx) => (
              <li key={step}>
                <span className="arch-idx-num is-bronze">{String(idx + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="arch-oqtf-meta">
            <p className="arch-oqtf-note">
              <strong>Vérifiez la mention sur l’arrêté :</strong> les délais dépendent de votre
              situation. Régime particulier pour les personnes déboutées de l’asile, à vérifier au
              rendez-vous.
            </p>
            <button
              type="button"
              className={`arch-gloss-btn ${glossOpen ? "is-open" : ""}`}
              aria-expanded={glossOpen}
              onClick={() => setGlossOpen((v) => !v)}
            >
              <span>En clair (Recours &amp; Effet suspensif)</span>
              <Plus size={14} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {glossOpen && (
                <motion.ul
                  className="arch-gloss-list"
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
   2. TITRES DE SÉJOUR — INDEX TYPOGRAPHIQUE XXL PAR FILETS (ZÉRO BOÎTES)
   ========================================================================== */
export function TitresSejour({ sectionRef }) {
  const [openIdx, setOpenIdx] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      className="arch-section arch-titres"
      id="titres-sejour"
      ref={sectionRef}
      aria-labelledby="titres-title"
    >
      <div className="arch-shell">
        <div className="arch-section-head">
          <div>
            <span className="arch-eyebrow">TITRES DE SÉJOUR</span>
            <TextMaskReveal as="h2" className="arch-h2" id="titres-title">
              Quatre situations fréquentes en préfecture.
            </TextMaskReveal>
          </div>
          <div className="arch-head-aside">
            <p>Du dépôt sur l’ANEF jusqu’au recours contentieux en cas de silence ou de refus.</p>
            <a href="#faq-sejour" className="arch-link-quiet">
              Questions fréquentes sur le séjour
            </a>
          </div>
        </div>

        <div className="arch-index-list">
          {SEJOUR_SITUATIONS.map((sit, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={sit.num} className={`arch-index-row ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="arch-index-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span className="arch-idx-num">{sit.num}</span>
                  <span className="arch-index-title">{sit.title}</span>
                  <span className="arch-index-badge">{sit.badge}</span>
                  <ArrowRight size={18} className="arch-index-arrow" aria-hidden="true" />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="arch-index-panel"
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={
                        reduceMotion ? { duration: 0 } : { duration: 0.28, ease: MOTION_EASE }
                      }
                    >
                      <div className="arch-index-panel-inner">
                        <p>{sit.detail}</p>
                        {sit.notes && (
                          <ul className="arch-gloss-inline">
                            {sit.notes.map((n) => (
                              <li key={n.t}>
                                <strong>{n.t}</strong> : {n.d}
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="arch-index-links">
                          {sit.secondaryHref ? (
                            <>
                              <a href={sit.secondaryHref} className="arch-link-quiet">
                                {sit.secondaryLabel}
                              </a>
                              <a href={sit.ctaHref} className="arch-muted-link">
                                {sit.ctaLabel} <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                            </>
                          ) : (
                            <a href={sit.ctaHref} className="arch-link-quiet">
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
   3. LES 8 VOIES DU CODE CIVIL — GALERIE MUSÉALE SPLIT PLEIN CADRE
   Index typographique silencieux à gauche + Planche photographique 2K cinématique à droite.
   ========================================================================== */
export function NationalityPaths({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVoie = VOIES[activeIndex] || VOIES[0];
  const activeAsset = VOIES_GALLERY_ASSETS[activeIndex] || VOIES_GALLERY_ASSETS[0];

  return (
    <section
      className="arch-section arch-voies"
      id="nationalite"
      ref={sectionRef}
      aria-labelledby="voies-title"
    >
      <div className="arch-shell">
        <div className="arch-section-head">
          <div>
            <span className="arch-eyebrow">NATIONALITÉ FRANÇAISE · CODE CIVIL</span>
            <TextMaskReveal as="h2" className="arch-h2" id="voies-title">
              Les 8 voies d’accès à la nationalité.
            </TextMaskReveal>
          </div>
          <div className="arch-reforme-pills" id="naturalisation">
            <span>Réforme 2026 · Niveau B2</span>
            <span>Examen civique</span>
          </div>
        </div>

        <div className="arch-museum-grid">
          {/* Index éditorial des 8 voies */}
          <div
            className="arch-museum-index"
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
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`arch-museum-tab ${isSelected ? "is-selected" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="arch-voie-indicator"
                      className="arch-museum-indicator"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                    />
                  )}
                  <span className="arch-idx-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="arch-museum-tab-title">{asset.shortTab}</span>
                  <span className="arch-museum-tab-art">{voie.article.replace(" C. civ.", "")}</span>
                </button>
              );
            })}
          </div>

          {/* Planche photographique 2K + cartouche juridique épuré */}
          <div className="arch-museum-stage">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeVoie.id}
                className="arch-museum-plate"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.36, ease: MOTION_EASE }}
              >
                <figure className="arch-museum-photo">
                  <motion.img
                    key={activeAsset.image}
                    src={activeAsset.image}
                    alt={activeAsset.alt}
                    width="1200"
                    height="800"
                    loading="lazy"
                    initial={reduceMotion ? false : { scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.85, ease: MOTION_EASE }}
                  />
                </figure>

                <div className="arch-museum-body">
                  <div className="arch-museum-meta">
                    <span>VOIE {String(activeIndex + 1).padStart(2, "0")} / 08</span>
                    <span>{activeVoie.article}</span>
                  </div>
                  <h3>{activeVoie.title}</h3>
                  <p className="arch-museum-short">{activeVoie.short}</p>
                  <p className="arch-museum-text">{activeVoie.text}</p>

                  <div className="arch-museum-actions">
                    <Link to="/diagnostic" className="arch-btn-ink">
                      Diagnostic gratuit (3 min)
                    </Link>
                    <Link to={`/nationalite#${activeVoie.id}`} className="arch-link-quiet">
                      Conditions complètes <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="arch-sources">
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
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   4. EMPLOYEURS & DRH — DIPTYQUE ARCHITECTURAL 50/50
   ========================================================================== */
export function Employers({ sectionRef }) {
  return (
    <section
      className="arch-section arch-emp"
      id="employeurs"
      ref={sectionRef}
      aria-labelledby="emp-title"
    >
      <div className="arch-shell arch-emp-grid">
        <figure className="arch-emp-photo">
          <img
            src="/assets/img/employeurs-rh-paris-2k.jpg"
            alt="Responsable RH et jeune diplômé lors d’un entretien dans un bureau parisien lumineux"
            width="1600"
            height="1067"
            loading="lazy"
          />
        </figure>

        <div className="arch-emp-copy">
          <span className="arch-eyebrow">EMPLOYEURS &amp; DRH</span>
          <TextMaskReveal as="h2" className="arch-h2-sm" id="emp-title">
            Recrutement d’un diplômé étranger : sécurisez le changement de statut.
          </TextMaskReveal>
          <p className="arch-emp-lead">
            Vérification d’éligibilité avant promesse d’embauche, autorisation de travail et suivi
            du dossier étudiant vers salarié ou passeport talent.
          </p>

          <dl className="arch-emp-ledger">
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

          <a href="#contact" className="arch-link-quiet">
            Planifier un audit RH <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
