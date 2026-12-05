import { Children, createElement, isValidElement } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE, ITEM, VIEW, container } from "../lib/motion";

/**
 * Révélation à l'entrée dans la fenêtre (once) : les enfants apparaissent en cascade
 * (opacité + translateY 22 px, 600 ms, décalage 90 ms). Reduced-motion : rendu direct, aucune animation.
 */
export default function Reveal({ children, delay = 0, as = "div", className, stagger = true, ...rest }) {
  const reduit = useReducedMotion();
  const Comp = motion[as] || motion.div;
  if (reduit) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  if (!stagger) {
    return (
      <Comp
        className={className}
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEW}
        transition={{ duration: 0.6, delay, ease: EASE }}
        {...rest}
      >
        {children}
      </Comp>
    );
  }

  // Éléments HTML : animés directement (aucun conteneur ajouté). Composants : enveloppés dans un div.
  const items = Children.map(children, (c) => {
    if (!isValidElement(c)) return c;
    if (typeof c.type === "string" && motion[c.type]) {
      return createElement(motion[c.type], { ...c.props, variants: ITEM });
    }
    return <motion.div variants={ITEM}>{c}</motion.div>;
  });

  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={VIEW} variants={container(0.09, delay)} {...rest}>
      {items}
    </Comp>
  );
}
