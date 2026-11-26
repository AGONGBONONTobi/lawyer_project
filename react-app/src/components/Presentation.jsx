import { motion, useReducedMotion } from "motion/react";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const CABINET_BADGES = [
  { label: "Barreau de Paris", sub: "CAPA 2022 · Serment février 2024" },
  { label: "EMLYON & M2 Cergy", sub: "Juriste Manager International · Droit européen" },
  { label: "FR · EN · IT", sub: "Consultations en 3 langues" },
  { label: "2 Rue Mariotte, Paris 17e", sub: "Au cabinet ou en visioconférence" },
];

export default function Presentation({ sectionRef }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="kuem-section" id="presentation" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-cabinet-card">
          <motion.figure
            className="kuem-cabinet-photo"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          >
            <img
              src="/assets/img/moradeke-badirou-portrait.jpg"
              alt="Portrait de Maître Moradéké Badirou, avocate au Barreau de Paris"
              width="640"
              height="853"
              loading="lazy"
            />
          </motion.figure>

          <motion.div
            className="kuem-cabinet-body"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: SMOOTH_EASE }}
          >
            <span className="kuem-eyebrow">04 · LE CABINET · MAÎTRE MORADÉKÉ BADIROU</span>
            <h2 className="kuem-title">
              Défendre avec rigueur, conseiller avec clarté.
            </h2>
            <p className="kuem-cabinet-lead">
              Chaque dossier est suivi personnellement par Maître Moradéké Badirou, du premier
              bilan jusqu’à la décision.
            </p>

            <div className="kuem-cabinet-pills">
              {CABINET_BADGES.map((b, i) => (
                <motion.div
                  key={b.label}
                  className="kuem-cabinet-pill"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: 0.1 + i * 0.05, ease: SMOOTH_EASE }}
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
