import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

const HERO_EASE = [0.22, 1, 0.36, 1];

export default function Hero({ sectionRef }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mbh-hero" id="accueil" ref={sectionRef} aria-label="Accueil">
      <motion.div
        className="mbh-card"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: HERO_EASE }}
      >
        <div className="mbh-media">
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
        </div>

        <div className="mbh-content">
          <p className="mbh-kicker">Maître Moradéké Badirou · Avocate en droit de la nationalité française et du séjour</p>
          <h1 className="mbh-title">
            Devenez français&nbsp;–<br className="mbh-br" /> ou vérifiez si vous l’êtes déjà.
          </h1>
          <p className="mbh-sub">Nationalité · Titres de séjour · Recours OQTF</p>

          <div className="mbh-ctas">
            <a className="mbh-cta mbh-cta-urgent" href="tel:0671429695">
              OQTF reçue ? Appelez maintenant
            </a>
            <a className="mbh-cta mbh-cta-bilan" href="#contact">
              Bilan 1h · 150 € TTC
            </a>
          </div>
        </div>

        {/* Coin bas-droit découpé : pastille Soleil vers le diagnostic gratuit */}
        <div className="mbh-notch">
          <Link className="mbh-diag" to="/diagnostic">
            <span className="mbh-diag-label">Diagnostic gratuit</span>
            <span className="mbh-diag-orb" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
