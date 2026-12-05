import { useEffect, useRef, useState } from "react";

/**
 * Déclenche une seule fois quand l'élément atteint `threshold` du viewport
 * (ou `rootMargin` personnalisée). Renvoie [ref, vu].
 */
export function useReveal({ threshold = 0.3, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, seen];
}
