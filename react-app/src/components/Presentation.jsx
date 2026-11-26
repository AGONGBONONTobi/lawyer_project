import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TIMING, revealProps, useScrollParallax } from "../lib/motion";
import { CurtainReveal, TextMaskReveal } from "./motion/MotionPrimitives";

const CABINET_BADGES = [
  { label: "Barreau de Paris", sub: "CAPA 2022 · Serment février 2024" },
  { label: "EMLYON & M2 Cergy", sub: "Juriste Manager International · Droit européen" },
  { label: "FR · EN · IT", sub: "Consultations en 3 langues" },
  { label: "2 Rue Mariotte, Paris 17e", sub: "Au cabinet ou en visioconférence" },
];

export default function Presentation({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const portraitRef = useRef(null);
  useScrollParallax(portraitRef, { distance: 3.2, disabled: reduceMotion });

  return (
    <section className="kuem-section" id="presentation" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-cabinet-card">
          <figure className="kuem-cabinet-photo">
            <CurtainReveal className="md-curtain-fill">
              <img
                ref={portraitRef}
                src="/assets/img/moradeke-badirou-portrait.jpg"
                alt="Portrait de Maître Moradéké Badirou, avocate au Barreau de Paris"
                width="640"
                height="853"
                loading="lazy"
              />
            </CurtainReveal>
          </figure>

          <motion.div className="kuem-cabinet-body" {...revealProps(reduceMotion, { delay: 0.06 })}>
            <span className="kuem-eyebrow">04 · LE CABINET · MAÎTRE MORADÉKÉ BADIROU</span>
            <TextMaskReveal as="h2" className="kuem-title">
              Défendre avec rigueur, conseiller avec clarté.
            </TextMaskReveal>
            <p className="kuem-cabinet-lead">
              Chaque dossier est suivi personnellement par Maître Moradéké Badirou, du premier
              bilan jusqu’à la décision.
            </p>

            <div className="kuem-cabinet-pills">
              {CABINET_BADGES.map((b, i) => (
                <motion.div
                  key={b.label}
                  className="kuem-cabinet-pill"
                  {...revealProps(reduceMotion, {
                    delay: 0.08 + i * TIMING.stagger,
                    y: 14,
                    duration: TIMING.item,
                  })}
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                >
                  <strong>{b.label}</strong>
                  <span>{b.sub}</span>
                </motion.div>
              ))}
            </div>

            <div className="kuem-cabinet-actions">
              <a href="#contact" className="kuem-cta-pill is-sun">
                Réserver mon Bilan · 150 € TTC
              </a>
              <a href="tel:0671429695" className="kuem-cta-pill is-soft">
                06 71 42 96 95
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
