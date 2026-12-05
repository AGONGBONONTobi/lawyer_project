import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { EASE } from "../lib/motion";

/**
 * Compteur 0 → `to` à l'entrée (useMotionValue + animate). La valeur finale est déjà réservée en largeur
 * (pas de décalage) et lue telle quelle par les lecteurs d'écran.
 */
export default function CountUp({ to, duration = 1.2 }) {
  const reduit = useReducedMotion();
  const ref = useRef(null);
  const vu = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(reduit ? to : 0);
  const texte = useTransform(mv, (v) => Math.round(v));

  useEffect(() => {
    if (reduit || !vu) return;
    const c = animate(mv, to, { duration, ease: EASE });
    return () => c.stop();
  }, [vu, reduit, to, duration, mv]);

  if (reduit) return <>{to}</>;
  return (
    <>
      <span ref={ref} aria-hidden="true" style={{ display: "inline-grid" }}>
        <span style={{ gridArea: "1 / 1", visibility: "hidden" }}>{to}</span>
        <motion.span style={{ gridArea: "1 / 1" }}>{texte}</motion.span>
      </span>
      <span className="cl-sr">{to}</span>
    </>
  );
}
