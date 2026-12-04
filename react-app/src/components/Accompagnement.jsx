import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, SPRING_PILL, revealProps, useScrollParallax } from "../lib/motion";
import { CurtainReveal, HairlineDraw, TextMaskReveal } from "./motion/MotionPrimitives";

const ETAPES = [
  {
    num: "01",
    title: "Écoute et bilan d’une heure",
    desc: "On fait le point sur votre parcours, vos actes d’état civil et les voies ouvertes. Vous repartez avec une feuille de route claire et un devis écrit.",
    detail: "Au cabinet (Paris 17e) ou en visio. Le montant du bilan (150 € TTC) est déduit du forfait si vous confiez votre dossier.",
  },
  {
    num: "02",
    title: "Constitution du dossier",
    desc: "Liste précise des justificatifs adaptés à votre situation, contrôle des traductions et rédaction juridique avant tout envoi.",
    detail: "Chaque pièce est relue avec vous pour éviter les motifs de refus ou d’irrecevabilité dès le dépôt.",
  },
  {
    num: "03",
    title: "Dépôt et suivi en préfecture",
    desc: "Dépôt sur l’ANEF ou en préfecture, suivi des délais, relances quand le dossier bloque et réponse aux demandes complémentaires.",
    detail: "Chaque courrier de l’administration vous est expliqué simplement, avec la marche à suivre immédiate.",
  },
  {
    num: "04",
    title: "Préparation d’entretien ou recours",
    desc: "Entraînement concret pour l’entretien d’assimilation et les règles 2026 (niveau B2, examen civique), ou recours en cas de refus ou d’OQTF.",
    detail: "Maître Badirou vous représente aussi devant le tribunal administratif si la décision doit être contestée.",
  },
];

/**
 * Accompagnement — Diptyque Norm Architects + Steps interactifs 21st.dev
 * (rail actif glissant layoutId + ouverture fluide au clic/survol).
 */
export default function Accompagnement({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const portraitRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  useScrollParallax(portraitRef, { distance: 2.5, disabled: reduceMotion });

  return (
    <section
      className="mpe-diptych-section"
      id="accompagnement"
      ref={sectionRef}
      aria-labelledby="accomp-title"
    >
      <div className="mpe-diptych-shell">
        <div className="mpe-diptych-grid">
          {/* Colonne gauche : Portrait sans cadre lourd */}
          <div className="mpe-diptych-media">
            <CurtainReveal className="mpe-diptych-portrait">
              <figure style={{ margin: 0, width: "100%", height: "100%", overflow: "hidden" }}>
                <img
                  ref={portraitRef}
                  src="/assets/img/moradeke-badirou-portrait.jpg"
                  alt="Maître Moradéké Badirou, avocate au Barreau de Paris"
                  width="900"
                  height="1200"
                  loading="eager"
                />
              </figure>
            </CurtainReveal>
            <p className="mpe-diptych-caption">
              MAÎTRE MORADÉKÉ BADIROU · SUIVI PERSONNEL AU CABINET OU EN VISIO
            </p>
          </div>

          {/* Colonne droite : Accompagnement humain de A à Z + stepper chic 21st.dev */}
          <div className="mpe-diptych-copy">
            <span className="mpe-diptych-eyebrow">ACCOMPAGNEMENT</span>

            <TextMaskReveal as="h2" className="mpe-diptych-title" id="accomp-title">
              Un seul avocat à vos côtés, du premier rendez-vous jusqu’à la décision.
            </TextMaskReveal>

            <motion.p className="mpe-diptych-lead" {...revealProps(reduceMotion, { delay: 0.1 })}>
              Les démarches en préfecture ou sur l’ANEF sont souvent longues et difficiles à lire.
              Au cabinet, vous échangez directement avec Maître Moradéké Badirou : chaque pièce est
              vérifiée ensemble et chaque courrier de l’administration vous est expliqué simplement.
            </motion.p>

            <HairlineDraw className="mpe-diptych-rule" delay={0.14} />

            <div className="mpe-21-stepper" role="tablist" aria-label="Étapes de l’accompagnement">
              {ETAPES.map((etape, index) => {
                const isActive = index === activeStep;
                return (
                  <button
                    key={etape.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStep(index)}
                    onMouseEnter={() => setActiveStep(index)}
                    className={`mpe-21-step ${isActive ? "is-active" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mpe-accomp-rail"
                        className="mpe-21-step-rail"
                        transition={SPRING_PILL}
                        aria-hidden="true"
                      />
                    )}
                    <div className="mpe-21-step-head">
                      <span className="mpe-21-step-num">{etape.num}</span>
                      <span className="mpe-21-step-title">{etape.title}</span>
                    </div>
                    <p className="mpe-21-step-desc">{etape.desc}</p>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          className="mpe-21-step-detail"
                          initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={
                            reduceMotion ? { duration: 0 } : { duration: 0.28, ease: MOTION_EASE }
                          }
                        >
                          {etape.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <motion.div className="mpe-diptych-cta" {...revealProps(reduceMotion, { delay: 0.22 })}>
              <a href="#contact" className="mpe-text-cta">
                Prendre rendez-vous pour un bilan d’une heure (150 € TTC){" "}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
