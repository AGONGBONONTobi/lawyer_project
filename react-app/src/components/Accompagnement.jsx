import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";

const BAYS = [
  {
    num: "01",
    label: "Écoute & Bilan",
    title: "Écoute et bilan d’une heure",
    desc: "On fait le point sur votre parcours, vos actes d’état civil et les voies ouvertes. Vous repartez avec une feuille de route claire et un devis écrit.",
    detail: "Au cabinet (Paris 17e) ou en visio. Le montant du bilan (150 € TTC) est déduit du forfait si vous confiez votre dossier.",
    image: "/assets/img/moradeke-badirou-portrait.jpg",
    alt: "Maître Moradéké Badirou, avocate au Barreau de Paris",
  },
  {
    num: "02",
    label: "Dossier",
    title: "Constitution du dossier",
    desc: "Liste précise des justificatifs adaptés à votre situation, contrôle des traductions et rédaction juridique avant tout envoi.",
    detail: "Chaque pièce est relue avec vous pour éviter les motifs de refus ou d’irrecevabilité dès le dépôt.",
    image: "/assets/img/cabinet-paris17-salon.jpg",
    alt: "Cabinet de Maître Moradéké Badirou à Paris 17e",
  },
  {
    num: "03",
    label: "Préfecture",
    title: "Dépôt et suivi en préfecture",
    desc: "Dépôt sur l’ANEF ou en préfecture, suivi des délais, relances quand le dossier bloque et réponse aux demandes complémentaires.",
    detail: "Chaque courrier de l’administration vous est expliqué simplement, avec la marche à suivre immédiate.",
    image: "/assets/img/u10-facade-balcons.jpg",
    alt: "Façade haussmannienne parisienne baignée de lumière",
  },
  {
    num: "04",
    label: "Entretien & Recours",
    title: "Préparation d’entretien ou recours",
    desc: "Entraînement concret pour l’entretien d’assimilation et les règles 2026 (niveau B2, examen civique), ou recours en cas de refus ou d’OQTF.",
    detail: "Maître Badirou vous représente aussi devant le tribunal administratif si la décision doit être contestée.",
    image: "/assets/img/hero-palais-justice.jpg",
    alt: "Colonnade en pierre du Palais de Justice de Paris",
  },
];

/**
 * Accompagnement — « L’Atelier Cinétique » :
 * 4 baies architecturales horizontales à expansion fluide (Motion layout).
 * La baie active s’ouvre majestueusement pour révéler la photo et l’engagement humain A → Z
 * de Maître Badirou ; les 3 autres forment des piliers numérotés calmes et silencieux.
 */
export default function Accompagnement({ sectionRef }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      className="arch-section arch-accomp"
      id="accompagnement"
      ref={sectionRef}
      aria-labelledby="accomp-title"
    >
      <div className="arch-shell">
        <div className="arch-section-head">
          <div>
            <span className="arch-eyebrow">ACCOMPAGNEMENT DE A À Z</span>
            <TextMaskReveal as="h2" className="arch-h2" id="accomp-title">
              Un seul avocat à vos côtés, du premier échange jusqu’à la décision.
            </TextMaskReveal>
          </div>
          <p className="arch-head-aside">
            Vous échangez directement avec Maître Moradéké Badirou : chaque pièce est vérifiée
            ensemble et chaque courrier de l’administration vous est expliqué simplement.
          </p>
        </div>

        <div className="arch-bays" role="tablist" aria-label="Les 4 temps de l’accompagnement">
          {BAYS.map((bay, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={bay.num}
                layout={!reduceMotion}
                transition={{ duration: 0.55, ease: MOTION_EASE }}
                className={`arch-bay ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
              >
                <div className="arch-bay-rail">
                  <span className="arch-bay-num">{bay.num}</span>
                  <span className="arch-bay-vertical">{bay.label}</span>
                </div>

                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key={bay.num}
                      className="arch-bay-body"
                      initial={reduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.32, ease: MOTION_EASE }}
                    >
                      <div className="arch-bay-photo">
                        <img
                          src={bay.image}
                          alt={bay.alt}
                          width="900"
                          height="700"
                          loading={idx === 0 ? "eager" : "lazy"}
                        />
                      </div>
                      <div className="arch-bay-copy">
                        <span className="arch-bay-step-tag">ÉTAPE {bay.num} / 04</span>
                        <h3>{bay.title}</h3>
                        <p className="arch-bay-desc">{bay.desc}</p>
                        <p className="arch-bay-detail">{bay.detail}</p>
                        <a href="#contact" className="arch-link-quiet arch-bay-cta">
                          Réserver un bilan d’une heure (150 € TTC){" "}
                          <ArrowRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
