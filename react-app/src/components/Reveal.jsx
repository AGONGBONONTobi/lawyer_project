import { useEffect, useRef, useState } from "react";

/**
 * Reveal — animation d'entrée au scroll.
 * @param {string}  variant  "fade" (défaut) | "clip" (wipe clip-path)
 * @param {string}  delay    "1" | "2" | "3" — stagger pour les grilles
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  variant = "fade",
  delay,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    );
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      // Pour "clip" (clip-path: inset(0 0 100% 0)), le navigateur mesure une hauteur de 0 px ;
      // le seuil reste à 0 pour cette variante afin de ne pas bloquer l'intersection.
      { threshold: variant === "clip" ? 0 : 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [variant, visible]);

  const baseClass = variant === "clip" ? "reveal-clip" : "reveal";
  const delayClass = delay ? `reveal-delay-${delay}` : "";
  const classes = [baseClass, visible ? "is-visible" : "", delayClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
