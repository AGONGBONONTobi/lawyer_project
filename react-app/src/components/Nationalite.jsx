import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  FileClock,
  Phone,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import AccordionGallery from "./AccordionGallery";
import { VOIES } from "../lib/nationalite";
import {
  MOTION_EASE as SMOOTH_EASE,
  SPRING_PILL,
  directionSwapProps,
  revealProps,
  useScrollParallax,
} from "../lib/motion";
import {
  CurtainReveal,
  ScrollScaleMonolith,
  TextMaskReveal,
} from "./motion/MotionPrimitives";

const VOIES_GALLERY_ASSETS = [
  {
    shortTab: "Filiation",
    image: "/assets/img/voie-01-filiation.jpg",
    alt: "Un homme âgé et une femme souriants marchent bras dessus bras dessous le long d’un quai bordé d’immeubles haussmanniens.",
  },
  {
    shortTab: "Possession d’état",
    image: "/assets/img/voie-possession-rue-2k.jpg",
    alt: "Un couple de personnes âgées traverse un passage piéton devant une brasserie à terrasse, dans la lumière de fin de journée.",
  },
  {
    shortTab: "Réintégration",
    image: "/assets/img/voie-reintegration-parc-2k.jpg",
    alt: "Des personnes assises sur des chaises au bord d’un grand bassin dans un jardin public, pendant que des familles se promènent sur l’allée.",
  },
  {
    shortTab: "Ascendant",
    image: "/assets/img/voie-04-ascendant.jpg",
    alt: "Un grand-père assis sur une chaise de jardin tient la main d’une petite fille qui rit, sous de grands arbres.",
  },
  {
    shortTab: "Frère ou sœur",
    image: "",
    // Aplat typographique en attendant une vraie photo « frère et sœur adultes ».
    flat: true,
    alt: "",
  },
  {
    shortTab: "Mariage",
    image: "/assets/img/voie-06-mariage.jpg",
    alt: "Un couple sourit et marche bras dessus bras dessous sous une galerie à colonnes.",
  },
  {
    shortTab: "Enfant adopté",
    image: "",
    // Aplat typographique : génération « mère et fils sur un quai » reportée.
    flat: true,
    alt: "",
  },
  {
    shortTab: "Naturalisation",
    image: "/assets/img/u10-facade-balcons.jpg",
    alt: "Façade d’un immeuble haussmannien avec balcons en fer forgé, vue d’en bas.",
  },
];

const SEJOUR_SITUATIONS = [
  {
    num: "01",
    title: "Renouvellement",
    badge: "ANEF · Récépissé",
    detail:
      "Dépôt ANEF ou guichet, rupture de récépissé, retard d’instruction ou mise en demeure préfectorale.",
    notes: [
      { t: "ANEF", d: "la plateforme en ligne de l’administration pour déposer sa demande de titre de séjour." },
      { t: "Récépissé", d: "le document remis en préfecture qui prouve le dépôt de votre demande." },
    ],
    variant: "photo",
    image: "/assets/img/p05-porte-verte-paris.jpg",
    ctaHref: "#contact",
    Icon: FileClock,
  },
  {
    num: "02",
    title: "Vie familiale",
    badge: "Conjoint · Parent · Attaches",
    detail:
      "Carte vie privée et familiale (conjoint de Français, parent d’enfant français, liens personnels).",
    variant: "stone",
    image: "/assets/img/droit-famille-paris-2k.jpg",
    imageAlt: "Mère et enfant dans un salon haussmannien apaisé à Paris",
    ctaHref: "#contact",
    Icon: Users,
  },
  {
    num: "03",
    title: "Salarié & Statut",
    badge: "Étudiant → Salarié · Carte de séjour talent",
    detail:
      "Passage du statut étudiant à salarié, carte de séjour talent, autorisation de travail et contrat.",
    variant: "gallery",
    ctaHref: "#employeurs",
    ctaLabel: "Offre employeurs",
    secondaryHref: "#contact",
    secondaryLabel: "Consulter",
    Icon: Briefcase,
  },
  {
    num: "04",
    title: "Carte de résident",
    badge: "10 ans · Résidence longue",
    detail:
      "Accès à la carte de résident 10 ans, vérification des conditions de séjour régulier et d’intégration. Une première carte exige notamment le niveau B1 de français et l’examen civique (dispense à partir de 65 ans).",
    variant: "forest",
    ctaHref: "#contact",
    Icon: ShieldCheck,
  },
];

// Délais de recours contre l'OQTF — droit en vigueur depuis la loi n° 2024-42 (juillet 2024).
// Sources et points à valider : design/exploration/a-valider-maitre-badirou.md
const OQTF_DELAIS = [
  {
    id: "48h",
    delai: "48H",
    titre: "Placement en rétention",
    sous: "Délai impératif · 48 heures",
    procedure:
      "Recours devant le tribunal administratif dans les 48 heures en cas de placement en rétention.",
    juridiction: "Tribunal administratif compétent",
    action:
      "Photographiez l’arrêté complet (recto/verso et mention d’heure de remise) et appelez le cabinet sans attendre.",
  },
  {
    id: "7j",
    delai: "7 JOURS",
    titre: "Assignation ou détention",
    sous: "Délai de recours · 7 jours",
    procedure:
      "Recours devant le tribunal administratif dans les 7 jours en cas d’assignation à résidence ou de détention ; le jugement intervient en 15 jours.",
    juridiction: "Tribunal administratif compétent · Juge unique",
    action:
      "Transmettez immédiatement l’arrêté, l’enveloppe postale ou avis de passage et vos justificatifs d’attaches.",
  },
  {
    id: "1m",
    delai: "1 MOIS",
    titre: "Cas général",
    sous: "Délai de recours · 1 mois",
    procedure:
      "Recours devant le tribunal administratif dans le mois dans le cas général ; le jugement intervient en 6 mois.",
    juridiction: "Tribunal administratif compétent · Formation collégiale",
    action:
      "Rassemblez récépissés, preuves de résidence, contrat de travail ou liens familiaux pour préparer le mémoire.",
  },
];

function Gloss({ notes }) {
  if (!notes?.length) return null;
  return (
    <ul className="kuem-gloss" aria-label="En clair">
      {notes.map((n) => (
        <li key={n.t}>
          <strong>{n.t}</strong> : {n.d}
        </li>
      ))}
    </ul>
  );
}

export function NationalityPaths({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const [[activeIndex, dir], setActiveState] = useState([0, 1]);
  const activeVoie = VOIES[activeIndex] || VOIES[0];

  function selectVoie(next) {
    setActiveState(([prev]) => [next, next >= prev ? 1 : -1]);
  }

  const galleryItems = VOIES.map((voie, i) => {
    const asset = VOIES_GALLERY_ASSETS[i] || VOIES_GALLERY_ASSETS[0];
    return {
      image: asset.image,
      label: `${String(i + 1).padStart(2, "0")} · ${asset.shortTab} — ${voie.article}`,
      alt: asset.alt,
      flat: asset.flat ? voie.article.replace(" C. civ.", "") : undefined,
      link: `/nationalite#${voie.id}`,
    };
  });

  return (
    <section className="kuem-section" id="nationalite" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-section-head">
          <div>
            <span className="kuem-eyebrow">02 · LES 8 VOIES DU CODE CIVIL</span>
            <TextMaskReveal as="h2" className="kuem-title">
              Trouvez votre porte d’entrée.
            </TextMaskReveal>
          </div>

          <div className="kuem-reforme-pills" id="naturalisation">
            <span className="kuem-pill-badge is-sun">RÉFORME 2026 · NIVEAU B2</span>
            <span className="kuem-pill-badge is-dark">EXAMEN CIVIQUE (DÉCRET)</span>
          </div>
        </div>

        {/* Galerie Accordéon GSAP des 8 Voies (photos réelles 2K & Paris) */}
        <div className="kuem-voies-gallery-wrap">
          <AccordionGallery
            items={galleryItems}
            activeIndex={activeIndex}
            onActiveChange={selectVoie}
            defaultIndex={0}
            accentColor="var(--warm-sun)"
            overlayColor="var(--forest)"
            textColor="var(--ivoire)"
            height={460}
            gap={10}
            radius={24}
            expandRatio={0.48}
            trigger="hover"
            grayscale={true}
            showLabels={true}
            className="kuem-accordion-gallery"
          />
        </div>

        {/* Barre de lecture éditoriale synchronisée sous la galerie */}
        <div className="kuem-voies-reading-bar">
          <div
            className="kuem-voies-quick-pills"
            role="tablist"
            aria-label="Sélectionner l’une des 8 voies d’accès"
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
                  onClick={() => selectVoie(i)}
                  className={`kuem-voie-pill-tab ${isSelected ? "is-selected" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "kuem-voie-chip-highlight"}
                      className="kuem-voie-pill-tab-bg"
                      aria-hidden="true"
                      transition={reduceMotion ? { duration: 0 } : SPRING_PILL}
                    />
                  )}
                  <span className="kuem-voie-pill-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="kuem-voie-pill-label">{asset.shortTab}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeVoie.id}
              className="kuem-reading-grid"
              {...directionSwapProps(reduceMotion, dir)}
            >
              <div className="kuem-reading-copy">
                <div className="kuem-voie-detail-top">
                  <span className="kuem-voie-cap">
                    VOIE {String(activeIndex + 1).padStart(2, "0")} / 08
                  </span>
                  <span className="kuem-voie-article-pill">{activeVoie.article}</span>
                </div>

                <h3 className="kuem-voie-detail-title">{activeVoie.title}</h3>
                <p className="kuem-voie-detail-short">{activeVoie.short}</p>
                <p className="kuem-voie-detail-desc">{activeVoie.text}</p>
              </div>

              <div className="kuem-reading-aside">
                <div className="kuem-reading-actions">
                  <Link to="/diagnostic" className="kuem-cta-pill is-sun">
                    Diagnostic 3 min
                  </Link>
                  <Link
                    to={`/nationalite#${activeVoie.id}`}
                    className="kuem-cta-pill is-dark-pill"
                  >
                    Conditions complètes <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>

                <p className="kuem-source-micro">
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
    </section>
  );
}

const OQTF_PILLS = [
  { id: "48h", short: "Rétention" },
  { id: "7j", short: "Assignation ou détention" },
  { id: "1m", short: "Cas général" },
];

// Glossaire « En clair » fusionné (chaque terme n'apparaît qu'une fois).
const OQTF_GLOSSAIRE = [
  { t: "Recours", d: "vous demandez au juge d’annuler la décision." },
  {
    t: "Effet suspensif",
    d: "tant que le délai de recours court, puis tant que le tribunal saisi n’a pas jugé, la mesure d’éloignement ne peut pas être exécutée.",
  },
  { t: "Tribunal administratif", d: "la juridiction qui examine les recours contre les décisions de l’administration, ici celles de la préfecture." },
  { t: "Juge unique", d: "un seul juge examine votre dossier." },
  { t: "Formation collégiale", d: "plusieurs juges examinent le dossier et décident ensemble." },
  { t: "Arrêté", d: "la décision écrite de la préfecture." },
  { t: "Justificatifs d’attaches", d: "les preuves de vos liens personnels et familiaux en France." },
  { t: "Récépissé", d: "le document remis en préfecture qui prouve le dépôt de votre demande." },
  { t: "Mémoire", d: "le document écrit qui expose vos arguments au juge." },
];

const OQTF_STEPS = [
  "Photographiez l’arrêté complet (recto/verso et mention d’heure de remise).",
  "Repérez la mention qui figure sur l’arrêté.",
  "Appelez le cabinet sans attendre.",
];

export function SejourOQTF({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const [[activeIdx, dir], setActiveState] = useState([0, 1]);
  const [glossOpen, setGlossOpen] = useState(false);
  const tabRefs = useRef([]);

  function selectDelai(next) {
    setActiveState(([prev]) => [next, next >= prev ? 1 : -1]);
  }

  function onKeyDown(idx, event) {
    const last = OQTF_DELAIS.length - 1;
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = idx === last ? 0 : idx + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = idx === 0 ? last : idx - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    selectDelai(next);
    tabRefs.current[next]?.focus();
  }

  const activeCol = OQTF_DELAIS[activeIdx] || OQTF_DELAIS[0];

  return (
    <section className="kuem-section oqtf2" id="sejour-oqtf" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <ScrollScaleMonolith>
          <div className="oqtf2-monolith">
          <img
            src="/assets/img/oqtf-paris-crepuscule-2k.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="oqtf2-bg-photo"
          />
          <div className="oqtf2-scrim" aria-hidden="true" />

          <div className="oqtf2-grid">
            <div className="oqtf2-left">
              <span className="oqtf2-label">01 · URGENCE OQTF</span>
              <TextMaskReveal as="h2" className="oqtf2-title">
                Vous avez reçu une OQTF ?
              </TextMaskReveal>

              <div className="oqtf2-cta-group">
                <a href="tel:0671429695" className="oqtf2-call">
                  <Phone size={18} aria-hidden="true" /> Appeler le 06 71 42 96 95
                </a>
                <a href="#contact" className="oqtf2-textlink">
                  ou prendre rendez-vous
                </a>
              </div>

              <ol className="oqtf2-steps" role="list">
                {OQTF_STEPS.map((step, idx) => (
                  <li key={step} className="oqtf2-step-tile">
                    <span className="oqtf2-step-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="oqtf2-step-copy">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="oqtf2-right">
              <div className="oqtf2-pills" role="tablist" aria-label="Situation de recours">
                {OQTF_DELAIS.map((col, idx) => {
                  const isActive = idx === activeIdx;
                  const pill = OQTF_PILLS[idx];
                  return (
                    <button
                      key={col.id}
                      id={`oqtf-tab-${col.id}`}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`oqtf-panel-${col.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectDelai(idx)}
                      onKeyDown={(e) => onKeyDown(idx, e)}
                      className={`oqtf2-pill ${isActive ? "is-active" : ""}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={reduceMotion ? undefined : "oqtf2-pill-active"}
                          className="oqtf2-pill-active-bg"
                          aria-hidden="true"
                          transition={reduceMotion ? { duration: 0 } : SPRING_PILL}
                        />
                      )}
                      <span className="oqtf2-pill-label">
                        {pill.short} · {col.delai}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="oqtf2-card">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeCol.id}
                    id={`oqtf-panel-${activeCol.id}`}
                    role="tabpanel"
                    aria-labelledby={`oqtf-tab-${activeCol.id}`}
                    tabIndex={0}
                    className="oqtf2-panel"
                    {...directionSwapProps(reduceMotion, dir)}
                  >
                    <p className="oqtf2-big" aria-hidden="true">
                      {activeCol.delai}
                    </p>
                    <h3 className="oqtf2-case">{activeCol.titre}</h3>
                    <p className="oqtf2-text">{activeCol.procedure}</p>
                    <p className="oqtf2-text oqtf2-juridiction">{activeCol.juridiction}</p>
                    {activeCol.id !== "48h" && (
                      <p className="oqtf2-text oqtf2-action">{activeCol.action}</p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="oqtf2-notice">
                <strong>Ces délais sont très courts et dépendent de votre situation :</strong>{" "}
                vérifiez la mention qui figure sur l’arrêté. Régime particulier pour les personnes
                déboutées de l’asile : à vérifier au rendez-vous.
              </p>

              <div className="oqtf2-gloss-wrap">
                <button
                  type="button"
                  aria-expanded={glossOpen}
                  aria-controls="oqtf-glossaire-panel"
                  onClick={() => setGlossOpen((prev) => !prev)}
                  className={`oqtf2-gloss-trigger ${glossOpen ? "is-open" : ""}`}
                >
                  <span>En clair</span>
                  <span className="oqtf2-gloss-orb" aria-hidden="true">
                    <Plus size={16} strokeWidth={2.25} className="oqtf2-gloss-icon" />
                  </span>
                </button>
                <div
                  id="oqtf-glossaire-panel"
                  className={`oqtf2-gloss-panel oqtf2-gloss-grid ${glossOpen ? "is-open" : ""}`}
                  aria-hidden={!glossOpen}
                >
                  <div className="oqtf2-gloss-grid-inner">
                    <div className="oqtf2-gloss-inner">
                      <Gloss notes={OQTF_GLOSSAIRE} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </ScrollScaleMonolith>
      </div>
    </section>
  );
}

export function TitresSejour({ sectionRef }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="kuem-section titres2" id="titres-sejour" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-sejour-block">
          <div className="kuem-sejour-head">
            <span className="kuem-eyebrow">TITRES DE SÉJOUR</span>
            <TextMaskReveal as="h2" className="kuem-title">
              Titres de séjour : 4 situations fréquentes.
            </TextMaskReveal>
            <p className="kuem-sejour-hint">
              Accompagnement complet du dépôt en préfecture jusqu’au recours contentieux.
            </p>
            <a href="#faq-sejour" className="kuem-faq-link">
              Questions fréquentes sur le séjour <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="kuem-sejour-bento-grid">
            {SEJOUR_SITUATIONS.map((sit, idx) => {
              const IconComp = sit.Icon;
              const isPhoto = sit.variant === "photo";
              const isStone = sit.variant === "stone";
              const isGallery = sit.variant === "gallery";
              const isForest = sit.variant === "forest";

              return (
                <motion.article
                  key={sit.num}
                  className={`kuem-sejour-bento-card is-${sit.variant}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.42, delay: idx * 0.07, ease: SMOOTH_EASE }
                  }
                >
                  {isPhoto && (
                    <>
                      <img
                        src={sit.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="kuem-sejour-photo-bg"
                      />
                      <div className="kuem-sejour-photo-scrim" aria-hidden="true" />
                    </>
                  )}

                  <div className="kuem-sejour-card-top">
                    <span className="kuem-sejour-card-num">
                      {sit.num} · {sit.title.toUpperCase()}
                    </span>
                    <span className="kuem-sejour-card-badge">
                      <IconComp size={14} aria-hidden="true" />
                      <span>{sit.badge}</span>
                    </span>
                  </div>

                  {isStone && sit.image && (
                    <div className="kuem-sejour-thumb-wrap">
                      <img
                        src={sit.image}
                        alt={sit.imageAlt || sit.title}
                        loading="lazy"
                        className="kuem-sejour-thumb"
                      />
                    </div>
                  )}

                  <div className="kuem-sejour-card-body">
                    <h3 className="kuem-sejour-card-title">{sit.title}</h3>
                    <p className="kuem-sejour-card-desc">{sit.detail}</p>
                    <Gloss notes={sit.notes} />
                  </div>

                  <div className="kuem-sejour-card-footer">
                    {isGallery ? (
                      <>
                        <a href={sit.secondaryHref} className="kuem-sejour-pill-cta is-dark">
                          {sit.secondaryLabel} <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                        <a href={sit.ctaHref} className="kuem-sejour-link-muted">
                          {sit.ctaLabel} <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      </>
                    ) : (
                      <a
                        href={sit.ctaHref}
                        className={`kuem-sejour-pill-cta ${
                          isForest || isPhoto ? "is-sun" : "is-dark"
                        }`}
                      >
                        Consulter <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Employers({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const photoRef = useRef(null);
  useScrollParallax(photoRef, { distance: 3, disabled: reduceMotion });

  return (
    <section className="kuem-section kuem-employers-section" id="employeurs" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <ScrollScaleMonolith>
          <motion.div
            className="kuem-employers-b2b"
            {...revealProps(reduceMotion)}
          >
            <div className="kuem-employers-copy">
              <span className="kuem-eyebrow kuem-employers-eyebrow">EMPLOYEURS &amp; DRH</span>
              <TextMaskReveal as="h2" className="kuem-employers-title">
                Recrutement d’un diplômé étranger : sécurisez le passage étudiant → salarié.
              </TextMaskReveal>

              <div className="kuem-employers-rates">
                <div className="kuem-emp-rate-card">
                  <strong className="kuem-emp-rate-price">300 € HT</strong>
                  <span className="kuem-emp-rate-label">Audit avant embauche (déduit)</span>
                </div>

                <div className="kuem-emp-rate-card is-sun-rate">
                  <strong className="kuem-emp-rate-price">1 500 € HT</strong>
                  <span className="kuem-emp-rate-label">Forfait changement de statut</span>
                </div>
              </div>

              <div className="kuem-employers-actions">
                <a href="#contact" className="kuem-cta-pill kuem-employers-cta">
                  Planifier un audit RH <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="kuem-employers-media">
              <CurtainReveal className="md-curtain-fill">
                <img
                  ref={photoRef}
                  src="/assets/img/employeurs-rh-paris-2k.jpg"
                  alt="Responsable RH et jeune diplômé lors d’un entretien dans un bureau parisien lumineux"
                  width="1600"
                  height="1067"
                  loading="lazy"
                  className="kuem-employers-photo"
                />
              </CurtainReveal>
            </div>
          </motion.div>
        </ScrollScaleMonolith>
      </div>
    </section>
  );
}
