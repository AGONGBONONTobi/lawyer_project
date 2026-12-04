import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, VIEWPORT_ONCE, revealProps } from "../lib/motion";
import { CurtainReveal, Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

const CABINET_BADGES = [
  { label: "Barreau de Paris", sub: "CAPA 2022 · Serment février 2024" },
  { label: "EMLYON & M2 Cergy", sub: "Juriste Manager International · Droit européen" },
  { label: "FR · EN · IT", sub: "Consultations en trois langues" },
  { label: "2 Rue Mariotte, Paris 17e", sub: "Au cabinet ou en visioconférence" },
];

export default function Presentation({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="kuem-section mpe-section-cream" id="presentation" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-cabinet-card">
          <CurtainReveal className="kuem-cabinet-photo">
            <figure style={{ margin: 0, width: "100%", height: "100%" }}>
              <img
                src="/assets/img/moradeke-badirou-portrait.jpg"
                alt="Portrait de Maître Moradéké Badirou, avocate au Barreau de Paris"
                width="640"
                height="853"
                loading="lazy"
              />
            </figure>
          </CurtainReveal>

          <div className="kuem-cabinet-body">
            <span className="kuem-eyebrow">LE CABINET · MAÎTRE MORADÉKÉ BADIROU</span>
            <TextMaskReveal as="h2" className="kuem-title">
              Avocate au Barreau de Paris, engagée à vos côtés.
            </TextMaskReveal>
            <motion.p className="kuem-cabinet-lead" {...revealProps(reduceMotion, { delay: 0.1 })}>
              Diplômée de l’EMLYON et d’un Master 2 en droit européen (Cergy), Maître Moradéké
              Badirou a prêté serment au Barreau de Paris en février 2024. Elle suit personnellement
              chaque dossier, en français, en anglais ou en italien, au cabinet rue Mariotte ou en
              visioconférence.
            </motion.p>

            <div className="kuem-cabinet-pills">
              {CABINET_BADGES.map((b, i) => (
                <motion.div
                  key={b.label}
                  className="kuem-cabinet-pill"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.42, delay: 0.08 + i * 0.06, ease: MOTION_EASE }
                  }
                >
                  <strong>{b.label}</strong>
                  <span>{b.sub}</span>
                </motion.div>
              ))}
            </div>

            <motion.div className="kuem-cabinet-actions" {...revealProps(reduceMotion, { delay: 0.22 })}>
              <Magnetic strength={0.16}>
                <a href="#contact" className="kuem-cta-pill is-sun">
                  Réserver mon Bilan · 150 € TTC
                </a>
              </Magnetic>
              <a href="tel:0671429695" className="kuem-cta-pill is-soft">
                06 71 42 96 95
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
