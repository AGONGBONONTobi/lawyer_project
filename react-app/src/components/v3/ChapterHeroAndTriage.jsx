import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Phone, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, SPRING_PILL } from "../../lib/motion";
import { TextMaskReveal } from "../motion/MotionPrimitives";
import { NumberTicker } from "../ui/chic-21st";

const TRIAGE_MODES = [
  { id: "oqtf", num: "01", label: "Urgence OQTF", sub: "Délais 48h · 7 jours · 1 mois" },
  { id: "sejour", num: "02", label: "Titres de séjour", sub: "ANEF · Vie familiale · Salarié" },
  { id: "employeurs", num: "03", label: "Employeurs & DRH", sub: "Audit 300 € · Forfait 1 500 € HT" },
];

const OQTF_DELAIS = [
  {
    delai: "48H",
    titre: "Placement en rétention",
    procedure: "Recours devant le tribunal administratif dans les 48 heures en cas de placement en centre de rétention.",
    juridiction: "Tribunal administratif compétent",
  },
  {
    delai: "7 JOURS",
    titre: "Assignation ou détention",
    procedure: "Recours devant le tribunal administratif dans les 7 jours ; le juge unique statue dans un délai de 15 jours.",
    juridiction: "Tribunal administratif · Juge unique",
  },
  {
    delai: "1 MOIS",
    titre: "Cas général",
    procedure: "Recours dans le mois suivant la notification dans le cas général ; jugement en formation collégiale sous 6 mois.",
    juridiction: "Tribunal administratif · Formation collégiale",
  },
];

const SEJOUR_CARDS = [
  {
    num: "01",
    title: "Renouvellement & ANEF",
    badge: "Récépissé · Retards",
    detail: "Dépôt sur l’ANEF ou en préfecture, rupture de récépissé, retard d’instruction ou mise en demeure préfectorale.",
  },
  {
    num: "02",
    title: "Vie privée et familiale",
    badge: "Conjoint · Parent · Attaches",
    detail: "Conjoint de Français, parent d’enfant français ou liens personnels et familiaux durables en France.",
  },
  {
    num: "03",
    title: "Salarié & Passeport Talent",
    badge: "Changement de statut",
    detail: "Passage du statut étudiant à salarié, autorisation de travail, carte de séjour talent et sécurisation du contrat.",
  },
  {
    num: "04",
    title: "Carte de résident 10 ans",
    badge: "B1 & Examen civique",
    detail: "Vérification des conditions de séjour régulier et d’intégration (niveau B1 + examen civique, dispense dès 65 ans).",
  },
];

/**
 * Chapitre I (Hero Monolithe Centré sur la sculpture Three.js) +
 * Chapitre II (Console Unifiée « Votre Situation Aujourd’hui » : OQTF / Séjour / Employeurs).
 */
export default function ChapterHeroAndTriage({ heroRef, triageRef }) {
  const [mode, setMode] = useState("oqtf");
  const [glossOpen, setGlossOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  const goToMode = (nextMode) => {
    setMode(nextMode);
    document.querySelector("#situation")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      {/* ====================================================================
          CHAPITRE I — HERO MONOLITHE CENTRÉ SUR L'ATMOSPHÈRE THREE.JS
         ==================================================================== */}
      <section className="bs-hero" id="accueil" ref={heroRef} aria-label="Accueil">
        <div className="bs-hero-top-meta">
          <span>CHAPITRE I · DROIT DES ÉTRANGERS &amp; NATIONALITÉ FRANÇAISE</span>
          <span>2 RUE MARIOTTE, 75017 PARIS</span>
        </div>

        <div className="bs-hero-center">
          <TextMaskReveal as="h1" className="bs-hero-h1" delay={0.08} immediate>
            <span>Le droit comme</span>
            <span>
              point <em>d’ancrage.</em>
            </span>
          </TextMaskReveal>

          <motion.p
            className="bs-hero-lead"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: MOTION_EASE }}
          >
            Maître Moradéké Badirou vous accompagne personnellement, de A à Z — pour sécuriser
            votre séjour, contester une OQTF ou accéder à la nationalité française.
          </motion.p>

          {/* 2 Portails d'intention directe (nouveau paradigme UX) */}
          <motion.div
            className="bs-portals"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: MOTION_EASE }}
          >
            <button
              type="button"
              onClick={() => goToMode("oqtf")}
              className="bs-portal is-dark"
            >
              <span className="bs-portal-kicker">URGENCE OU PRÉFECTURE</span>
              <strong>J’ai reçu une OQTF ou un refus</strong>
              <span className="bs-portal-foot">
                Délais 48h, 7 jours &amp; 1 mois <ArrowDownRight size={15} aria-hidden="true" />
              </span>
            </button>

            <a href="#nationalite" className="bs-portal is-light">
              <span className="bs-portal-kicker">CODE CIVIL · RÉFORME 2026</span>
              <strong>Devenir français ou vérifier mes droits</strong>
              <span className="bs-portal-foot">
                Explorer les 8 voies &amp; diagnostic 3 min <ArrowRight size={15} aria-hidden="true" />
              </span>
            </a>
          </motion.div>
        </div>

        <div className="bs-hero-bottom">
          <Link to="/diagnostic" className="bs-quiet-link">
            Faire le diagnostic gratuit (3 min) <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <span className="bs-hero-scroll-hint">
            Bilan 1h · 150 € TTC (déduit du forfait) · Cabinet ou visio
          </span>
        </div>
      </section>

      {/* ====================================================================
          CHAPITRE II — CONSOLE UNIFIÉE « VOTRE SITUATION AUJOURD’HUI »
          Remplace 3 sections empilées par un seul hub architectural 3 modes.
         ==================================================================== */}
      <section
        className="bs-chapter bs-triage"
        id="situation"
        ref={triageRef}
        aria-labelledby="triage-title"
      >
        {/* Ancres de compatibilité conservées */}
        <span id="sejour-oqtf" className="bs-anchor" aria-hidden="true" />
        <span id="titres-sejour" className="bs-anchor" aria-hidden="true" />
        <span id="employeurs" className="bs-anchor" aria-hidden="true" />

        <div className="bs-triage-head">
          <div>
            <span className="bs-eyebrow is-bronze">CHAPITRE II · SITUATIONS &amp; URGENCES</span>
            <h2 className="bs-h2 is-light" id="triage-title">
              Quelle est votre situation aujourd’hui ?
            </h2>
          </div>

          <div className="bs-mode-tabs" role="tablist" aria-label="Choisir votre situation">
            {TRIAGE_MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(m.id)}
                  className={`bs-mode-tab ${active ? "is-active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="bs-mode-bar"
                      className="bs-mode-bar"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                    />
                  )}
                  <span className="bs-mode-num">{m.num}</span>
                  <strong>{m.label}</strong>
                  <span>{m.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bs-triage-stage">
          <AnimatePresence mode="wait">
            {mode === "oqtf" && (
              <motion.div
                key="oqtf"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
              >
                <div className="bs-oqtf-grid">
                  {OQTF_DELAIS.map((item) => (
                    <div key={item.delai} className="bs-oqtf-card">
                      <span className="bs-oqtf-time">{item.delai}</span>
                      <h3>{item.titre}</h3>
                      <p>{item.procedure}</p>
                      <span className="bs-oqtf-jur">{item.juridiction}</span>
                    </div>
                  ))}
                </div>

                <div className="bs-oqtf-bar-bottom">
                  <div className="bs-oqtf-reflexes">
                    <span>01 Photographiez l’arrêté complet</span>
                    <span>02 Vérifiez le délai inscrit en bas</span>
                    <span>03 Appelez sans attendre</span>
                  </div>
                  <div className="bs-oqtf-ctas">
                    <a href="tel:0671429695" className="bs-btn-light">
                      <Phone size={14} aria-hidden="true" /> 06 71 42 96 95
                    </a>
                    <button
                      type="button"
                      className="bs-gloss-toggle"
                      aria-expanded={glossOpen}
                      onClick={() => setGlossOpen((v) => !v)}
                    >
                      En clair <Plus size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {glossOpen && (
                  <div className="bs-gloss-box">
                    <p>
                      <strong>Recours :</strong> vous demandez au juge administratif d’annuler la
                      décision. <strong>Effet suspensif :</strong> tant que le délai court et que
                      le tribunal n’a pas jugé, la mesure d’éloignement ne peut pas être exécutée.
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {mode === "sejour" && (
              <motion.div
                key="sejour"
                className="bs-sejour-grid"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
              >
                {SEJOUR_CARDS.map((card) => (
                  <article key={card.num} className="bs-sejour-card">
                    <div className="bs-sejour-top">
                      <span>{card.num}</span>
                      <span>{card.badge}</span>
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.detail}</p>
                    <a href="#contact" className="bs-link-light">
                      Prendre rendez-vous <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </motion.div>
            )}

            {mode === "employeurs" && (
              <motion.div
                key="employeurs"
                className="bs-emp-stage"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
              >
                <figure className="bs-emp-img">
                  <img
                    src="/assets/img/employeurs-rh-paris-2k.jpg"
                    alt="Responsable RH et jeune diplômé lors d’un entretien dans un bureau parisien"
                    width="1200"
                    height="800"
                    loading="lazy"
                  />
                </figure>
                <div className="bs-emp-body">
                  <h3>Recrutement d’un diplômé étranger : sécurisez le changement de statut.</h3>
                  <p>
                    Vérification d’éligibilité avant promesse d’embauche, autorisation de travail et
                    suivi étudiant vers salarié ou passeport talent.
                  </p>
                  <div className="bs-emp-prices">
                    <div>
                      <span>Audit avant embauche (déduit)</span>
                      <strong>
                        <NumberTicker value={300} /> € HT
                      </strong>
                    </div>
                    <div>
                      <span>Forfait changement de statut</span>
                      <strong>
                        <NumberTicker value={1500} /> € HT
                      </strong>
                    </div>
                  </div>
                  <a href="#contact" className="bs-btn-light">
                    Planifier un audit RH <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
