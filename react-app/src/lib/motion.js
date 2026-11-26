import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Système de Mouvement Unifié — Cabinet Maître Moradéké Badirou.
 * Source unique des courbes, ressorts et cadences partagés du Hero au Footer.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1];
export const GSAP_EASE = "power3.out";

export const SPRING_PILL = {
  type: "spring",
  stiffness: 400,
  damping: 33,
  mass: 0.85,
};

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 450,
  damping: 28,
  mass: 0.7,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
};

export const TIMING = {
  section: 0.52,
  item: 0.4,
  stagger: 0.06,
  faqStagger: 0.045,
  swap: 0.22,
  photoSettle: 0.85,
};

/** Révélation éditoriale standard (GPU transform + opacity uniquement, once: true). */
export function revealProps(
  reduceMotion,
  { delay = 0, y = 16, duration = TIMING.section } = {}
) {
  return {
    initial: reduceMotion ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT_ONCE,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration, delay, ease: MOTION_EASE },
  };
}

/** Transition d'onglet / panneau unifiée (220 ms, MOTION_EASE). */
export function swapProps(reduceMotion) {
  return {
    initial: reduceMotion ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: reduceMotion ? undefined : { opacity: 0, y: -8 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: TIMING.swap, ease: MOTION_EASE },
  };
}

/**
 * Transition directionnelle gauche/droite (Direction-Aware Transition Panel).
 * `dir >= 0` : progression vers l'avant (entre par la droite, sort par la gauche).
 * `dir < 0` : retour en arrière (entre par la gauche, sort par la droite).
 */
export function directionSwapProps(reduceMotion, dir = 1) {
  const offset = dir >= 0 ? 20 : -20;
  return {
    initial: reduceMotion ? false : { opacity: 0, x: offset },
    animate: { opacity: 1, x: 0 },
    exit: reduceMotion ? undefined : { opacity: 0, x: -offset },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: TIMING.swap, ease: MOTION_EASE },
  };
}

/**
 * Contre-parallaxe optique ultra-douce sur les grandes photos 2K (±distance % via GSAP).
 * Utilise `gsap.matchMedia()` pour réagir dynamiquement à `prefers-reduced-motion: reduce`.
 */
export function useScrollParallax(targetRef, { distance = 3.2, disabled = false } = {}) {
  useEffect(() => {
    if (disabled || !targetRef.current) return;
    const el = targetRef.current;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      gsap.fromTo(
        el,
        { yPercent: -distance, scale: 1.07 },
        {
          yPercent: distance,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [targetRef, distance, disabled]);
}
