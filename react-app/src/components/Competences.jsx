import { motion, useReducedMotion } from "motion/react";
import DomainCards from "./DomainCards";
import { revealProps } from "../lib/motion";
import { useI18n } from "../lib/i18n";
import { TextMaskReveal } from "./motion/MotionPrimitives";

export default function Competences({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const { t } = useI18n();

  return (
    <section className="kuem-section mpe-section-cream" id="competences" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <motion.div className="kuem-section-head" {...revealProps(reduceMotion)}>
          <div>
            <span className="kuem-eyebrow">{t.competences.eyebrow}</span>
            <TextMaskReveal as="h2" className="kuem-title">
              {t.competences.title}
            </TextMaskReveal>
          </div>

          <p className="kuem-sejour-hint">{t.competences.hint}</p>
        </motion.div>

        <motion.div {...revealProps(reduceMotion, { delay: 0.1, y: 20 })}>
          <DomainCards />
        </motion.div>
      </div>
    </section>
  );
}
