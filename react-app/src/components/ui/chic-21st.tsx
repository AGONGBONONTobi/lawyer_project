import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * NumberTicker (pattern 21st.dev / Magic UI, formatage français)
 * Compteur typographique tabular-nums fluide au ressort à l'entrée dans le viewport.
 */
export function NumberTicker({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const isInView = useInView(ref, { once: true, amount: "some" });
  const motionValue = useMotionValue(reduceMotion ? value : Math.max(0, Math.round(value * 0.72)));
  const springValue = useSpring(motionValue, {
    damping: 28,
    stiffness: 240,
    mass: 0.7,
    restDelta: 0.5,
  });
  const [display, setDisplay] = useState(
    reduceMotion ? value.toLocaleString("fr-FR") : Math.max(0, Math.round(value * 0.72)).toLocaleString("fr-FR")
  );

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value.toLocaleString("fr-FR"));
      return;
    }
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplay(Math.round(latest).toLocaleString("fr-FR"));
    });
    return () => unsubscribe();
  }, [springValue, reduceMotion]);

  return (
    <span ref={ref} className={`mpe-number-ticker ${className}`}>
      {display}
    </span>
  );
}

/**
 * GoldHairlineBeam (pattern 21st.dev BorderBeam adapté Haute Papeterie)
 * Un discret trait lumineux Or Champagne 1.5px parcourt la bordure supérieure d'une carte phare.
 */
export function GoldHairlineBeam({ className = "" }: { className?: string }) {
  const reduceMotion = Boolean(useReducedMotion());
  if (reduceMotion) return null;
  return <span className={`mpe-gold-beam ${className}`} aria-hidden="true" />;
}
