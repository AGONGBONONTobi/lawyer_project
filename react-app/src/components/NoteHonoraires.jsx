import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, VIEWPORT_ONCE, revealProps } from "../lib/motion";
import { useContenu } from "../lib/ContenuContext";
import { Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

/**
 * Note d'honoraires — contenu repris à l'identique du site en ligne
 * (branche main, Honoraires.jsx), à la demande de la cliente, mis en forme
 * dans la direction « Polène × Norm Architects ».
 *
 * Le composant Honoraires.jsx (trois forfaits) reste dans le dépôt, non affiché.
 */
export default function NoteHonoraires({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const h = useContenu("honoraires");

  return (
    <section className="mpe-fees-section" id="honoraires" ref={sectionRef} aria-labelledby="fees-title">
      <div className="mpe-fees-shell">
        <div className="mpe-fees-head">
          <span className="mpe-fees-eyebrow">{h.eyebrow}</span>
          <TextMaskReveal as="h2" className="mpe-fees-title" id="fees-title">
            {h.title}
          </TextMaskReveal>
          <motion.p className="mpe-fees-intro" {...revealProps(reduceMotion, { delay: 0.08 })}>
            {h.intro}
          </motion.p>
        </div>

        <div className="mpe-fees-grid">
          <div className="mpe-fees-modes">
            <p className="mpe-fees-label">{h.modesLabel}</p>
            <ul className="mpe-fees-list">
              {h.modes.map((mode, i) => (
                <motion.li
                  key={`${i}-${mode.title}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.42, delay: 0.06 + i * 0.07, ease: MOTION_EASE }}
                >
                  <h3>{mode.title}</h3>
                  <p>{mode.text}</p>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            className="mpe-fees-slip"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay: 0.12, ease: MOTION_EASE }}
          >
            <p className="mpe-fees-slip-label">{h.slipLabel}</p>
            <p className="mpe-fees-slip-text">{h.slipText}</p>
            <div className="mpe-fees-slip-cut" aria-hidden="true" />
            <div className="mpe-fees-slip-price">
              <span className="mpe-fees-price">{h.price}</span>
              <span className="mpe-fees-price-detail">
                {h.priceDetail1}
                <br />
                {h.priceDetail2}
              </span>
            </div>
            <Magnetic strength={0.1} className="mpe-fees-slip-cta-wrap">
              <a className="mpe-fees-slip-cta" href="#contact">{h.cta}</a>
            </Magnetic>
            <Link className="mpe-fees-slip-diag" to="/diagnostic">
              <span>{h.diagLink}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
