import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const PRESS_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_RULE = { once: true, amount: 0.15 };
const VIEWPORT_CRAYON = { once: true, amount: 0.2, margin: "0px 0px -18% 0px" };

/**
 * Photographie de reportage avec repli automatique vers un cliché provisoire
 * lorsqu'un tirage final n'a pas encore été déposé dans /assets/img/.
 */
export function ReportagePhoto({
  src,
  fallback,
  alt,
  className = "",
  width,
  height,
  fetchPriority,
  loading = "lazy",
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const currentSrc = failedSrc === src && fallback ? fallback : src;

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      width={width}
      height={height}
      fetchPriority={fetchPriority}
      loading={loading}
      decoding="async"
      onError={() => {
        if (fallback && failedSrc !== src) setFailedSrc(src);
      }}
    />
  );
}

/**
 * Filet typographique animé de gauche à droite au défilement.
 */
export function PressRule({ weight = "thin", className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className={`press-rule press-rule--${weight} ${className}`.trim()}
      initial={reduceMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_RULE}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: PRESS_EASE }}
    />
  );
}

/**
 * Ouverture de Cahier de presse : filet noir épais 2px + ligne mono gauche/droite + filet 1px.
 */
export function CahierHeader({ left, right, className = "" }) {
  return (
    <div className={`cahier-head ${className}`.trim()}>
      <PressRule weight="thick" />
      <div className="cahier-head-bar">
        <span>{left}</span>
        {right && <span>{right}</span>}
      </div>
      <PressRule weight="thin" />
    </div>
  );
}

/**
 * Annotation 1/3 : ovale au crayon gras vermillon autour de « 01 Un parent français · Filiation ».
 */
export function CrayonOval({ className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      className={`crayon-svg crayon-oval ${className}`.trim()}
      viewBox="0 0 320 56"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M 164 6 C 72 4, 8 14, 8 29 C 8 45, 76 51, 168 50 C 262 49, 312 40, 312 26 C 311 13, 244 7, 146 9"
        stroke="#B8291E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 0.92 }}
        viewport={VIEWPORT_CRAYON}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.72, ease: PRESS_EASE }}
      />
    </svg>
  );
}

/**
 * Annotation 2/3 : double soulignement au crayon gras vermillon sous « Niveau B2 · 2026 ».
 */
export function CrayonDoubleUnderline({ className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      className={`crayon-svg crayon-underline ${className}`.trim()}
      viewBox="0 0 180 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M 2 5 Q 88 2 178 4.5"
        stroke="#B8291E"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={reduceMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CRAYON}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.56, ease: PRESS_EASE }}
      />
      <motion.path
        d="M 8 10.5 Q 92 8.2 172 10.8"
        stroke="#B8291E"
        strokeWidth="1.7"
        strokeLinecap="round"
        initial={reduceMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CRAYON}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.56, delay: 0.16, ease: PRESS_EASE }}
      />
    </svg>
  );
}

/**
 * Annotation 3/3 : flèche au crayon gras vermillon pointant vers le diagnostic gratuit.
 */
export function CrayonArrow({ className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      className={`crayon-svg crayon-arrow ${className}`.trim()}
      viewBox="0 0 46 22"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M 3 12 Q 21 9.5 41 11.5"
        stroke="#B8291E"
        strokeWidth="2"
        strokeLinecap="round"
        initial={reduceMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CRAYON}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.52, ease: PRESS_EASE }}
      />
      <motion.path
        d="M 32 5 L 42 11.5 L 33 17.5"
        stroke="#B8291E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CRAYON}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.36, delay: 0.36, ease: PRESS_EASE }}
      />
    </svg>
  );
}
