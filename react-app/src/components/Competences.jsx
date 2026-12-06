import { motion, useReducedMotion } from "motion/react";
import DomainCards from "./DomainCards";
import { revealProps } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";

export default function Competences({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="kuem-section mpe-section-cream" id="competences" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <motion.div className="kuem-section-head" {...revealProps(reduceMotion)}>
          <div>
            <span className="kuem-eyebrow">03 · DOMAINES D’INTERVENTION</span>
            <TextMaskReveal as="h2" className="kuem-title">
              Droit des étrangers &amp; droit de la famille.
            </TextMaskReveal>
          </div>

          <p className="kuem-sejour-hint">
            Sélectionnez un domaine pour afficher le détail.
          </p>
        </motion.div>

        <motion.div {...revealProps(reduceMotion, { delay: 0.1, y: 20 })}>
          <DomainCards />
        </motion.div>
      </div>
    </section>
  );
}
