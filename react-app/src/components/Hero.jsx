import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, useScrollParallax } from "../lib/motion";
import { CurtainReveal, HairlineDraw, Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

const HERO_INDEX = [
  { num: "01", title: "Nationalité & Naturalisation", sub: "Les 8 voies du Code civil · Réforme 2026", href: "#nationalite" },
  { num: "02", title: "Titres de séjour", sub: "ANEF, vie familiale, salarié & résident", href: "#titres-sejour" },
  { num: "03", title: "Urgence OQTF", sub: "Recours 48h, 7 jours & 1 mois", href: "#sejour-oqtf" },
];

/**
 * Hero Architectural — « Maison Badirou : L’Architecture du Droit » :
 * Scène plein écran (100svh) respirante posée sur l’atmosphère Three.js continue,
 * typographie éditoriale monumentale à gauche, cadre architectural parisien à droite,
 * et ligne de base 3 entrées en bas de vue — zéro surcharge, sobriété absolue.
 */
export default function Hero({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const imgRef = useRef(null);
  useScrollParallax(imgRef, { distance: 4, disabled: reduceMotion });

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: MOTION_EASE },
        };

  return (
    <section className="arch-hero" id="accueil" ref={sectionRef} aria-label="Accueil">
      <div className="arch-shell arch-hero-grid">
        {/* Colonne éditoriale gauche */}
        <div className="arch-hero-copy">
          <motion.div className="arch-hero-meta" {...fadeUp(0.05)}>
            <span>BARREAU DE PARIS</span>
            <span className="arch-meta-sep" aria-hidden="true" />
            <span>2 RUE MARIOTTE, 75017</span>
          </motion.div>

          <TextMaskReveal as="h1" className="arch-hero-h1" delay={0.1} immediate>
            <span className="arch-h1-line">Défendre votre droit</span>
            <span className="arch-h1-line">de rester.</span>
            <span className="arch-h1-line">
              Bâtir votre <em>avenir.</em>
            </span>
          </TextMaskReveal>

          <motion.p className="arch-hero-lead" {...fadeUp(0.24)}>
            Un accompagnement humain, de A à Z, directement avec Maître Moradéké Badirou — en
            nationalité française, titres de séjour et défense d’urgence OQTF.
          </motion.p>

          <motion.div className="arch-hero-actions" {...fadeUp(0.32)}>
            <Magnetic strength={0.14}>
              <a href="#contact" className="arch-btn-ink">
                Prendre rendez-vous <ArrowRight size={15} aria-hidden="true" />
              </a>
            </Magnetic>
            <Link to="/diagnostic" className="arch-link-quiet">
              Diagnostic gratuit (3 min)
            </Link>
          </motion.div>
        </div>

        {/* Cadre architectural asymétrique droit */}
        <div className="arch-hero-visual">
          <CurtainReveal className="arch-hero-frame">
            <img
              ref={imgRef}
              src="/assets/img/cabinet-paris17-salon.jpg"
              alt="Salon lumineux du cabinet de Maître Moradéké Badirou à Paris 17e"
              width="1200"
              height="1500"
              loading="eager"
            />
          </CurtainReveal>
          <motion.div className="arch-hero-caption-bar" {...fadeUp(0.4)}>
            <span>BILAN NATIONALITÉ (1H) · 150 € TTC</span>
            <span>DÉDUIT DU FORFAIT</span>
          </motion.div>
        </div>
      </div>

      {/* Ligne de base architecturale (3 entrées silencieuses) */}
      <div className="arch-shell arch-hero-baseline">
        <HairlineDraw className="arch-hairline" delay={0.35} immediate />
        <div className="arch-baseline-grid">
          {HERO_INDEX.map((item) => (
            <a key={item.num} href={item.href} className="arch-baseline-item">
              <span className="arch-idx-num">{item.num}</span>
              <span className="arch-baseline-text">
                <strong>{item.title}</strong>
                <span>{item.sub}</span>
              </span>
              <ArrowDownRight size={16} className="arch-baseline-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
