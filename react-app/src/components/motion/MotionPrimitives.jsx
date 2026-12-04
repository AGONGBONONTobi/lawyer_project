import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { MOTION_EASE, SPRING_TACTILE, VIEWPORT_ONCE } from "../../lib/motion";

/**
 * 1. TextMaskReveal (style Motion Primitives `TextEffect` / Apple Keynote)
 * Révélation éditoriale masquée : le titre sort proprement d'un masque `overflow: hidden`.
 * Observe le conteneur parent immobile (`useInView` + `amount: "some"`) pour garantir
 * un déclenchement 100 % fiable même sur les grands titres ou dans un bloc animé.
 */
export function TextMaskReveal({
  children,
  as = "h2",
  className = "",
  delay = 0,
  immediate = false,
  ...rest
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const wrapRef = useRef(null);
  const isInView = useInView(wrapRef, { once: true, amount: "some" });
  const Tag = as;

  if (reduceMotion) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const visible = immediate || isInView;

  return (
    <Tag ref={wrapRef} className={`md-mask-wrap ${className}`} {...rest}>
      <motion.span
        className="md-mask-inner"
        initial={{ y: "105%", opacity: 0, rotate: 0.8 }}
        animate={visible ? { y: "0%", opacity: 1, rotate: 0 } : { y: "105%", opacity: 0, rotate: 0.8 }}
        transition={{
          duration: 0.68,
          delay,
          ease: MOTION_EASE,
        }}
      >
        {children}
      </motion.span>
    </Tag>
  );
}

/**
 * 2. CurtainReveal (Révélation architecturale par `clip-path` + zoom settling)
 * Dévoile un cadre photo 2K comme un rideau lumineux tout en calant l'image (`scale: 1.12 → 1`).
 */
export function CurtainReveal({ children, className = "", delay = 0 }) {
  const reduceMotion = Boolean(useReducedMotion());
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`md-curtain ${className}`}
      initial={{ clipPath: "inset(10% 0% 0% 0%)", opacity: 0.65 }}
      animate={
        isInView
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.65 }
      }
      transition={{ duration: 0.78, delay, ease: MOTION_EASE }}
    >
      <motion.div
        className="md-curtain-inner"
        initial={{ scale: 1.07 }}
        animate={isInView ? { scale: 1 } : { scale: 1.07 }}
        transition={{ duration: 0.96, delay, ease: MOTION_EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * 2b. HairlineDraw — Filet Or Champagne qui se trace de gauche à droite au scroll.
 */
export function HairlineDraw({ className = "", delay = 0.12, immediate = false }) {
  const reduceMotion = Boolean(useReducedMotion());
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  if (reduceMotion) {
    return <div className={className} aria-hidden="true" />;
  }

  const visible = immediate || isInView;
  return (
    <motion.div
      ref={ref}
      className={className}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={visible ? { scaleX: 1 } : { scaleX: 0 }}
      style={{ transformOrigin: "left center" }}
      transition={{ duration: 0.72, delay, ease: MOTION_EASE }}
    />
  );
}

/**
 * 2c. ScrollGoldBar — Fil de lecture 2px Or Champagne en haut d'écran (GPU scaleX).
 */
export function ScrollGoldBar() {
  const reduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      className="mpe-scroll-gold-bar"
      aria-hidden="true"
      style={{ scaleX }}
    />
  );
}

/**
 * 3. SpotlightCard (Maison Parisienne — reflet champagne ultra-subtil 60 fps, 0 re-render)
 */
export function SpotlightCard({
  children,
  className = "",
  tone = "light",
  delay = 0,
  as = "article",
  ...rest
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const glowColor =
    tone === "dark"
      ? "rgba(217, 197, 178, 0.14)"
      : "rgba(184, 151, 90, 0.11)";

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 72%)`;

  function handleMouseMove(e) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  const MotionTag = as === "div" ? motion.div : motion.article;

  return (
    <MotionTag
      className={`md-spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              opacity: { duration: 0.48, delay, ease: MOTION_EASE },
              y: { duration: 0.48, delay, ease: MOTION_EASE },
            }
      }
      {...rest}
    >
      {!reduceMotion && (
        <motion.div
          className="md-spotlight-glow"
          aria-hidden="true"
          style={{ background }}
        />
      )}
      {children}
    </MotionTag>
  );
}

/**
 * 4. Magnetic (style Motion Primitives `Magnetic` / Cult UI)
 * Attraction magnétique subtile (±6px max) sur les boutons/orbes signature au survol,
 * avec rappel Spring tactile sec.
 */
export function Magnetic({ children, strength = 0.22, className = "" }) {
  const reduceMotion = Boolean(useReducedMotion());
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_TACTILE);
  const y = useSpring(rawY, SPRING_TACTILE);

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-8, Math.min(8, dx)));
    rawY.set(Math.max(-8, Math.min(8, dy)));
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.span
      ref={ref}
      className={`md-magnetic ${className}`}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.span>
  );
}

/**
 * 5. ScrollScaleMonolith (style Apple Keynote scroll-linked expansion)
 * Déploie un grand bloc signature (Monolithe OQTF, Carte Employeurs) de `scale: 0.95` → `1`
 * en douceur au fil du scroll (`useScroll` + `useTransform` GPU uniquement).
 */
export function ScrollScaleMonolith({ children, className = "" }) {
  const reduceMotion = Boolean(useReducedMotion());
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 42%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const scale = useTransform(smooth, [0, 1], [0.955, 1]);
  const y = useTransform(smooth, [0, 1], [24, 0]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ scale, y, transformOrigin: "50% 20%" }}
    >
      {children}
    </motion.div>
  );
}
