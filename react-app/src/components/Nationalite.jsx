import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  FileClock,
  Gavel,
  Phone,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import AccordionGallery from "./AccordionGallery";
import { VOIES } from "../lib/nationalite";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const VOIES_GALLERY_ASSETS = [
  {
    shortTab: "Filiation",
    image: "/assets/img/voie-01-filiation.jpg",
    alt: "Filiation française et histoire familiale à Paris — Filiation (Art. 18 C. civ.)",
  },
  {
    shortTab: "Possession d’état",
    image: "/assets/img/voies-jardin-tuileries-2k.jpg",
    alt: "Promeneurs au Jardin des Tuileries — Possession d’état de Français (Art. 21-13 C. civ.)",
  },
  {
    shortTab: "Réintégration",
    image: "/assets/img/honoraires-parc-paris-2k.jpg",
    alt: "Familles et amis dans un parc parisien — Réintégration dans la nationalité française (Art. 24-1 · 24-2 C. civ.)",
  },
  {
    shortTab: "Ascendant",
    image: "/assets/img/voie-04-ascendant.jpg",
    alt: "Ascendant de Français résidant à Paris — Ascendant de Français (Art. 21-13-1 C. civ.)",
  },
  {
    shortTab: "Frère ou sœur",
    image: "/assets/img/p18-brasserie-arbres.jpg",
    alt: "Brasserie parisienne arborée — Frère ou sœur de Français (Art. 21-13-2 C. civ.)",
  },
  {
    shortTab: "Mariage",
    image: "/assets/img/voie-06-mariage.jpg",
    alt: "Couple marié à Paris — Conjoint de Français (Art. 21-2 C. civ.)",
  },
  {
    shortTab: "Enfant adopté",
    image: "/assets/img/paris-quais-seine.jpg",
    alt: "Quais de la Seine à Paris — Enfant adopté ou recueilli (Art. 21-12 C. civ.)",
  },
  {
    shortTab: "Naturalisation",
    image: "/assets/img/u10-facade-balcons.jpg",
    alt: "Façade haussmannienne parisienne — Naturalisation par décret (Art. 21-15 C. civ.)",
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
    badge: "Étudiant → Salarié · Passeport Talent",
    detail:
      "Passage du statut étudiant à salarié, Passeport Talent, autorisation de travail et contrat.",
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
      "Accès à la carte de résident 10 ans, vérification des conditions de séjour régulier et d’intégration.",
    variant: "forest",
    ctaHref: "#contact",
    Icon: ShieldCheck,
  },
];

const OQTF_DELAIS = [
  {
    id: "48h",
    delai: "48H",
    titre: "OQTF sans délai / assignation",
    sous: "Délai impératif · 48 heures",
    procedure:
      "Requête en annulation à effet suspensif jugée en urgence par un magistrat désigné dès la notification en main propre, en retenue ou au centre de rétention.",
    juridiction:
      "Tribunal administratif territorialement compétent · Juge unique statuant en urgence",
    action:
      "Photographiez l’arrêté complet (recto/verso et mention d’heure de remise) et appelez le cabinet sans attendre.",
    procedureNotes: [
      { t: "Requête en annulation", d: "vous demandez au juge d’annuler la décision." },
      { t: "Effet suspensif", d: "tant que le juge n’a pas statué, vous ne pouvez pas être éloigné." },
      { t: "Statuer", d: "rendre sa décision." },
      { t: "Magistrat désigné", d: "un juge du tribunal administratif chargé de ces dossiers urgents." },
    ],
    juridictionNotes: [
      { t: "Tribunal administratif", d: "la juridiction qui examine les recours contre les décisions de l’administration, ici celles de la préfecture." },
      { t: "Juge unique", d: "un seul juge examine votre dossier." },
    ],
    actionNotes: [{ t: "Arrêté", d: "la décision écrite de la préfecture." }],
  },
  {
    id: "15j",
    delai: "15 JOURS",
    titre: "Recours procédure accélérée",
    sous: "Délai contentieux · 15 jours",
    procedure:
      "Recours contentieux en procédure accélérée contre l’OQTF (avec ou sans délai de départ volontaire selon le motif préfectoral).",
    juridiction:
      "Tribunal administratif compétent · Formation à juge unique (audiencement rapide)",
    action:
      "Transmettez immédiatement l’arrêté, l’enveloppe postale ou avis de passage et vos justificatifs d’attaches.",
    procedureNotes: [
      { t: "Recours contentieux", d: "vous contestez la décision devant un juge." },
      { t: "Procédure accélérée", d: "le dossier est jugé selon une procédure plus rapide que la procédure ordinaire." },
      { t: "Délai de départ volontaire", d: "le délai laissé pour quitter le territoire de vous-même." },
    ],
    juridictionNotes: [
      { t: "Juge unique", d: "un seul juge examine votre dossier." },
      { t: "Audiencement rapide", d: "la date de l’audience est fixée rapidement." },
    ],
    actionNotes: [
      { t: "Arrêté", d: "la décision écrite de la préfecture." },
      { t: "Justificatifs d’attaches", d: "les preuves de vos liens personnels et familiaux en France." },
    ],
  },
  {
    id: "30j",
    delai: "30 JOURS",
    titre: "Tribunal administratif",
    sous: "Délai de droit commun · 30 jours",
    procedure:
      "Requête au fond visant l’annulation du refus de titre de séjour et de l’obligation de quitter le territoire, étayée par vos pièces.",
    juridiction:
      "Tribunal administratif compétent · Formation collégiale (instruction écrite puis audience)",
    action:
      "Rassemblez récépissés, preuves de résidence, contrat de travail ou liens familiaux pour préparer le mémoire.",
    procedureNotes: [
      { t: "Requête au fond", d: "le juge examine le fond du dossier, pas seulement l’urgence." },
      { t: "Annulation", d: "vous demandez au juge d’annuler la décision." },
    ],
    juridictionNotes: [
      { t: "Formation collégiale", d: "plusieurs juges examinent le dossier et décident ensemble." },
      { t: "Instruction écrite", d: "les parties échangent des documents écrits avant l’audience." },
    ],
    actionNotes: [
      { t: "Récépissé", d: "le document remis en préfecture qui prouve le dépôt de votre demande." },
      { t: "Mémoire", d: "le document écrit qui expose vos arguments au juge." },
    ],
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
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVoie = VOIES[activeIndex] || VOIES[0];

  const galleryItems = VOIES.map((voie, i) => {
    const asset = VOIES_GALLERY_ASSETS[i] || VOIES_GALLERY_ASSETS[0];
    return {
      image: asset.image,
      label: `${String(i + 1).padStart(2, "0")} · ${asset.shortTab} — ${voie.article}`,
      alt: asset.alt,
      link: `/nationalite#${voie.id}`,
    };
  });

  return (
    <section className="kuem-section" id="nationalite" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-section-head">
          <div>
            <span className="kuem-eyebrow">02 · LES 8 VOIES DU CODE CIVIL</span>
            <h2 className="kuem-title">Trouvez votre porte d’entrée.</h2>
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
            onActiveChange={setActiveIndex}
            defaultIndex={0}
            accentColor="#F4E676"
            overlayColor="#1B312A"
            textColor="#FAF8F4"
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
                  onClick={() => setActiveIndex(i)}
                  className={`kuem-voie-pill-tab ${isSelected ? "is-selected" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "kuem-voie-chip-highlight"}
                      className="kuem-voie-pill-tab-bg"
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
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
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: SMOOTH_EASE }}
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

export function SejourOQTF({ sectionRef }) {
  const [activeDelaiIdx, setActiveDelaiIdx] = useState(0);
  const blockRef = useRef(null);
  const tabRefs = useRef([]);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ["start end", "center center"],
  });

  const blockScale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const activeDelai = OQTF_DELAIS[activeDelaiIdx] || OQTF_DELAIS[0];

  function handleDelaiKeyDown(idx, event) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = (idx + 1) % OQTF_DELAIS.length;
      setActiveDelaiIdx(next);
      tabRefs.current[next]?.focus();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const prev = (idx - 1 + OQTF_DELAIS.length) % OQTF_DELAIS.length;
      setActiveDelaiIdx(prev);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <section className="kuem-section" id="sejour-oqtf" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <motion.div
          ref={blockRef}
          className="kuem-oqtf-monolith"
          style={reduceMotion ? undefined : { scale: blockScale }}
        >
          {/* Photographie cinématographique assombrie teintée vert forêt profond #1B312A */}
          <img
            src="/assets/img/oqtf-paris-crepuscule-2k.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="kuem-oqtf-bg-photo"
          />
          <div className="kuem-oqtf-scrim" aria-hidden="true" />

          <div className="kuem-oqtf-top">
            <span className="kuem-oqtf-eyebrow">01 · URGENCE OQTF &amp; SÉJOUR</span>
            <span className="kuem-oqtf-eyebrow">COMPTE À REBOURS DÈS NOTIFICATION</span>
          </div>

          <h2 className="kuem-oqtf-title">
            Un recours OQTF se joue à l’heure près.
          </h2>

          {/* 3 délais interactifs avec indicateur Spring layoutId */}
          <div
            className="kuem-oqtf-delais"
            role="tablist"
            aria-label="Délais légaux OQTF"
          >
            {OQTF_DELAIS.map((col, idx) => {
              const isActive = idx === activeDelaiIdx;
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
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveDelaiIdx(idx)}
                  onKeyDown={(e) => handleDelaiKeyDown(idx, e)}
                  className={`kuem-oqtf-card ${isActive ? "is-active" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "kuem-oqtf-active-ring"}
                      className="kuem-oqtf-active-bg"
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                    />
                  )}
                  <span className="kuem-oqtf-num">{col.delai}</span>
                  <strong className="kuem-oqtf-card-title">{col.titre}</strong>
                  <span className="kuem-oqtf-card-sub">{col.sous}</span>
                </button>
              );
            })}
          </div>

          {/* Panneau détaillé animé (AnimatePresence) : Procédure, Juridiction, Action immédiate */}
          <div
            className="kuem-oqtf-panel-wrap"
            role="tabpanel"
            aria-labelledby={`oqtf-tab-${activeDelai.id}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDelai.id}
                className="kuem-oqtf-detail-panel"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={
                  reduceMotion ? { duration: 0 } : { duration: 0.24, ease: SMOOTH_EASE }
                }
              >
                <div className="kuem-oqtf-detail-grid">
                  <div className="kuem-oqtf-detail-col">
                    <span className="kuem-oqtf-detail-label">
                      <Scale size={14} aria-hidden="true" /> Procédure
                    </span>
                    <p>{activeDelai.procedure}</p>
                    <Gloss notes={activeDelai.procedureNotes} />
                  </div>
                  <div className="kuem-oqtf-detail-col">
                    <span className="kuem-oqtf-detail-label">
                      <Gavel size={14} aria-hidden="true" /> Juridiction
                    </span>
                    <p>{activeDelai.juridiction}</p>
                    <Gloss notes={activeDelai.juridictionNotes} />
                  </div>
                  <div className="kuem-oqtf-detail-col is-urgent">
                    <span className="kuem-oqtf-detail-label">
                      <ShieldAlert size={14} aria-hidden="true" /> Action immédiate
                    </span>
                    <p>{activeDelai.action}</p>
                    <Gloss notes={activeDelai.actionNotes} />
                  </div>
                </div>

                <div className="kuem-oqtf-call-row">
                  <a href="tel:0671429695" className="kuem-cta-pill is-sun">
                    <Phone size={16} aria-hidden="true" /> Appeler directement · 06 71 42 96 95
                  </a>
                  <a href="#contact" className="kuem-cta-pill is-forest-ghost">
                    Transmettre ma décision <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Zone 1 : Bento Photo-Éditorial Asymétrique 12 colonnes (7+5 puis 5+7) */}
        <div className="kuem-sejour-block">
          <div className="kuem-sejour-head">
            <span className="kuem-eyebrow">TITRES DE SÉJOUR · 4 SITUATIONS FRÉQUENTES</span>
            <p className="kuem-sejour-hint">
              Accompagnement complet du dépôt en préfecture jusqu’au recours contentieux.
            </p>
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
  const reduceMotion = useReducedMotion();

  return (
    <section className="kuem-section kuem-employers-section" id="employeurs" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <motion.div
          className="kuem-employers-b2b"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.48, ease: SMOOTH_EASE }
          }
        >
          <div className="kuem-employers-copy">
            <span className="kuem-eyebrow kuem-employers-eyebrow">EMPLOYEURS &amp; DRH</span>
            <h2 className="kuem-employers-title">
              Recrutement d’un diplômé étranger : sécurisez le passage étudiant → salarié.
            </h2>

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
            <img
              src="/assets/img/employeurs-rh-paris-2k.jpg"
              alt="Responsable RH et jeune diplômé lors d’un entretien dans un bureau parisien lumineux"
              loading="lazy"
              className="kuem-employers-photo"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
