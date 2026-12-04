import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "../lib/motion";
import { HairlineDraw, Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

/**
 * Hero — Proposition 2 (inspirée de imk.ca, Awwwards 2026) :
 * Grande photo plein écran du salon parisien 17e baigné de lumière naturelle,
 * composition ancrée en bas (intro 3 lignes à gauche + titre monumental moderne à droite + point or),
 * suivie d'un ruban Crème calme vers les 3 points d'entrée du cabinet.
 */
export default function Hero({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.62, delay, ease: MOTION_EASE },
        };

  return (
    <section className="imk-hero-wrap" id="accueil" ref={sectionRef} aria-label="Accueil">
      <div className="imk-hero-stage">
        <div className="imk-hero-inner">
          <div className="imk-hero-bottom">
            <motion.div className="imk-hero-left" {...fadeUp(0.18)}>
              <p className="imk-hero-intro">
                Maître Moradéké Badirou, avocate au Barreau de Paris. Nationalité française, titres
                de séjour et défense OQTF — suivi personnel de A à Z.
              </p>
              <HairlineDraw className="imk-hero-left-rule" delay={0.34} immediate />
              <div className="imk-hero-micro-actions">
                <Magnetic strength={0.14}>
                  <a href="#contact" className="imk-hero-btn">
                    Bilan 1h · 150 € TTC
                  </a>
                </Magnetic>
                <Link to="/diagnostic" className="imk-hero-diag">
                  Diagnostic gratuit (3 min) <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            <div className="imk-hero-headline-col">
              <TextMaskReveal as="h1" className="imk-hero-title" delay={0.08} immediate>
                Devenez français, ou vérifiez si vous l’êtes déjà
                <span className="imk-hero-dot">.</span>
              </TextMaskReveal>
            </div>

            <motion.a
              href="#accompagnement"
              className="imk-scroll-cue"
              aria-label="Découvrir l’accompagnement du cabinet"
              {...fadeUp(0.38)}
            >
              <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bandeau d'ancrage calme façon IMK.ca sur Crème #FDFAF5 */}
      <div className="imk-intro-strip">
        <div className="imk-intro-strip-inner">
          <p className="imk-intro-strip-text">
            Un cabinet indépendant à Paris 17e, consacré à la nationalité française, aux titres de
            séjour et aux recours OQTF. Chaque dossier est traité directement par Maître Moradéké
            Badirou, au cabinet ou en visioconférence.
          </p>
          <a href="#accompagnement" className="imk-underline-link">
            Découvrir notre accompagnement
          </a>
        </div>
      </div>
    </section>
  );
}
