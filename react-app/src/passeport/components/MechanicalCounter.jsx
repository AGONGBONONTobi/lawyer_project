import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * Compteur 0 -> valeur (entiers). Le chiffre animé est aria-hidden ; la valeur finale
 * reste dans un span .pa-sr-only.
 */
export default function MechanicalCounter({ value, run, delay = 0, reduced, label, onDone, className = "" }) {
  const [shown, setShown] = useState(reduced ? value : 0);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    if (reduced) {
      setShown(value);
      return undefined;
    }
    if (!run) return undefined;
    const o = { v: 0 };
    const tween = gsap.to(o, {
      v: value,
      duration: 0.7,
      delay,
      ease: "power2.out",
      onUpdate: () => setShown(Math.round(o.v)),
      onComplete: () => {
        setShown(value);
        done.current?.();
      },
    });
    return () => tween.kill();
  }, [run, value, delay, reduced]);
  return (
    <span className={className}>
      <span aria-hidden="true">{shown}</span>
      <span className="pa-sr-only">{label}</span>
    </span>
  );
}
