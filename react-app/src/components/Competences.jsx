import { motion, useReducedMotion } from "motion/react";
import DomainCards from "./DomainCards";
import { revealProps } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";

export default function Competences({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="kuem-section" id="competences" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <motion.div className="kuem-section-head" {...revealProps(reduceMotion)}>
          <div>
            <span className="kuem-eyebrow">AUTRES COMPÉTENCES DU CABINET</span>
            <TextMaskReveal as="h2" className="kuem-title">
              Droit commercial, famille &amp; droit des étrangers.
            </TextMaskReveal>
          </div>

          <p className="kuem-sejour-hint">
            Survolez ou sélectionnez un domaine pour afficher le détail.
          </p>
        </motion.div>

        <DomainCards />
      </div>
    </section>
  );
}
