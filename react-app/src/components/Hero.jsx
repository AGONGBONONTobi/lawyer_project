import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MOTION_EASE } from "../lib/motion";
import { Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

export default function Hero({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const beat = (delay, y = 14) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.48, delay, ease: MOTION_EASE },
  });

  return (
    <section className="mbh-hero" id="accueil" ref={sectionRef} aria-label="Accueil">
      {/* La carte et la photo LCP restent à opacity: 1 dès 0 ms pour un LCP instantané */}
      <div className="mbh-card" ref={cardRef}>
        <motion.div
          className="mbh-media"
          style={reduceMotion ? undefined : { y: photoY, scale: photoScale }}
        >
          <picture>
            <source
              type="image/webp"
              srcSet="/assets/img/hero-parc-dor-2k-1600.webp 1600w, /assets/img/hero-parc-dor-2k-2400.webp 2400w"
              sizes="100vw"
            />
            <img
              src="/assets/img/hero-parc-dor-2k.jpg"
              alt="Parisiens de toutes origines, familles et amis riant et marchant ensemble dans un parc parisien au soleil doré"
              className="mbh-photo"
              width="2752"
              height="1536"
              fetchPriority="high"
              loading="eager"
            />
          </picture>

          {/* Dégradé bas Forêt uniquement : aucun voile sur les visages */}
          <div className="mbh-gradient" aria-hidden="true" />
        </motion.div>

        <div className="mbh-content">
          <motion.p className="mbh-kicker" {...beat(0.05, 10)}>
            Maître Moradéké Badirou · Avocate en droit de la nationalité française et du séjour
          </motion.p>
          <TextMaskReveal as="h1" className="mbh-title" delay={0.1} immediate>
            Devenez français&nbsp;–<br className="mbh-br" /> ou vérifiez si vous l’êtes déjà.
          </TextMaskReveal>
          <motion.p className="mbh-sub" {...beat(0.18, 12)}>
            Nationalité · Titres de séjour · Recours OQTF
          </motion.p>

          {/* CTA d'urgence OQTF jamais retardé au-delà de 220 ms */}
          <motion.div className="mbh-ctas" {...beat(0.22, 10)}>
            <a className="mbh-cta mbh-cta-urgent" href="tel:0671429695">
              OQTF reçue ? Appelez maintenant
            </a>
            <a className="mbh-cta mbh-cta-bilan" href="#contact">
              Bilan 1h · 150 € TTC
            </a>
          </motion.div>
        </div>

        {/* Coin bas-droit découpé : pastille Soleil magnétique vers le diagnostic gratuit */}
        <motion.div className="mbh-notch" {...beat(0.24, 8)}>
          <Magnetic strength={0.26}>
            <Link className="mbh-diag" to="/diagnostic">
              <span className="mbh-diag-label">Diagnostic gratuit</span>
              <span className="mbh-diag-orb" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
