import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, VIEWPORT_ONCE, revealProps } from "../lib/motion";
import { CurtainReveal, Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";
import { useContenu, useCoordonnees } from "../lib/ContenuContext";

export default function Presentation({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const c = useContenu("cabinet");
  const coord = useCoordonnees();

  return (
    <section className="kuem-section mpe-section-cream" id="presentation" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-cabinet-card">
          <CurtainReveal className="kuem-cabinet-photo">
            <figure style={{ margin: 0, width: "100%", height: "100%" }}>
              <img
                src={c.photo}
                alt="Portrait de Maître Moradéké Badirou, avocate au Barreau de Paris"
                width="640"
                height="853"
                loading="lazy"
              />
            </figure>
          </CurtainReveal>

          <div className="kuem-cabinet-body">
            <span className="kuem-eyebrow">{c.eyebrow}</span>
            <TextMaskReveal as="h2" className="kuem-title">
              {c.title}
            </TextMaskReveal>
            <motion.p className="kuem-cabinet-lead" {...revealProps(reduceMotion, { delay: 0.1 })}>
              {c.bio}
            </motion.p>

            <div className="kuem-cabinet-pills">
              {c.badges.map((b, i) => (
                <motion.div
                  key={`${i}-${b.label}`}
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
                  {c.ctaRdv}
                </a>
              </Magnetic>
              <a href={coord.telHref} className="kuem-cta-pill is-soft">
                {coord.telephone}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
