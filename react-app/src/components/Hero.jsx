import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "../lib/motion";
import { HairlineDraw, Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

/**
 * Hero — Direction B « Polène Paris × Norm Architects » (Soft Minimalism).
 */
export default function Hero({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: MOTION_EASE },
        };

  return (
    <section className="mpe-hero-polene" id="accueil" ref={sectionRef} aria-label="Accueil">
      <div className="mpe-hero-polene-inner">
        <div className="mpe-hero-polene-copy">
          <motion.p className="mpe-hero-polene-kicker" {...fadeUp(0.05)}>
            AVOCATE AU BARREAU DE PARIS · 17E
          </motion.p>

          <TextMaskReveal as="h1" className="mpe-hero-polene-title" delay={0.12} immediate>
            Maître Moradéké Badirou
          </TextMaskReveal>

          <motion.p className="mpe-hero-polene-accroche" {...fadeUp(0.19)}>
            Devenez français — ou vérifiez si vous l’êtes déjà.
          </motion.p>

          <motion.p className="mpe-hero-polene-lead" {...fadeUp(0.25)}>
            Nationalité française, titres de séjour et droit de la famille. Maître Moradéké Badirou
            vous écoute, constitue votre dossier et vous suit personnellement jusqu’à la décision, à
            Paris 17e ou en visioconférence.
          </motion.p>

          <motion.div className="mpe-hero-polene-actions" {...fadeUp(0.34)}>
            <Magnetic strength={0.14}>
              <a className="mpe-btn-polene-primary" href="#contact">
                Prendre rendez-vous
              </a>
            </Magnetic>
            <Link className="mpe-link-polene-gold" to="/diagnostic">
              <span>Diagnostic gratuit (3 min)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div className="mpe-hero-polene-foot-wrap">
          <HairlineDraw className="mpe-hero-polene-rule" delay={0.4} immediate />
          <nav className="mpe-hero-polene-foot" aria-label="Repères du cabinet">
            <motion.a href="#nationalite" {...fadeUp(0.42)}>
              8 VOIES VERS LA NATIONALITÉ &amp; RÉFORME 2026
            </motion.a>
            <motion.a href="#titres-sejour" {...fadeUp(0.48)}>
              TITRES DE SÉJOUR &amp; DROIT DE LA FAMILLE
            </motion.a>
            <motion.a href="#contact" {...fadeUp(0.54)}>
              PARIS 17E &amp; VISIOCONFÉRENCE · FR · EN · IT
            </motion.a>
          </nav>
        </div>
      </div>
    </section>
  );
}
