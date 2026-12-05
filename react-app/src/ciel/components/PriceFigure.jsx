import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const fin = (s) => s.replace(/ /g, "\u00A0");

/** Chiffre serif qui glisse verticalement quand la valeur change (« roll », 450 ms). */
export default function PriceFigure({ value, unite = "€" }) {
  const reduit = useReducedMotion();
  return (
    <span className="cl-prix-ligne">
      <span className="cl-prix-fenetre">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="cl-xl"
            initial={reduit ? false : { y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduit ? { opacity: 0, transition: { duration: 0 } } : { y: "-100%", opacity: 0 }}
            transition={{ duration: reduit ? 0 : 0.45, ease: "easeOut" }}
          >
            {fin(value)}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="cl-prix-unite">{unite} TTC</span>
    </span>
  );
}
