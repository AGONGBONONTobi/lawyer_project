import { motion, useReducedMotion } from "motion/react";
import { ITEM, VIEW, container } from "../lib/motion";

/** Conteneur dont les `StaggerItem` apparaissent en cascade à l'entrée dans la fenêtre. */
export function Stagger({ children, as = "div", className, gap = 0.1, ...rest }) {
  const reduit = useReducedMotion();
  const Comp = reduit ? as : motion[as] || motion.div;
  if (reduit) return <Comp className={className} {...rest}>{children}</Comp>;
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={VIEW} variants={container(gap)} {...rest}>
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, as = "div", className, ...rest }) {
  const reduit = useReducedMotion();
  const Comp = reduit ? as : motion[as] || motion.div;
  if (reduit) return <Comp className={className} {...rest}>{children}</Comp>;
  return (
    <Comp className={className} variants={ITEM} {...rest}>
      {children}
    </Comp>
  );
}
