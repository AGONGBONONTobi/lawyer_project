import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/**
 * Fil de lecture discret (2.5px) en haut du viewport :
 * Vert Forêt #1B312A souligné d'une pointe Soleil #F4E676.
 * Piloté en 60 fps GPU (scaleX) sans re-render React, masqué en mouvement réduit.
 */
export default function ScrollProgressBar() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <div className="kuem-progress-track" aria-hidden="true">
      <motion.div className="kuem-progress-fill" style={{ scaleX }} />
    </div>
  );
}
